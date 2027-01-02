import { registerPlugin } from './host'
import type { ContextMenuItem, HostCtx, HostDoc } from './host'
import CustomEditor from './CustomEditor.vue'
import { createMilkdownI18n } from './i18n'
import {
  buildTabMenuEntry,
  decideEditorSwitch,
  DEFAULT_SOURCE_EDITOR_NAME,
  MILKDOWN_EDITOR_NAME,
} from './milkdown-core'
import type { SwitchIntent } from './milkdown-core'

const extensionName = __EXTENSION_ID__
const TOGGLE_ACTION = 'milkdown.toggle-editor'
const SWITCH_ACTION = 'milkdown.switch-to-wysiwyg'

interface SwitchResult {
  ok: boolean
  editor?: string
  reason?: 'not-markdown' | 'already-target'
}

registerPlugin({
  name: extensionName,
  register (ctx) {
    const logger = ctx.utils.getLogger('milkdown')
    const i18n = createMilkdownI18n(ctx)
    const timers: ReturnType<typeof setTimeout>[] = []

    ctx.editor.registerCustomEditor({
      name: MILKDOWN_EDITOR_NAME,
      get displayName () { return i18n.t('displayName') },
      component: CustomEditor,
      // 所见即所得编辑器自带完整视图，进入时隐藏重复的内置 Markdown 预览以获得全宽空间；
      // 宿主 Main.vue 的 forceHiddenPreview 会在切回源码编辑器时自动恢复原预览开关状态。
      hiddenPreview: true,
      when ({ doc }) {
        return !!(doc && ctx.doc.isMarkdownFile(doc))
      },
      // 接入宿主原生 DOC_PRE_ENSURE_CURRENT_FILE_SAVED 保存保护（旧版未实现 getIsDirty，切走文档会静默丢未保存内容）
      getIsDirty: () => {
        const file = ctx.store.state.currentFile
        if (!file) return false
        if (file.status === 'unsaved') return true
        return ctx.store.state.currentContent !== (file.content || '')
      },
    })

    /** 切回源码后把 Milkdown 最新 currentContent 同步进隐藏常驻的 Monaco，避免下次输入覆盖丢字 */
    function syncHiddenDefaultEditor () {
      const run = () => {
        try {
          const isDef = typeof ctx.editor.isDefault === 'function' ? ctx.editor.isDefault() : true
          if (isDef && typeof ctx.editor.getValue === 'function' && typeof ctx.editor.setValue === 'function') {
            const currentContent = ctx.store.state.currentContent || ''
            if (ctx.editor.getValue() !== currentContent) {
              ctx.editor.setValue(currentContent)
            }
          }
        } catch (error) {
          logger.warn('sync default editor content failed', error)
        }
      }
      ctx.lib.vue.nextTick(() => {
        timers.push(setTimeout(run, 30))
      })
    }

    function performSwitch (intent: SwitchIntent): SwitchResult {
      const file = ctx.store.state.currentFile
      const isMarkdown = !!(file && ctx.doc.isMarkdownFile(file))
      const decision = decideEditorSwitch({
        intent,
        isMarkdown,
        currentEditor: ctx.store.state.editor,
        // Markdown 文档在宿主 startup.ts 中必然可用 default-markdown-editor（component: null）
        availableEditorNames: [DEFAULT_SOURCE_EDITOR_NAME],
      })

      if (!decision.ok || !decision.targetEditor) {
        if (decision.reason === 'not-markdown') {
          ctx.ui.useToast().show('warning', i18n.t('need-markdown-tip'), 3500)
        }
        return { ok: decision.reason === 'already-target', editor: ctx.store.state.editor, reason: decision.reason }
      }

      const target = decision.targetEditor
      ctx.editor.switchEditor(target)
      try {
        ctx.action.getActionHandler('editor.refresh-custom-editor')()
      } catch (error) {
        logger.warn('refresh custom editor failed', error)
      }
      ctx.workbench?.FileTabs?.refreshActionBtns?.()

      if (target !== MILKDOWN_EDITOR_NAME) {
        syncHiddenDefaultEditor()
      }
      return { ok: true, editor: target }
    }

    function registerUserActions () {
      ctx.action.registerAction({
        name: SWITCH_ACTION,
        description: i18n.t('action-switch-wysiwyg'),
        forUser: true,
        handler: () => performSwitch('wysiwyg'),
      })
      ctx.action.registerAction({
        name: TOGGLE_ACTION,
        description: i18n.t('action-toggle-editor'),
        forUser: true,
        forMcp: true,
        mcpDescription: 'Toggle between Milkdown WYSIWYG editor and default Markdown source editor for current Markdown file. No args. Returns { ok, editor }.',
        keys: [ctx.keybinding.CtrlCmd, ctx.keybinding.Shift, 'm'],
        handler: () => performSwitch('toggle'),
      })
    }

    /**
     * 宿主 Editor.vue 只在 currentEditor.name 变化时刷新标签栏按钮（部分版本动态注册编辑器后不自动重算按钮）。
     * 插件侧主动触发 refresh-custom-editor 并延迟补调 FileTabs.refreshActionBtns，确保安装/启用插件后
     * 标签栏右上角「切换编辑器」按钮立即出现，无需重启或重开窗口。
     */
    function refreshNativeEditorEntry () {
      const pushRefresh = () => {
        try {
          ctx.action.getActionHandler('editor.refresh-custom-editor')()
        } catch (error) {
          logger.warn('refresh-custom-editor handler failed', error)
        }
        ctx.workbench?.FileTabs?.refreshActionBtns?.()
      }
      pushRefresh()
      for (const delay of [150, 600, 1500]) {
        timers.push(setTimeout(pushRefresh, delay))
      }
    }

    function openTabInWysiwyg (file: HostDoc) {
      const openAndSwitch = async () => {
        const current = ctx.store.state.currentFile
        const alreadyOpen = !!(current && current.repo === file.repo && current.path === file.path)
        if (!alreadyOpen) {
          await ctx.doc.switchDoc(file)
          await new Promise(resolve => timers.push(setTimeout(resolve, 150)))
          const now = ctx.store.state.currentFile
          // 切文档被原生保存确认框取消等中断时不强切编辑器
          if (!now || now.repo !== file.repo || now.path !== file.path) return
        }
        performSwitch('wysiwyg')
      }
      openAndSwitch().catch(error => logger.warn('open tab in milkdown failed', error))
    }

    const tabMenuTapper = (items: ContextMenuItem[], tab: { payload?: { file?: HostDoc } }) => {
      const file = tab?.payload?.file
      if (!file || !ctx.doc.isMarkdownFile(file)) return
      const current = ctx.store.state.currentFile
      const isActiveTab = !!(current && current.repo === file.repo && current.path === file.path)
      const entry = buildTabMenuEntry({
        isMarkdown: true,
        isActiveTab,
        currentEditor: ctx.store.state.editor,
        labels: {
          open: i18n.t('context-open-wysiwyg'),
          active: i18n.t('context-active-wysiwyg'),
        },
      })
      if (!entry) return
      items.push({
        ...entry,
        onClick: () => openTabInWysiwyg(file),
      })
    }

    function openTreeNodeInWysiwyg (targetDoc: HostDoc) {
      const openAndSwitch = async () => {
        const current = ctx.store.state.currentFile
        const alreadyOpen = !!(current && current.repo === targetDoc.repo && current.path === targetDoc.path)
        if (!alreadyOpen) {
          // 必须保留 type: 'file' 的完整文档描述：宿主 isMarkdownFile 依赖 doc.type === 'file'，
          // 缺少 type 会让 changeEditor 判定无可用自定义编辑器并把编辑器回退到 default。
          await ctx.doc.switchDoc(targetDoc)
          await new Promise(resolve => timers.push(setTimeout(resolve, 150)))
          const now = ctx.store.state.currentFile
          if (!now || now.repo !== targetDoc.repo || now.path !== targetDoc.path) return
        }
        performSwitch('wysiwyg')
      }
      openAndSwitch().catch(error => logger.warn('open tree node in milkdown failed', error))
    }

    const treeMenuTapper = (items: ContextMenuItem[], node: { repo?: string, path?: string, name?: string, type?: string, content?: string }) => {
      if (!node || node.type !== 'file' || !node.path || !node.repo) return
      if (!ctx.doc.isMarkdownFile(node as HostDoc)) return
      const targetDoc: HostDoc = {
        ...node,
        type: 'file',
        repo: node.repo,
        path: node.path,
        name: node.name || node.path.split('/').pop() || node.path,
      }
      items.push({
        type: 'normal',
        id: 'milkdown-open-from-tree',
        label: i18n.t('context-open-wysiwyg'),
        icon: 'pen-solid',
        onClick: () => openTreeNodeInWysiwyg(targetDoc),
      })
    }

    registerUserActions()
    ctx.workbench?.FileTabs?.tapTabContextMenus?.(tabMenuTapper)
    ctx.tree?.tapContextMenus?.(treeMenuTapper)
    refreshNativeEditorEntry()

    ctx.registerHook('I18N_CHANGE_LANGUAGE', () => {
      // registerAction 按 name 覆盖 actions 表，重新注册即可让命令面板描述即时切换语言
      registerUserActions()
      refreshNativeEditorEntry()
    })

    return {
      openWysiwyg: () => performSwitch('wysiwyg'),
      switchToSource: () => performSwitch('source'),
      toggleEditor: () => performSwitch('toggle'),
    }
  },
})
