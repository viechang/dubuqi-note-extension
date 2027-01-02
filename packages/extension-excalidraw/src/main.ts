import type { HostDoc } from './host'
import { ensureSettingGroup, registerPlugin } from './host'
import ExcalidrawCustomEditor from './ExcalidrawCustomEditor.vue'
import {
  buildInitialExcalidrawSvg,
  INITIAL_EXCALIDRAW_JSON,
  isExcalidrawFilePath,
  MINIMAL_PNG_BASE64,
  openDocWithCustomEditor,
  SETTING_KEY_FONT_HANDWRITING,
} from './excalidraw-core'
import { buildExcalidrawEditorUrl, excalidrawEditorState } from './editor-state'
import { createExcalidrawI18n } from './i18n'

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
    const i18n = createExcalidrawI18n(ctx)

    ctx.editor.registerCustomEditor({
      name: 'excalidraw',
      get displayName () { return i18n.t('display-name') },
      hiddenPreview: true,
      component: ExcalidrawCustomEditor,
      when ({ doc }) {
        return !!(doc && doc.type === 'file' && isExcalidrawFilePath(doc.path))
      },
      getIsDirty: () => excalidrawEditorState.dirty.value,
    })

    ctx.doc.registerDocCategory({
      category: 'excalidraw',
      get displayName () { return i18n.t('display-name') },
      types: [
        {
          id: 'excalidraw-json',
          get displayName () { return i18n.t('create-file') },
          extension: ['.excalidraw'],
          plain: true,
          buildNewContent: () => INITIAL_EXCALIDRAW_JSON,
        },
        {
          id: 'excalidraw-svg',
          get displayName () { return i18n.t('create-svg') },
          extension: ['.excalidraw.svg'],
          plain: true,
          buildNewContent: () => buildInitialExcalidrawSvg(),
        },
        {
          id: 'excalidraw-png',
          get displayName () { return i18n.t('create-png') },
          extension: ['.excalidraw.png'],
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
      }, file, 'excalidraw').catch(error => {
        ctx.ui.useToast().show('warning', i18n.t('load-failed', String(error instanceof Error ? error.message : error)), 4000)
      })
    }

    ctx.tree.tapContextMenus((items, node) => {
      if (node.type === 'file' && isExcalidrawFilePath(node.path)) {
        const file = toDoc(node.path, node.repo, node.name)
        items.push(
          {
            id: `${extensionId}-open-editor-tree`,
            type: 'normal',
            icon: 'pen-solid',
            label: i18n.t('edit-with-excalidraw'),
            onClick: () => openWithEditor(file),
          },
          {
            id: `${extensionId}-open-new-window-tree`,
            type: 'normal',
            icon: 'menu-external',
            label: i18n.t('edit-with-excalidraw-new-window'),
            onClick: () => {
              ctx.env.openWindow(buildExcalidrawEditorUrl(file), '_blank', { alwaysOnTop: false })
            },
          },
        )
      }
    })

    ctx.view.tapContextMenus((items, e) => {
      const el = e.target as HTMLElement | null
      if (!el || el.tagName !== 'IMG') return
      const originSrc = el.getAttribute(ctx.args.DOM_ATTR_NAME.ORIGIN_SRC)
      const currentFile = ctx.store.state.currentFile
      if (!originSrc || !currentFile || !el.getAttribute(ctx.args.DOM_ATTR_NAME.LOCAL_IMAGE)) return
      if (!isExcalidrawFilePath(originSrc)) return

      const resolvedPath = ctx.utils.path.resolve(ctx.utils.path.dirname(currentFile.path), originSrc)
      const file = toDoc(resolvedPath, currentFile.repo)
      items.push(
        {
          id: `${extensionId}-edit-with-excalidraw`,
          type: 'normal',
          icon: 'pen-solid',
          ellipsis: false,
          label: i18n.t('edit-with-excalidraw'),
          onClick: () => openWithEditor(file),
        },
        {
          id: `${extensionId}-edit-with-excalidraw-new-window`,
          type: 'normal',
          icon: 'menu-external',
          ellipsis: false,
          label: i18n.t('edit-with-excalidraw-new-window'),
          onClick: () => {
            ctx.env.openWindow(buildExcalidrawEditorUrl(file), '_blank', { alwaysOnTop: false })
          },
        },
      )
    })

    const applySchema = () => {
      ctx.setting.changeSchema((schema) => {
        ensureSettingGroup(schema, 'excalidraw', 'Excalidraw')
        schema.properties[SETTING_KEY_FONT_HANDWRITING] = {
          title: i18n.t('handwriting-font'),
          description: i18n.t('handwriting-font-desc'),
          type: 'string',
          defaultValue: '',
          group: 'excalidraw',
          options: { inputAttributes: { placeholder: i18n.t('handwriting-placeholder') } },
        }
      })
    }
    applySchema()

    ctx.registerHook('I18N_CHANGE_LANGUAGE', applySchema)
  },
})
