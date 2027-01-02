import { registerPlugin } from './host'
import CustomEditor from './CustomEditor.vue'
import { createMilkdownI18n } from './i18n'

const extensionName = __EXTENSION_ID__

registerPlugin({
  name: extensionName,
  register (ctx) {
    const i18n = createMilkdownI18n(ctx)

    ctx.editor.registerCustomEditor({
      name: 'milkdown',
      get displayName () { return i18n.t('displayName') },
      component: CustomEditor,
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

    // 语言变化时触发一次自定义编辑器列表刷新（主界面编辑器切换按钮读取 displayName getter）
    ctx.registerHook('I18N_CHANGE_LANGUAGE', () => {
      ctx.action.getActionHandler('editor.refresh-custom-editor')()
    })
  },
})
