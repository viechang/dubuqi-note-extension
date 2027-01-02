/**
 * Milkdown v8 编辑器脚本（运行于宿主 trusted `/embed/` iframe 内，由宿主 `window.parent.ctx` 访问宿主能力）。
 * 本文件不依赖 `@yank-note/runtime-api`，所有插件从 `@milkdown/kit`（8.0.0）精确子路径导入。
 */
import { Editor, defaultValueCtx, editorViewCtx, editorViewOptionsCtx, rootCtx, schemaCtx } from '@milkdown/kit/core'
import { commonmark, imageSchema } from '@milkdown/kit/preset/commonmark'
import { gfm } from '@milkdown/kit/preset/gfm'
import { nord } from '@milkdown/theme-nord'
import { emoji } from '@milkdown/kit/plugin/emoji'
import { history } from '@milkdown/kit/plugin/history'
import { listener, listenerConfigCtx, listenerCtx } from '@milkdown/kit/plugin/listener'
import { clipboard } from '@milkdown/kit/plugin/clipboard'
import { indent, indentConfig, type IndentConfigOptions } from '@milkdown/kit/plugin/indent'
import { trailing } from '@milkdown/kit/plugin/trailing'
import { cursor } from '@milkdown/kit/plugin/cursor'
import { upload, uploadConfig, type UploadOptions, type Uploader } from '@milkdown/kit/plugin/upload'
import { frontmatter } from '@milkdown/kit/plugin/frontmatter'
import { codeBlockComponent, codeBlockConfig, type CodeBlockConfig } from '@milkdown/kit/component/code-block'
import { linkTooltipPlugin } from '@milkdown/kit/component/link-tooltip'
import { $view, getMarkdown } from '@milkdown/kit/utils'
import { insertPoint } from '@milkdown/kit/prose/transform'
import { languages as cmLanguages } from '@codemirror/language-data'

import type { Node as ProseNode } from '@milkdown/kit/prose/model'
import type { Schema } from '@milkdown/kit/prose/model'

import type { HostCtx, LoggerLike } from './host'
import { errorMessage } from './host'
import { getDocUri, resolveImageDisplaySrc, shouldReloadEditor } from './milkdown-core'
import { createImageNodeViewFactory } from './image-node-view'
import { mathPlugins } from './math-plugin'

import '@milkdown/theme-nord/style.css'
import '@milkdown/kit/prose/view/style/prosemirror.css'
import 'katex/dist/katex.min.css'
import './editor-styles.css'

const MSG_CHANNEL = 'dubuqi-milkdown-channel'

function getParentHostCtx (): HostCtx {
  const parentWin = window.parent as unknown as { ctx?: HostCtx } | undefined
  const ctx = parentWin?.ctx
  if (!ctx) throw new Error('Milkdown embed cannot access window.parent.ctx')
  return ctx
}

let currentEditor: Editor | null = null
let activeUri = ''
let lastEmittedMarkdown = ''
let buildSeq = 0
let suppressUpdates = false
let applyStylesToDomRef: (() => void) | null = null
let loadedFileContent = ''

const uploaderFactory = (ctx: HostCtx, logger: LoggerLike): Uploader => {
  return async (files: FileList, schema: Schema) => {
    const currentFile = ctx.store.state.currentFile
    if (!currentFile) return []

    const checker = ctx.doc.createCurrentDocChecker()
    const nodes: ProseNode[] = []

    for (let i = 0; i < files.length; i++) {
      const file = files.item(i)
      if (!file || !file.type.includes('image')) continue
      checker.throwErrorIfChanged()
      try {
        const src = await ctx.base.upload(file, { repo: currentFile.repo, path: currentFile.path })
        const created = schema.nodes.image?.createAndFill({ src, alt: file.name })
        if (created) nodes.push(created)
      } catch (error) {
        logger.warn('upload pasted/dropped image failed', error)
        ctx.ui.useToast().show('warning', errorMessage(error), 5000)
      }
    }
    return nodes
  }
}

function applyHostThemeVars (ctx: HostCtx) {
  const scheme = ctx.theme.getColorScheme()
  const root = document.documentElement
  root.setAttribute('app-theme', scheme === 'dark' ? 'dark' : 'light')
  if (scheme === 'dark') {
    root.style.setProperty('--milkdown-bg', '#23272e')
    root.style.setProperty('--milkdown-fg', '#e5e7eb')
    root.style.setProperty('--milkdown-muted', '#9ca3af')
    root.style.setProperty('--milkdown-surface', '#2c323b')
    root.style.setProperty('--milkdown-border', 'rgba(255, 255, 255, 0.14)')
    root.style.setProperty('--milkdown-code-bg', '#2a2f37')
  } else {
    root.style.setProperty('--milkdown-bg', '#ffffff')
    root.style.setProperty('--milkdown-fg', '#1f2937')
    root.style.setProperty('--milkdown-muted', '#6b7280')
    root.style.setProperty('--milkdown-surface', '#f7f8fa')
    root.style.setProperty('--milkdown-border', 'rgba(15, 23, 42, 0.12)')
    root.style.setProperty('--milkdown-code-bg', '#f4f6f8')
  }
}

function notifyDirtyToOuter (dirty: boolean) {
  window.parent?.postMessage({ channel: MSG_CHANNEL, type: 'dirty', dirty }, location.origin)
}

function computeIsDirty (ctx: HostCtx): boolean {
  const file = ctx.store.state.currentFile
  if (!file) return false
  if (file.status === 'unsaved') return true
  return ctx.store.state.currentContent !== (file.content || '')
}

function markStoreDirty (ctx: HostCtx, markdown: string) {
  if (ctx.store.state.currentContent !== markdown) {
    ctx.store.state.currentContent = markdown
  }
  const file = ctx.store.state.currentFile
  if (file && file.status !== 'unsaved') {
    // 原地修改响应式 status，不替换 currentFile 对象引用：
    // 宿主 DefaultEditor 对 currentFile 引用变化会触发 changeFile -> setValue 重置隐藏 Monaco。
    file.status = 'unsaved'
  }
  notifyDirtyToOuter(true)
}

/** 显式立即保存：直接从 Milkdown 实例调用 getMarkdown() 取出最新文本（不等待监听器防抖），再触发宿主保存。 */
function saveNow (ctx: HostCtx, logger: LoggerLike): boolean {
  try {
    if (currentEditor) {
      const md = currentEditor.action(getMarkdown()) as string
      lastEmittedMarkdown = md
      markStoreDirty(ctx, md)
      ctx.store.state.currentContent = md
    }
    ctx.editor.triggerSave()
    notifyDirtyToOuter(computeIsDirty(ctx))
    return true
  } catch (error) {
    logger.warn('milkdown explicit save failed', error)
    ctx.ui.useToast().show('warning', errorMessage(error), 5000)
    return false
  }
}

function insertMathAtSelection (mode: 'inline' | 'block', ctx: HostCtx, logger: LoggerLike) {
  if (!currentEditor) return
  try {
    currentEditor.action((mCtx) => {
      const view = mCtx.get(editorViewCtx)
      const schema = mCtx.get(schemaCtx)
      const typeName = mode === 'inline' ? 'math_inline' : 'math_block'
      const nodeType = schema.nodes[typeName]
      if (!nodeType) throw new Error(`Missing schema node type: ${typeName}`)
      // 直接按节点类型插入（不走 markdown 字符串解析/非法 pos=-1），由 listener 自然导出回 $...$ / $$...$$。
      // 初始光标常在文档起点 0，用 prosemirror-transform 的 insertPoint 找最近可安放该节点类型的合法位置，避免静默丢弃。
      const node = nodeType.create({ value: 'E = mc^2' })
      const pos = insertPoint(view.state.doc, view.state.selection.from, nodeType)
      if (pos === null || pos === undefined) throw new Error(`No valid insertion point for ${typeName}`)
      view.dispatch(view.state.tr.insert(pos, node).scrollIntoView())
      view.focus()
    })
  } catch (error) {
    logger.error('insert math failed', error)
    ctx.ui.useToast().show('warning', errorMessage(error), 4000)
  }
}

async function buildEditorInstance (
  ctx: HostCtx,
  logger: LoggerLike,
  content: string,
  uri: string,
): Promise<void> {
  const mySeq = ++buildSeq
  suppressUpdates = true
  let instanceInitialDoc: ProseNode | null = null

  const prev = currentEditor
  currentEditor = null
  if (prev) {
    try {
      await prev.destroy()
    } catch (error) {
      logger.debug('previous milkdown instance destroy warning', error)
    }
  }
  if (mySeq !== buildSeq) {
    suppressUpdates = false
    return
  }

  const container = document.getElementById('editor')
  if (!container) {
    suppressUpdates = false
    throw new Error('Missing #editor container')
  }
  container.innerHTML = ''

  const uploader = uploaderFactory(ctx, logger)
  const imageView = $view(imageSchema.node, () => {
    const factory = createImageNodeViewFactory({
      getCurrentFile: () => ctx.store.state.currentFile,
      buildAttachmentUrl: (repo, path) => ctx.base.getAttachmentURL({
        repo,
        path,
        name: ctx.utils.path.basename(path),
        type: 'file',
      }, { origin: false }),
    })
    return (node) => factory(node)
  })

  const editor = Editor.make()
    .use(commonmark)
    .use(gfm)
    .use(emoji)
    .use(history)
    .use(clipboard)
    .use(indent)
    .use(trailing)
    .use(cursor)
    .use(listener)
    .use(frontmatter)
    .use(codeBlockComponent)
    .use(linkTooltipPlugin)
    .use(upload)
    .use(imageView)
    .use(mathPlugins)
    .config((mCtx) => {
      mCtx.set(defaultValueCtx, content)
      mCtx.set(rootCtx, container)
      mCtx.update(editorViewOptionsCtx, (prev) => ({
        ...prev,
        editable: () => !ctx.args.FLAG_READONLY,
        attributes: {
          class: 'ProseMirror milkdown-prosemirror',
        },
      }))
      // theme-nord v8 导出普通 Config 函数 nord(ctx: Ctx): void（非 MilkdownPlugin），在此调用并让它合并 class 属性
      nord(mCtx)
      mCtx.update(codeBlockConfig.key, (prev: CodeBlockConfig): CodeBlockConfig => ({
        ...prev,
        languages: cmLanguages,
      }))
      mCtx.update(indentConfig.key, (prev: IndentConfigOptions): IndentConfigOptions => ({
        ...prev,
        type: 'space',
        size: Number(ctx.setting.getSetting('editor.tab-size', 4)) || 4,
      }))
      mCtx.update(uploadConfig.key, (prev: UploadOptions): UploadOptions => ({
        ...prev,
        uploader,
        enableHtmlFileUploader: true,
      }))
      mCtx.set(listenerConfigCtx, { debounce: 50 })
      mCtx.get(listenerCtx).markdownUpdated((_mCtx, markdown) => {
        if (suppressUpdates || mySeq !== buildSeq) return
        const view = _mCtx.get(editorViewCtx)
        // Milkdown 初次装载也会触发一次 markdownUpdated，且序列化结果与原始磁盘文本存在规范化差异；
        // 只有 ProseMirror 文档结构真正变化（非初次装载/纯选区变化）才回写 currentContent 与脏标记。
        if (instanceInitialDoc && view.state.doc.eq(instanceInitialDoc)) {
          lastEmittedMarkdown = markdown
          return
        }
        lastEmittedMarkdown = markdown
        markStoreDirty(ctx, markdown)
      })
    })

  try {
    await editor.create()
  } catch (error) {
    suppressUpdates = false
    logger.error('milkdown v8 create failed', error)
    ctx.ui.useToast().show('warning', errorMessage(error), 8000)
    throw error
  }

  if (mySeq !== buildSeq) {
    try {
      await editor.destroy()
    } catch {
      // ignore destroy race
    }
    suppressUpdates = false
    return
  }

  currentEditor = editor
  activeUri = uri
  loadedFileContent = content
  instanceInitialDoc = editor.action((mCtx) => mCtx.get(editorViewCtx).state.doc)
  lastEmittedMarkdown = content
  suppressUpdates = false
  notifyDirtyToOuter(false)
}

function main () {
  const ctx = getParentHostCtx()
  const logger = ctx.utils.getLogger(__EXTENSION_ID__ + '.editor')

  applyHostThemeVars(ctx)
  applyStylesToDomRef = () => applyHostThemeVars(ctx)

  // 外层通过 iframe.contentWindow.postMessage 投递消息，事件派发在本 iframe 的 window 上（不是 window.parent）
  window.addEventListener('message', (evt: MessageEvent) => {
    if (evt.origin !== location.origin) return
    if (evt.source !== window.parent) return
    const data = evt.data as { channel?: string, action?: string, mode?: string } | null
    if (!data || data.channel !== MSG_CHANNEL || typeof data.action !== 'string') return

    if (data.action === 'save') saveNow(ctx, logger)
    else if (data.action === 'insert-math-inline') insertMathAtSelection('inline', ctx, logger)
    else if (data.action === 'insert-math-block') insertMathAtSelection('block', ctx, logger)
  })

  window.addEventListener('keydown', (evt) => {
    if ((evt.ctrlKey || evt.metaKey) && (evt.key === 's' || evt.key === 'S')) {
      evt.preventDefault()
      evt.stopPropagation()
      saveNow(ctx, logger)
    }
  }, true)

  // 双击公式节点唤起宿主 modal 修改公式源码
  document.addEventListener('dblclick', (evt) => {
    const target = evt.target as HTMLElement | null
    const mathDom = target?.closest?.('[data-math-value]') as HTMLElement | null
    if (!mathDom || !currentEditor) return
    const value = mathDom.dataset.mathValue || ''
    void (async () => {
      try {
        const input = await ctx.ui.useModal().input({
          title: 'LaTeX',
          value,
          placeholder: 'E = mc^2',
        })
        if (input === null || input === undefined) return
        const view = currentEditor?.action((mCtx) => mCtx.get(editorViewCtx))
        if (!view) return
        const pos = view.posAtDOM(mathDom, 0)
        const doc = view.state.doc
        const node = doc.nodeAt(pos)
        if (node && (node.type.name === 'math_inline' || node.type.name === 'math_block')) {
          const tr = view.state.tr.setNodeMarkup(pos, undefined, { ...node.attrs, value: input })
          view.dispatch(tr)
        }
      } catch (error) {
        logger.debug('edit math modal closed/failed', error)
      }
    })()
  })

  // 切换文件或外部内容变更时按需重建编辑器；普通保存引起的状态刷新不重载（保留光标/滚动位置）。
  const rebuildFromStore = async (force = false) => {
    const file = ctx.store.state.currentFile
    if (!file || !ctx.doc.isMarkdownFile(file)) return
    const nextUri = getDocUri(file)
    const nextContent = file.content || ''
    const needReload = force || shouldReloadEditor({
      prevUri: activeUri,
      nextUri,
      fileContent: nextContent,
      currentContent: ctx.store.state.currentContent,
      lastEmittedMarkdown,
      loadedFileContent,
    })
    if (!needReload) {
      notifyDirtyToOuter(computeIsDirty(ctx))
      return
    }
    // 切到新文件或外部磁盘真实变更时，以目标文件的磁盘内容初始化
    const initialContent = nextUri !== activeUri ? nextContent : (nextContent || ctx.store.state.currentContent || '')
    ctx.store.state.currentContent = initialContent
    await buildEditorInstance(ctx, logger, initialContent, nextUri)
  }

  // 分开监听原始值（字符串），避免 getter 返回新数组字面量导致 currentFile 对象引用变化时误判内容变化；
  // 初始装载显式执行一次，避免两个 immediate watch 并发触发重复 buildEditorInstance。
  ctx.store.watch(
    () => String(ctx.store.state.currentFile?.repo || '') + '\u0000' + String(ctx.store.state.currentFile?.path || ''),
    () => { void rebuildFromStore(true).catch(e => logger.warn('reload on file switch failed', e)) },
  )
  ctx.store.watch(
    () => ctx.store.state.currentFile?.content,
    () => { void rebuildFromStore(false).catch(e => logger.warn('reload on file.content change failed', e)) },
  )
  void rebuildFromStore(true).catch(e => logger.warn('initial milkdown load failed', e))

  // 跟踪外部 currentContent 同步（例如默认编辑器切换回来时内容更新）
  ctx.store.watch(
    () => ctx.store.state.currentContent,
    () => { notifyDirtyToOuter(computeIsDirty(ctx)) },
  )

  ctx.registerHook('THEME_CHANGE', () => {
    applyStylesToDomRef?.()
    document.documentElement.setAttribute('data-theme-tick', String(Date.now()))
  })
  ctx.registerHook('PALETTE_CHANGE', () => applyStylesToDomRef?.())

  // 双击编辑后直接通知状态
  window.addEventListener('pagehide', () => {
    suppressUpdates = true
    buildSeq++
    void currentEditor?.destroy().catch(() => undefined)
    currentEditor = null
  }, { once: true })

  notifyDirtyToOuter(false)
}

try {
  main()
} catch (error) {
  const pre = document.createElement('pre')
  pre.style.cssText = 'padding:16px;white-space:pre-wrap;color:#c0392b;'
  pre.textContent = errorMessage(error)
  document.body.appendChild(pre)
}
