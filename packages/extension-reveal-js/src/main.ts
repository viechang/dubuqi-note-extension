import { registerPlugin } from '@yank-note/runtime-api'
import { present, i18n } from './helper'
import RevealPreviewer from './RevealPreviewer.vue'

const extensionId = __EXTENSION_ID__

registerPlugin({
  name: extensionId,
  register (ctx) {
    ctx.statusBar.tapMenus(menus => {
      // 落入插件统一 order 区间（300~399），分隔线交由宿主 StatusBarMenu 统一清理首尾/相邻项
      menus['status-bar-tool']?.list?.push(
        {
          id: extensionId + '-present',
          type: 'normal',
          title: i18n.t('present'),
          onClick: () => present(),
          order: 340,
        },
        {
          id: extensionId + '-print',
          type: 'normal',
          title: i18n.t('print'),
          onClick: () => present(true),
          order: 341,
        }
      )
    })

    ctx.view.registerPreviewer({
      name: 'Reveal.js',
      component: RevealPreviewer,
    })
  }
})
