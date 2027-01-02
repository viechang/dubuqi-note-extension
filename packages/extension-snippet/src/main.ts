import type { App } from 'vue'
import { registerPlugin } from './host'
import SnippetManage from './components/SnippetManage.vue'
import { SnippetManager } from './snippet'
import { createSnippetI18n } from './i18n'

const extensionName = __EXTENSION_ID__
const openActionName = extensionName + '.open'

registerPlugin({
  name: extensionName,
  register (ctx) {
    const i18n = createSnippetI18n(ctx)
    const logger = ctx.utils.getLogger(extensionName)
    const { ref, defineComponent, h } = ctx.lib.vue

    const mgr = SnippetManager.getInstance(ctx, extensionName, {
      onLoadWarning: (reason) => {
        logger.warn('snippet load warning', reason)
      },
    })
    mgr.load()
    void mgr.whenReady()

    const active = ref(false)

    const Root = defineComponent({
      name: 'SnippetRoot',
      setup () {
        return () => h(SnippetManage, {
          manager: mgr,
          active: active.value,
          onClose: () => {
            active.value = false
          },
        })
      },
    })

    const container = document.createElement('div')
    container.className = 'snippet-pane-container'
    document.body.appendChild(container)

    const app: App = ctx.lib.vue.createApp(Root)
    app.mount(container)

    function openSnippetManage (): { ok: boolean } {
      if (ctx.args.FLAG_READONLY) return { ok: false }
      active.value = true
      return { ok: true }
    }

    const applyActions = () => {
      ctx.action.registerAction({
        name: openActionName,
        description: i18n.t('open_action'),
        forUser: true,
        handler: openSnippetManage,
      })
    }

    applyActions()

    ctx.statusBar.tapMenus((menus) => {
      menus['status-bar-tool']?.list?.push({
        id: extensionName,
        type: 'normal',
        title: i18n.t('snippet_title'),
        tips: i18n.t('status_tips'),
        onClick: () => { openSnippetManage() },
      })
    })

    ctx.registerHook('I18N_CHANGE_LANGUAGE', () => {
      applyActions()
      ctx.statusBar.refreshMenu()
    })
  },
})
