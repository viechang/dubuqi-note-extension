import { registerPlugin } from '@yank-note/runtime-api'
import { buildAlphabetRegex, defaultDicName, defaultWordRegex, fetchAvailableDictionaries, i18n, initSpellchecker, settingKeyDicName, settingKeyWordRegex } from './lib'
import type { IDisposable } from '@yank-note/runtime-api/types/types/third-party/monaco-editor'

const extensionId = __EXTENSION_ID__
const settingGroup = 'spellchecker'
const DATA_DIR = extensionId.replace(/\//g, '$') + '/'

interface SpellBridge {
  extension?: {
    getUserDataPath?: () => Promise<string>
  }
}

function getBridgeExtension (): SpellBridge['extension'] {
  const bridge = (globalThis as unknown as { __YN_BRIDGE__?: SpellBridge }).__YN_BRIDGE__
  return bridge ? bridge.extension : undefined
}

async function resolveUserDataDir (): Promise<string> {
  try {
    const ext = getBridgeExtension()
    if (ext && typeof ext.getUserDataPath === 'function') {
      const value = await ext.getUserDataPath()
      if (typeof value === 'string' && value.trim()) return value
    }
  } catch {
    // 窄桥不可用时回退到相对目录名描述，绝不向设置面板钩子抛错
  }
  return DATA_DIR
}

registerPlugin({
  name: extensionId,
  register (ctx) {
    let lastUserDataDir = ''
    const getCachedUserDataDir = () => lastUserDataDir || DATA_DIR

    const buildSchemaProperties = (dictNames: string[]) => {
      const current = String(ctx.setting.getSetting(settingKeyDicName, defaultDicName) || defaultDicName)
      const enumValues = Array.from(new Set([defaultDicName, ...dictNames, current])).filter(Boolean)
      const dictList = enumValues.length ? enumValues : [defaultDicName]

      return {
        [settingKeyDicName]: {
          title: i18n.t('setting-dictionary'),
          type: 'string',
          enum: dictList,
          options: {
            enum_titles: dictList.slice(),
            inputAttributes: {},
          },
          description: i18n.t('setting-dictionary-desc', getCachedUserDataDir().replace(/\\/g, '/')),
          defaultValue: defaultDicName,
          group: settingGroup,
          required: true,
        },
        [settingKeyWordRegex]: {
          title: i18n.t('setting-word-regex'),
          type: 'string',
          description: i18n.t('setting-word-regex-desc'),
          options: {},
          defaultValue: defaultWordRegex,
          group: settingGroup,
          required: true,
          validator: (_schema: unknown, value: unknown, path: string) => {
            if (typeof value !== 'string' || !value) {
              return [{ path, property: settingKeyWordRegex, message: i18n.t('setting-word-regex-required') }]
            }
            try {
              buildAlphabetRegex(value, false)
            } catch (error) {
              const msg = error instanceof Error ? error.message : String(error)
              return [{ path, property: settingKeyWordRegex, message: i18n.t('setting-word-regex-invalid', msg) }]
            }
            return []
          },
        },
      }
    }

    const applySchema = (dictNames?: string[]) => {
      ctx.setting.changeSchema((schema) => {
        const groups = schema.groups as Array<{ value: string, label: string }>
        const next: Array<{ value: string, label: string }> = []
        let merged = false
        const label = i18n.t('setting-group-title')
        for (const group of groups) {
          if (group.value !== settingGroup) {
            next.push(group)
          } else if (!merged) {
            next.push({ ...group, value: settingGroup, label })
            merged = true
          }
        }
        if (!merged) next.push({ value: settingGroup, label })
        schema.groups = next

        const props = buildSchemaProperties(dictNames || [])
        const target = schema.properties as unknown as Record<string, Record<string, unknown>>
        Object.assign(target, props)
      })
    }

    // 立即注册设置 schema（不再等 Monaco editor ready，确保插件一启用设置页就能写入展示）
    applySchema()

    ctx.registerHook('I18N_CHANGE_LANGUAGE', () => {
      applySchema()
    })

    let reloadSpellcheckerRef: (() => void) | null = null

    // 每次打开设置页前刷新可选词典列表与真实 USER_DATA 目录说明；
    // 全程吞错兜底，绝不向 { breakable: true } 的 BEFORE_SHOW 抛出未处理拒绝。
    ctx.registerHook('SETTING_PANEL_BEFORE_SHOW', async () => {
      try {
        const [items, dirPath] = await Promise.all([
          fetchAvailableDictionaries().catch(() => [] as string[]),
          resolveUserDataDir(),
        ])
        lastUserDataDir = dirPath
        applySchema(items)
      } catch {
        applySchema()
      }
    })

    ctx.registerHook('SETTING_CHANGED', async ({ changedKeys }: { changedKeys?: string[] }) => {
      const keys = changedKeys || []
      if (!keys.includes(settingKeyDicName) && !keys.includes(settingKeyWordRegex)) return
      try {
        reloadSpellcheckerRef?.()
      } catch {
        // 重载拼写检查失败不阻塞设置写入流程
      }
    })

    ctx.editor.whenEditorReady().then(({ editor, monaco }) => {
      const storageEnabledKey = extensionId + '.enabled'
      const toggleActionId = extensionId + '.toggle'

      const enabled = ctx.lib.vue.ref(ctx.storage.get(storageEnabledKey, true))

      let spellchecker: IDisposable | null = null

      const when = () => ctx.editor.isDefault()

      const reloadSpellchecker = () => {
        spellchecker?.dispose()
        spellchecker = enabled.value ? initSpellchecker(monaco, editor) : null
      }
      reloadSpellcheckerRef = reloadSpellchecker

      ctx.lib.vue.watchEffect(() => {
        reloadSpellchecker()
        ctx.storage.set(storageEnabledKey, enabled.value)
        ctx.statusBar.refreshMenu()
      })

      ctx.action.registerAction({
        name: toggleActionId,
        forUser: true,
        keys: [ctx.keybinding.CtrlCmd, ctx.keybinding.Alt, 'x'],
        description: i18n.t('enable-or-disable-check-spelling-desc'),
        when,
        handler: () => {
          enabled.value = !enabled.value
        },
      })

      ctx.statusBar.tapMenus((menus) => {
        if (!when()) return
        const toolMenu = menus['status-bar-tool']
        if (!toolMenu || !toolMenu.list) return

        toolMenu.list.push({
          id: toggleActionId,
          type: 'normal',
          title: i18n.t('check-spelling'),
          order: 330,
          checked: enabled.value,
          subTitle: ctx.keybinding.getKeysLabel(toggleActionId),
          onClick: () => {
            ctx.action.getActionHandler(toggleActionId)()
          },
        })
      })
    })
  },
})
