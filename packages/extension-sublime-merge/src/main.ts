import { registerPlugin } from '@yank-note/runtime-api'
import { cleanBridgeErrorMessage } from './sublime-core'

const extensionName = __EXTENSION_ID__

const settingKeySmgPath = 'plugin.sublime-merge.smg-path'
const settingGroup = 'sublime-merge'

interface SublimeBridge {
  extension?: {
    openInSublimeMerge?: (request: { repo: string, path: string, type: 'file' | 'dir' }) => Promise<void>
  }
}

function getBridgeExtension () {
  const bridge = (globalThis as unknown as { __YN_BRIDGE__?: SublimeBridge }).__YN_BRIDGE__
  return bridge ? bridge.extension : undefined
}

registerPlugin({
  name: extensionName,
  register (ctx) {
    const i18n = ctx.i18n.createI18n({
      en: {
        'open-in-sublime-merge': 'Open in Sublime Merge',
        'show-history-in-sublime-merge': 'Show History in Sublime Merge',
        'smerge-command-path': 'Smerge Command Path',
        'smerge-command-path-desc': 'Path to the smerge executable (or command name in PATH), e.g. smerge or C:\\Program Files\\Sublime Merge\\smerge.exe',
        'error-tips-title': 'Failed to Launch Sublime Merge',
        'error-tips': 'Could not run the Smerge command. It may not be installed, not in PATH, or the "Smerge Command Path" setting is incorrect.\n\nDetails: %s\n\nOpen settings to check the command path now?',
        'bridge-unavailable': 'Sublime Merge integration requires the Dubuqi Note desktop bridge.',
        'open-current-repo': 'Open Current Repository in Sublime Merge',
      },
      'zh-CN': {
        'open-in-sublime-merge': '在 Sublime Merge 中打开',
        'show-history-in-sublime-merge': '在 Sublime Merge 中显示历史',
        'smerge-command-path': 'Smerge 命令路径',
        'smerge-command-path-desc': 'smerge 可执行文件路径或 PATH 中的命令名，例如 smerge 或 C:\\Program Files\\Sublime Merge\\smerge.exe',
        'error-tips-title': '无法启动 Sublime Merge',
        'error-tips': '无法运行 Smerge 命令：可能尚未安装 smerge、不在 PATH 环境变量中，或「Smerge 命令路径」填写有误。\n\n详情：%s\n\n是否现在打开设置检查命令路径？',
        'bridge-unavailable': 'Sublime Merge 功能需要 Dubuqi Note 桌面端桥接支持。',
        'open-current-repo': '在 Sublime Merge 中打开当前仓库',
      },
      'zh-TW': {
        'open-in-sublime-merge': '在 Sublime Merge 中開啟',
        'show-history-in-sublime-merge': '在 Sublime Merge 中顯示歷史',
        'smerge-command-path': 'Smerge 命令路徑',
        'smerge-command-path-desc': 'smerge 可執行檔路徑或 PATH 中的命令名稱',
        'error-tips-title': '無法啟動 Sublime Merge',
        'error-tips': '無法執行 Smerge 命令：可能尚未安裝 smerge、不在 PATH 中，或「Smerge 命令路徑」設定有誤。\n\n詳情：%s\n\n是否現在開啟設定檢查命令路徑？',
        'bridge-unavailable': 'Sublime Merge 功能需要 Dubuqi Note 桌面端橋接支援。',
        'open-current-repo': '在 Sublime Merge 中開啟目前儲存庫',
      },
      ru: {
        'open-in-sublime-merge': 'Открыть в Sublime Merge',
        'show-history-in-sublime-merge': 'Показать историю в Sublime Merge',
        'smerge-command-path': 'Путь к команде Smerge',
        'smerge-command-path-desc': 'Путь к исполняемому файлу smerge или имя команды в PATH',
        'error-tips-title': 'Не удалось запустить Sublime Merge',
        'error-tips': 'Не удалось выполнить команду Smerge: возможно, smerge не установлен, отсутствует в PATH или указан неверный путь в настройках.\n\nПодробности: %s\n\nОткрыть настройки пути к команде сейчас?',
        'bridge-unavailable': 'Интеграция Sublime Merge требует настольный мост Dubuqi Note.',
        'open-current-repo': 'Открыть текущий репозиторий в Sublime Merge',
      },
    })

    function ensureGroup (schema: { groups: Array<{ value: string, label: string }> }) {
      const next: Array<{ value: string, label: string }> = []
      let merged = false
      for (const group of schema.groups) {
        if (group.value !== settingGroup) {
          next.push(group)
        } else if (!merged) {
          next.push({ ...group, value: settingGroup, label: 'Sublime Merge' })
          merged = true
        }
      }
      if (!merged) next.push({ value: settingGroup, label: 'Sublime Merge' })
      schema.groups = next
    }

    const applySchema = () => {
      ctx.setting.changeSchema(schema => {
        ensureGroup(schema)
        const properties = schema.properties as unknown as Record<string, Record<string, unknown>>
        properties[settingKeySmgPath] = {
          title: i18n.t('smerge-command-path'),
          description: i18n.t('smerge-command-path-desc'),
          type: 'string',
          defaultValue: 'smerge',
          group: settingGroup,
          required: true,
          options: {
            inputAttributes: { placeholder: 'smerge' },
          },
        }
      })
    }

    applySchema()
    ctx.registerHook('I18N_CHANGE_LANGUAGE', () => {
      applySchema()
    })

    const actionName = extensionName + '.open'

    async function openInSublimeMerge (node: { repo: string, type: string, path: string }) {
      if (node.type !== 'file' && node.type !== 'dir') return
      const extBridge = getBridgeExtension()
      if (!extBridge || typeof extBridge.openInSublimeMerge !== 'function') {
        ctx.ui.useToast().show('warning', i18n.t('bridge-unavailable'), 5000)
        return
      }

      try {
        // 主进程窄桥负责根据设置键拼装 smerge 参数（log + 路径 / 目录路径）、校验仓库边界并 execFile
        await extBridge.openInSublimeMerge({
          repo: node.repo,
          path: node.path,
          type: node.type,
        })
      } catch (error) {
        // 只弹一个干净的确认框（不叠加 toast，不暴露 IPC 通道名/多层 Error 前缀），用户确认后再深链打开设置
        const detail = cleanBridgeErrorMessage(error)
        const openSettings = await ctx.ui.useModal().confirm({
          title: i18n.t('error-tips-title'),
          content: i18n.t('error-tips', detail),
          okType: 'normal',
        })
        if (openSettings) {
          ctx.setting.showSettingPanel(settingKeySmgPath)
        }
      }
    }

    function getItems (node: { repo?: string, type?: string, path?: string }) {
      const items: Array<Record<string, unknown>> = []
      if (!node || !node.repo || node.repo.startsWith('__')) return items

      if (node.type === 'file') {
        items.push({
          id: actionName + '-history',
          type: 'normal',
          icon: 'history-solid',
          label: i18n.t('show-history-in-sublime-merge'),
          onClick: () => { void openInSublimeMerge({ repo: node.repo!, type: 'file', path: node.path || '/' }) },
        })
      } else if (node.type === 'dir') {
        items.push({
          id: actionName + '-dir',
          type: 'normal',
          icon: 'folder-open-solid',
          label: i18n.t('open-in-sublime-merge'),
          onClick: () => { void openInSublimeMerge({ repo: node.repo!, type: 'dir', path: node.path || '/' }) },
        })
      }

      return items
    }

    ctx.action.registerAction({
      name: actionName,
      description: i18n.t('open-current-repo'),
      forUser: true,
      handler: () => {
        const repo = ctx.store.state.currentRepo
        if (repo) {
          void openInSublimeMerge({ repo: repo.name, type: 'dir', path: '/' })
        }
      },
    })

    ctx.tree.tapContextMenus((items, node) => {
      items.push(...(getItems(node) as never[]))
    })

    ctx.workbench.FileTabs.tapTabContextMenus((items, tab) => {
      const doc = tab.payload?.file as { repo?: string, type?: string, path?: string } | undefined
      if (!doc || !doc.type || doc.repo === undefined || doc.repo.startsWith('__')) return
      items.push(...(getItems({ repo: doc.repo, type: doc.type, path: doc.path }) as never[]))
    })

    // 状态栏「工具」菜单入口（order 落入插件统一区间 300~399）
    ctx.statusBar.tapMenus((menus) => {
      const toolMenu = menus['status-bar-tool'] as { list?: Array<Record<string, unknown>> } | undefined
      if (!toolMenu || !toolMenu.list) return
      const repo = ctx.store.state.currentRepo
      if (!repo) return
      toolMenu.list.push({
        id: actionName + '-status',
        type: 'normal',
        title: i18n.t('open-current-repo'),
        order: 320,
        onClick: () => { void openInSublimeMerge({ repo: repo.name, type: 'dir', path: '/' }) },
      })
    })

    if ('tapNodeActionButtons' in ctx.tree && typeof ctx.tree.tapNodeActionButtons === 'function') {
      ctx.tree.tapNodeActionButtons((buttons, node) => {
        if (node.type === 'dir' && node.path === '/' && node.repo && !node.repo.startsWith('__')) {
          buttons.unshift({
            id: actionName,
            icon: 'history-solid',
            title: i18n.t('open-in-sublime-merge'),
            onClick: () => { void openInSublimeMerge(node as { repo: string, type: string, path: string }) },
          })
        }
      })
    }
  },
})
