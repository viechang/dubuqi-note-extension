import {
  LEGACY_FILE_EXTENSION,
  SUPPORTED_FILE_EXTENSIONS,
  UNIVER_EXTENSION_ID,
  UNIVER_FILE_EXTENSION,
} from './shared/types'
import { createDefaultWorkbookContent } from './shared/default-workbook'
import { UNIVER_CONFIG_SCRIPT_ID } from './shared/embed-config'

interface MarkdownTokenLike {
  type?: string
  content?: string
  attrGet: (name: string) => string | null
}

interface MarkdownItLike {
  renderer: {
    rules: {
      link_open: (tokens: MarkdownTokenLike[], idx: number, options: unknown, env: unknown, slf: unknown) => unknown
    }
  }
}

interface IframeHandle {
  reload?: () => void
  close?: () => void
}

interface ExtensionCtx {
  args: {
    FLAG_DEMO: boolean
    FLAG_READONLY: boolean
    DOM_ATTR_NAME: { ORIGIN_HREF?: string }
  }
  api: {
    readFile: (args: { repo: string, path: string }) => Promise<{ hash: string, content: string }>
    writeFile: (file: Record<string, unknown>, content: string) => Promise<unknown>
  }
  components: {
    Mask: unknown
  }
  embed: {
    IFrame: unknown
    buildSrc: (html: string, title?: string, globalStyle?: boolean) => string
  }
  env: {
    isElectron: boolean
    openWindow: (url: string, target?: string, options?: Record<string, unknown>) => { document?: { readyState?: string } } | null
  }
  doc?: {
    registerDocCategory?: (category: Record<string, unknown>) => void
  }
  editor?: {
    registerCustomEditor?: (editor: Record<string, unknown>) => void
  }
  i18n: {
    createI18n: (data: Record<string, Record<string, string>>) => { t: (key: string) => string; $t?: unknown }
    t: (key: string, ...args: unknown[]) => string
    getCurrentLanguage: () => string
  }
  lib: {
    vue: {
      defineComponent: (options: Record<string, unknown>) => unknown
      h: (type: unknown, props?: Record<string, unknown> | null, children?: unknown) => unknown
      ref: <T = unknown>(value?: T) => { value: T }
      watch: (...args: unknown[]) => unknown
    }
  }
  store: {
    state: {
      currentFile: { repo: string, path: string } | null
    }
  }
  tree: {
    tapContextMenus: (fn: (menus: Array<Record<string, unknown>>, node: { type?: string, repo: string, path: string }) => void) => void
    refreshTree: () => void
  }
  ui: {
    useModal: () => {
      input: (options: Record<string, unknown>) => Promise<string | null | undefined>
      confirm: (options: Record<string, unknown>) => Promise<boolean>
    }
    useToast: () => {
      show: (type: string, message: string) => void
    }
  }
  theme?: { getThemeName?: () => string }
  utils: {
    path: {
      dirname: (filePath: string) => string
      join: (...parts: string[]) => string
    }
    getLogger: (scope: string) => {
      debug: (...args: unknown[]) => void
      error: (...args: unknown[]) => void
    }
  }
  registerHook: (name: string, handler: (...args: never[]) => unknown) => void
  markdown: {
    registerPlugin: (fn: (md: MarkdownItLike) => void) => void
  }
}

interface EmbedContextBridge {
  api: {
    readFile: () => Promise<{ hash: string, content: string }>
    writeFile: (_doc: unknown, content: string) => Promise<unknown>
  }
  args: {
    FLAG_DEMO: boolean
  }
}

interface OpenedWindowLike {
  document?: { readyState?: string }
  embedCtx?: EmbedContextBridge
}

const RUNTIME_BASE = `/extensions/${UNIVER_EXTENSION_ID.replace(/\//g, '$')}/univer`

const EXTENSION_I18N = {
  en: {
    'saved-at': 'Saved at',
    'edit-sheet': 'Edit Sheet',
    'create-dialog-title': 'Create Univer File',
    'sheet-type-name': 'Univer Sheet',
    'insert-chart': 'Insert Chart',
  },
  'zh-CN': {
    'saved-at': '保存于',
    'edit-sheet': '编辑表格',
    'create-dialog-title': '创建 Univer 文件',
    'sheet-type-name': 'Univer 表格',
    'insert-chart': '插入图表',
  },
  'zh-TW': {
    'saved-at': '儲存於',
    'edit-sheet': '編輯表格',
    'create-dialog-title': '建立 Univer 檔案',
    'sheet-type-name': 'Univer 表格',
    'insert-chart': '插入圖表',
  },
  ru: {
    'saved-at': 'Сохранено',
    'edit-sheet': 'Редактировать таблицу',
    'create-dialog-title': 'Создать файл Univer',
    'sheet-type-name': 'Таблица Univer',
    'insert-chart': 'Вставить диаграмму',
  },
}

export function isSupportedUniverPath (filePath: unknown): boolean {
  if (typeof filePath !== 'string') {
    return false
  }
  const lower = filePath.toLowerCase()
  return SUPPORTED_FILE_EXTENSIONS.some(ext => lower.endsWith(ext))
}

function safeDecodeUri (value: string): string {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

function safeJsonForScript (value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')
}

// 将宿主当前的 --g-* / --m-* 设计 token 计算值内联进 iframe 壳，使工具栏首帧即用项目主题字号与配色，
// 避免 iframe 因 globalStyle=false 拿不到宿主变量而退回系统原生样式。
function buildHostTokenCss (): string {
  if (typeof window === 'undefined' || typeof window.getComputedStyle !== 'function' || typeof document === 'undefined' || !document.documentElement) {
    return ''
  }
  try {
    const computed = window.getComputedStyle(document.documentElement)
    const rules: string[] = []
    for (let i = 0; i < computed.length; i++) {
      const name = typeof computed.item === 'function' ? computed.item(i) : computed[i]
      if (name && (name.startsWith('--g-') || name.startsWith('--m-'))) {
        const value = computed.getPropertyValue(name).trim()
        if (value) {
          rules.push(`${name}:${value};`)
        }
      }
    }
    return rules.length ? `:root{${rules.join('')}}` : ''
  } catch {
    return ''
  }
}

export function buildUniverEmbedHtml (ctx: ExtensionCtx, repo: string, path: string, edit: boolean): string {
  if (!isSupportedUniverPath(path)) {
    return 'Error: support univer file only'
  }

  const extT = ctx.i18n.createI18n(EXTENSION_I18N).t
  const appT = ctx.i18n.t
  const labels = {
    savedAt: extT('saved-at'),
    save: appT('save'),
    chart: extT('insert-chart'),
    loaded: appT('file-status.loaded'),
    saving: appT('file-status.saving'),
    unsaved: appT('file-status.unsaved'),
    saveFailed: appT('file-status.save-failed'),
    discardTitle: appT('discard-changes-dialog.title'),
    discardMessage: appT('discard-changes-dialog.desc'),
    discardConfirm: appT('discard-changes-dialog.buttons.discard'),
    discardCancel: appT('discard-changes-dialog.buttons.cancel'),
  }
  const config = {
    repo,
    path,
    editable: !!edit,
    locale: ctx.i18n.getCurrentLanguage(),
    isElectron: !!ctx.env.isElectron,
    theme: ctx.theme?.getThemeName ? ctx.theme.getThemeName() : 'system',
    labels,
  }

  return `
    <link rel="stylesheet" href="${RUNTIME_BASE}/runtime.css" />
    <style>
      ${buildHostTokenCss()}
      html, body {
        height: 100%;
        padding: 0;
        margin: 0;
        overflow: hidden;
      }
    </style>
    <div id="univer-shell" class="univer-shell">
      <div class="univer-info-bar"${edit ? '' : ' hidden'}>
        <span class="univer-info-title"></span>
        <span class="univer-save-slot"></span>
        <span class="univer-status"></span>
      </div>
      <div id="univer-root" class="univer-root"></div>
    </div>
    <script type="application/json" id="${UNIVER_CONFIG_SCRIPT_ID}">${safeJsonForScript(config)}</script>
    <script src="${RUNTIME_BASE}/runtime.js"></script>
  `
}

export function createEmbedContext (ctx: ExtensionCtx, repo: string, path: string): EmbedContextBridge {
  let hash = ''
  return {
    api: {
      readFile: async () => {
        const result = await ctx.api.readFile({
          repo: ctx.args.FLAG_DEMO ? 'help' : repo,
          path,
        })
        hash = result.hash
        return result
      },
      writeFile: async (_doc: unknown, content: string) => ctx.api.writeFile({
        repo,
        path,
        contentHash: hash,
      }, content),
    },
    args: {
      FLAG_DEMO: ctx.args.FLAG_DEMO,
    },
  }
}

export function attachEmbedContext (win: OpenedWindowLike | null | undefined, bridge: EmbedContextBridge) {
  if (!win) {
    return
  }
  const assign = () => {
    try {
      if (win.document && win.document.readyState === 'complete') {
        win.embedCtx = bridge
      }
    } catch {
      // 跨文档或窗口尚未就绪时忽略，后续轮询会重试。
    }
  }
  assign()
  const timer = setInterval(assign, 50)
  setTimeout(() => clearInterval(timer), 15000)
}

export function createExtensionPlugin (ctx: ExtensionCtx) {
  const extensionI18n = ctx.i18n.createI18n(EXTENSION_I18N)
  const extT = extensionI18n.t
  const { defineComponent, h, ref, watch } = ctx.lib.vue
  const { useModal, useToast } = ctx.ui
  const { isElectron, openWindow } = ctx.env
  const { IFrame, buildSrc } = ctx.embed
  const { Mask } = ctx.components
  const { dirname, join } = ctx.utils.path
  const logger = ctx.utils.getLogger(UNIVER_EXTENSION_ID)

  const createMarkdownPlugin = (md: MarkdownItLike) => {
    const linkTemp = md.renderer.rules.link_open.bind(md.renderer.rules)
    md.renderer.rules.link_open = (tokens: MarkdownTokenLike[], idx: number, options: unknown, env: unknown, slf: unknown) => {
      const token = tokens[idx]
      const linkType = String(token.attrGet('link-type') || '')
      if (linkType !== 'univer' && linkType !== 'luckysheet') {
        return linkTemp(tokens, idx, options, env, slf)
      }

      const { currentFile } = ctx.store.state
      if (!currentFile) {
        return linkTemp(tokens, idx, options, env, slf)
      }

      const originAttr = ctx.args.DOM_ATTR_NAME?.ORIGIN_HREF
      const rawHref = (originAttr ? token.attrGet(originAttr) : null) || token.attrGet('href')
      const href = safeDecodeUri(String(rawHref || ''))
      if (!href || String(href).includes(':')) {
        return linkTemp(tokens, idx, options, env, slf)
      }

      const targetPath = String(href).startsWith('/') ? String(href) : join(dirname(currentFile.path), String(href))
      const nextToken = tokens[idx + 1]
      if (nextToken && nextToken.type === 'text') {
        nextToken.content = ''
      }

      return h(UniverSheet, { repo: currentFile.repo, path: targetPath })
    }
  }

  const UniverSheet = defineComponent({
    name: 'univer-sheet',
    props: {
      repo: String,
      path: String,
    },
    setup (props: { repo?: string, path?: string }) {
      logger.debug('setup', props)
      const iframe = ref<IframeHandle | null>(null)
      const modalIframe = ref<IframeHandle | null>(null)
      const modalVisible = ref(false)

      const reload = () => {
        iframe.value?.reload?.()
      }
      const edit = () => {
        modalVisible.value = true
      }
      const closeModal = async () => {
        try {
          modalIframe.value?.close?.()
          modalVisible.value = false
        } catch {
          const confirmed = await useModal().confirm({
            title: ctx.i18n.t('discard-changes-dialog.title'),
            content: ctx.i18n.t('discard-changes-dialog.desc'),
            okText: ctx.i18n.t('discard-changes-dialog.buttons.discard'),
            cancelText: ctx.i18n.t('discard-changes-dialog.buttons.cancel'),
            okType: 'danger',
          })
          if (confirmed) {
            modalVisible.value = false
          }
        }
      }

      const createIframe = (editable: boolean) => {
        const iframeRef = editable ? modalIframe : iframe
        const height = editable
          ? `calc(100vh - ${isElectron ? '30px' : '0px'})`
          : '500px'
        return h(IFrame, {
          ref: iframeRef,
          html: buildUniverEmbedHtml(ctx, props.repo || '', props.path || '', editable),
          debounce: 1000,
          trusted: true,
          trustedContext: createEmbedContext(ctx, props.repo || '', props.path || ''),
          iframeProps: {
            class: 'univer-sheet',
            style: `background: #fff; margin: 0; display: block; height: ${height}; width: 100%`,
          },
        })
      }

      watch(props, () => {
        // 保持与旧实现一致的 props 变化响应（iframe 的 html 由渲染函数重新生成）。
        buildUniverEmbedHtml(ctx, props.repo || '', props.path || '', false)
      }, { immediate: true })

      if (ctx.args.FLAG_DEMO) {
        watch([modalIframe, iframe], () => {
          if (iframe.value) {
            iframe.value.reload = () => {
              useToast().show('warning', ctx.i18n.t('demo-tips'))
            }
          }
          document.querySelectorAll('iframe.univer-sheet').forEach(frame => {
            const contentWindow = (frame as HTMLIFrameElement).contentWindow as (Window & { fetch?: unknown }) | null
            if (contentWindow) {
              contentWindow.fetch = window.fetch
            }
          })
        })
      }

      const openInNewWindow = () => {
        const nextHtml = buildUniverEmbedHtml(ctx, props.repo || '', props.path || '', true)
        const win = openWindow(buildSrc(nextHtml, extT('edit-sheet'), false), '_blank', { alwaysOnTop: false })
        attachEmbedContext(win, createEmbedContext(ctx, props.repo || '', props.path || ''))
      }

      const button = (label: string, onClick: () => void) => h('button', { type: 'button', class: 'btn small', onClick }, label)

      return () => {
        const paddingTop = isElectron ? '30px' : '0px'
        return [
          modalVisible.value && h(Mask, {
            show: true,
            maskCloseable: false,
            escCloseable: false,
            style: { paddingTop },
          }, [
            h('div', {
              class: 'skip-print',
              style: { position: 'absolute', right: '10px', marginTop: '15px', zIndex: 1 },
            }, [button(ctx.i18n.t('close'), closeModal)]),
            createIframe(true),
          ]),
          h('div', {
            class: 'univer-sheet-wrapper reduce-brightness',
            style: { position: 'relative' },
          }, [
            h('div', { class: 'univer-sheet-action skip-print' }, [
              button(ctx.i18n.t('reload'), reload),
              button(ctx.i18n.t('edit'), edit),
              button(ctx.i18n.t('open-in-new-window'), openInNewWindow),
            ]),
            createIframe(false),
          ]),
        ]
      }
    },
  })

  const openEditableWindow = (repo: string, path: string) => {
    const html = buildUniverEmbedHtml(ctx, repo, path, true)
    const win = openWindow(buildSrc(html, extT('edit-sheet'), false), '_blank', { alwaysOnTop: false })
    attachEmbedContext(win, createEmbedContext(ctx, repo, path))
    return win
  }

  // 自定义编辑器：从「创建文件」弹窗新建、标签栏切换或链接跳转以 switchDoc 打开 .univer 时，
  // 在编辑区直接渲染 Univer 表格，而不是把 JSON 原文塞进 Monaco。
  const UniverCustomEditor = defineComponent({
    name: 'univer-custom-editor',
    setup () {
      return () => {
        const file = ctx.store.state.currentFile
        if (!file || !isSupportedUniverPath(file.path)) {
          return null
        }
        return h('div', { class: 'univer-custom-editor' }, [
          h(IFrame, {
            html: buildUniverEmbedHtml(ctx, file.repo, file.path, true),
            debounce: 1000,
            trusted: true,
            trustedContext: createEmbedContext(ctx, file.repo, file.path),
            iframeProps: {
              class: 'univer-sheet',
              style: 'background: #fff; margin: 0; display: block; height: 100%; width: 100%; border: 0',
            },
          }),
        ])
      }
    },
  })

  return {
    name: UNIVER_EXTENSION_ID,
    register (registerCtx: ExtensionCtx) {
      registerCtx.markdown.registerPlugin(createMarkdownPlugin)

      if (typeof registerCtx.doc?.registerDocCategory === 'function') {
        registerCtx.doc.registerDocCategory({
          category: 'univer',
          get displayName () { return 'Univer' },
          types: [
            {
              id: 'univer-file',
              get displayName () { return extT('sheet-type-name') },
              extension: [UNIVER_FILE_EXTENSION],
              plain: true,
              buildNewContent: () => createDefaultWorkbookContent(),
            },
          ],
        })
      }

      if (typeof registerCtx.editor?.registerCustomEditor === 'function') {
        registerCtx.editor.registerCustomEditor({
          name: 'univer-editor',
          displayName: 'Univer',
          hiddenPreview: true,
          when: ({ doc }: { doc?: { path?: string } | null }) => !!doc?.path && isSupportedUniverPath(doc.path),
          component: UniverCustomEditor,
        })
      }

      registerCtx.registerHook('TREE_NODE_SELECT', async ({ node }: { node?: { repo: string, path: string } }) => {
        if (!node || !isSupportedUniverPath(node.path)) {
          return false
        }
        openEditableWindow(node.repo, node.path)
        return true
      })

      registerCtx.tree.tapContextMenus((menus, node) => {
        if (registerCtx.args.FLAG_READONLY || node?.type !== 'dir') {
          return
        }
        const createItem = {
          id: 'create-univer',
          type: 'normal',
          icon: 'menu-doc',
          label: extT('create-dialog-title'),
          ellipsis: true,
          onClick: async () => {
            const inputName = await useModal().input({
              title: extT('create-dialog-title'),
              hint: ctx.i18n.t('document.create-dialog.hint'),
              content: ctx.i18n.t('document.current-path', node.path),
              value: `new-sheet${UNIVER_FILE_EXTENSION}`,
              select: true,
            })
            if (!inputName) {
              return
            }
            let fileName = String(inputName)
            if (!isSupportedUniverPath(fileName)) {
              fileName = fileName.replace(/\/$/, '') + UNIVER_FILE_EXTENSION
            }
            const targetPath = join(node.path, fileName)
            if (!targetPath) {
              throw new Error('Need Path')
            }
            const file = {
              repo: node.repo,
              path: targetPath,
              type: 'file',
              name: '',
              contentHash: 'new',
              content: createDefaultWorkbookContent(),
            }
            try {
              await ctx.api.writeFile(file, file.content)
              openEditableWindow(file.repo, file.path)
              ctx.tree.refreshTree()
            } catch (error) {
              useToast().show('warning', error instanceof Error ? error.message : String(error))
              logger.error(error)
            }
          },
        }

        // 遵循右键菜单规范放进「新建 ▸」（id: create）子菜单，紧跟创建文件/创建文件夹之后、
        // 分隔线与「添加文件」之前；找不到标准子菜单时才退化为根级菜单项（不自带多余分隔线）。
        type MenuNode = { id?: string, type?: string, children?: MenuNode[] }
        const list = menus as MenuNode[]
        const createMenu = list.find(m => m.id === 'create' && Array.isArray(m.children))
        if (createMenu && createMenu.children) {
          const sepIndex = createMenu.children.findIndex(c => c.type === 'separator')
          const addIndex = createMenu.children.findIndex(c => c.id === 'add-item')
          const insertAt = addIndex >= 0
            ? (sepIndex >= 0 ? Math.min(sepIndex, addIndex) : addIndex)
            : (sepIndex >= 0 ? sepIndex : createMenu.children.length)
          createMenu.children.splice(insertAt, 0, createItem)
        } else {
          list.push(createItem)
        }
      })
    },
  }
}

interface GlobalWithExtension {
  ctx?: ExtensionCtx
  registerPlugin?: (plugin: ReturnType<typeof createExtensionPlugin>) => void
}

const globalScope = globalThis as unknown as GlobalWithExtension
if (globalScope.ctx && typeof globalScope.registerPlugin === 'function') {
  globalScope.registerPlugin(createExtensionPlugin(globalScope.ctx))
}

export {
  LEGACY_FILE_EXTENSION,
  UNIVER_FILE_EXTENSION,
}
