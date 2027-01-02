import type { HostDoc } from './host'
import { registerPlugin } from './host'
import DrawioCustomEditor from './DrawioCustomEditor.vue'
import { createDrawioMarkdownPlugin } from './drawio'
import { createDrawioI18n } from './i18n'
import { buildInitialDrawioSvg, INITIAL_DRAWIO_XML, isDrawioFilePath, MINIMAL_PNG_BASE64, openDocWithCustomEditor } from './drawio-core'
import { buildDrawioEditorUrl, drawioEditorState } from './editor-state'

const extensionId = __EXTENSION_ID__

function toDoc (path: string, repo: string, name?: string): HostDoc {
  return {
    repo,
    path,
    name: name || path.split('/').filter(Boolean).pop() || path,
    type: 'file',
  }
}

registerPlugin({
  name: extensionId,
  register (ctx) {
    const i18n = createDrawioI18n(ctx)

    ctx.markdown.registerPlugin(createDrawioMarkdownPlugin(ctx))

    ctx.editor.registerCustomEditor({
      name: 'drawio',
      get displayName () { return i18n.t('display-name') },
      hiddenPreview: true,
      component: DrawioCustomEditor,
      when ({ doc }) {
        return !!(doc && doc.type === 'file' && isDrawioFilePath(doc.path))
      },
      getIsDirty: () => drawioEditorState.dirty.value,
    })

    ctx.doc.registerDocCategory({
      category: 'drawio',
      get displayName () { return i18n.t('display-name') },
      types: [
        {
          id: 'drawio-drawio',
          get displayName () { return i18n.t('create-drawio-file') },
          extension: ['.drawio'],
          plain: true,
          buildNewContent: () => INITIAL_DRAWIO_XML,
        },
        {
          id: 'drawio-svg',
          get displayName () { return i18n.t('create-drawio-svg') },
          extension: ['.drawio.svg'],
          plain: true,
          buildNewContent: () => buildInitialDrawioSvg(),
        },
        {
          id: 'drawio-png',
          get displayName () { return i18n.t('create-drawio-png') },
          extension: ['.drawio.png'],
          plain: false,
          buildNewContent: () => ({ base64Content: MINIMAL_PNG_BASE64 }),
        },
      ],
    })

    const openWithEditor = (file: HostDoc) => {
      openDocWithCustomEditor({
        switchDoc: doc => Promise.resolve(ctx.doc.switchDoc(doc)),
        getCurrentFile: () => ctx.store.state.currentFile,
        switchEditor: name => ctx.editor.switchEditor(name),
      }, file, 'drawio').catch(error => {
        ctx.ui.useToast().show('warning', String(error instanceof Error ? error.message : error), 4000)
      })
    }

    // 文件树右键菜单：支持直接在当前标签打开 Draw.io 编辑器或新窗口编辑
    ctx.tree.tapContextMenus((items, node) => {
      if (node.type === 'file' && isDrawioFilePath(node.path)) {
        const file = toDoc(node.path, node.repo, node.name)
        items.push(
          {
            id: `${extensionId}-open-editor-tree`,
            type: 'normal',
            icon: 'pen-solid',
            label: i18n.t('edit-with-drawio'),
            onClick: () => openWithEditor(file),
          },
          {
            id: `${extensionId}-open-new-window-tree`,
            type: 'normal',
            icon: 'menu-external',
            label: i18n.t('edit-in-new-window'),
            onClick: () => {
              ctx.env.openWindow(buildDrawioEditorUrl(file), '_blank', { alwaysOnTop: false })
            },
          },
        )
      }
    })

    // 预览中本地 drawio 图片右键「使用 Draw.io 编辑」
    ctx.view.tapContextMenus((items, e) => {
      const el = e.target as HTMLElement | null
      if (!el || el.tagName !== 'IMG') return
      const originSrc = el.getAttribute(ctx.args.DOM_ATTR_NAME.ORIGIN_SRC)
      const currentFile = ctx.store.state.currentFile
      if (!originSrc || !currentFile || !el.getAttribute(ctx.args.DOM_ATTR_NAME.LOCAL_IMAGE)) return
      if (!isDrawioFilePath(originSrc)) return

      const resolvedPath = ctx.utils.path.resolve(ctx.utils.path.dirname(currentFile.path), originSrc)
      const file = toDoc(resolvedPath, currentFile.repo)
      items.push(
        {
          id: `${extensionId}-edit-with-drawio`,
          type: 'normal',
          icon: 'pen-solid',
          ellipsis: false,
          label: i18n.t('edit-with-drawio'),
          onClick: () => openWithEditor(file),
        },
      )
    })
  },
})
