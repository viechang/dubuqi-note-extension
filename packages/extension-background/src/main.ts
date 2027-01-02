import { ensureSettingGroup, errorMessage, getBridge, registerPlugin } from './host'
import {
  BackgroundApplier,
  classifyBackgroundInput,
  DEFAULT_OPACITY,
  LAST_PATH_STORAGE_KEY,
  OPACITY_KEY,
  PATH_KEY,
  STYLE_ELEMENT_ID,
  TOGGLE_ACTION,
} from './background-core'
import { createBackgroundI18n } from './i18n'

const extensionId = __EXTENSION_ID__

registerPlugin({
  name: extensionId,
  register (ctx) {
    const logger = ctx.utils.getLogger(extensionId)
    const i18n = createBackgroundI18n(ctx)

    const getStyleElement = (): HTMLStyleElement => {
      const existing = document.getElementById(STYLE_ELEMENT_ID)
      if (existing instanceof HTMLStyleElement) return existing
      const el = document.createElement('style')
      el.id = STYLE_ELEMENT_ID
      document.head.appendChild(el)
      return el
    }

    const applier = new BackgroundApplier({
      onStyle: css => {
        getStyleElement().textContent = css
      },
      resolveLocal: async (filePath) => {
        const reader = getBridge()?.dialog?.readImageDataUrl
        if (!reader) throw new Error('readImageDataUrl bridge unavailable')
        return reader(filePath)
      },
      onLocalError: (error) => {
        logger.warn('failed to read local background image', error)
        ctx.ui.useToast().show('warning', i18n.t('toggle-load-failed', errorMessage(error)), 4000)
      },
    })

    const applyCurrent = async (): Promise<string> => {
      const rawPath = ctx.setting.getSetting(PATH_KEY, '')
      const rawOpacity = ctx.setting.getSetting(OPACITY_KEY, DEFAULT_OPACITY)
      const source = classifyBackgroundInput(rawPath)
      if (source.kind === 'local' && !getBridge()?.dialog?.readImageDataUrl) {
        ctx.ui.useToast().show('warning', i18n.t('toggle-bridge-missing'), 4000)
      }
      const outcome = await applier.apply(source, rawOpacity)
      if (outcome === 'invalid-http') {
        ctx.ui.useToast().show('warning', i18n.t('toggle-https-only'), 4000)
      } else if (outcome === 'invalid-data') {
        ctx.ui.useToast().show('warning', i18n.t('toggle-invalid-data'), 4000)
      } else if (outcome === 'invalid-scheme') {
        ctx.ui.useToast().show('warning', i18n.t('toggle-invalid-scheme'), 4000)
      }
      return outcome
    }

    const applySchema = () => {
      ctx.setting.changeSchema((schema) => {
        // 独立分组（归属新版设置左侧导航「扩展」区，位于 background 专属区块，不混入系统外观分区）
        ensureSettingGroup(schema, 'background', i18n.t('group-title'))
        schema.properties[PATH_KEY] = {
          title: i18n.t('path-title'),
          description: i18n.t('path-desc'),
          group: 'background',
          type: 'string',
          defaultValue: '',
          openDialogOptions: {
            properties: ['openFile'],
            filters: [{ name: 'Images', extensions: ['jpeg', 'jpg', 'png', 'webp', 'gif', 'svg', 'bmp', 'avif', 'ico'] }],
          },
        }
        schema.properties[OPACITY_KEY] = {
          title: i18n.t('opacity-title'),
          description: i18n.t('opacity-desc'),
          group: 'background',
          type: 'number',
          defaultValue: DEFAULT_OPACITY,
          format: 'range',
          step: 0.01,
          minimum: 0,
          maximum: 1,
        }
      })
    }

    const rememberPath = (value: unknown) => {
      if (typeof value === 'string' && value.trim()) {
        const ok = ctx.utils.storage.set(LAST_PATH_STORAGE_KEY, value.trim())
        if (!ok) logger.warn('failed to persist last background path to local storage')
      }
    }

    const toggleBackground = async () => {
      const current = ctx.setting.getSetting(PATH_KEY, '')
      const next = current
        ? ''
        : ctx.utils.storage.get(LAST_PATH_STORAGE_KEY, '')
      await ctx.setting.setSetting(PATH_KEY, next)
      return { enabled: !!next }
    }

    const applyActions = () => {
      ctx.action.registerAction({
        name: TOGGLE_ACTION,
        description: i18n.t('toggle-title'),
        forUser: true,
        forMcp: true,
        mcpDescription: 'Toggle the custom background image on or off. Args: none. Returns { enabled: boolean }.',
        keys: [ctx.keybinding.Shift, ctx.keybinding.Alt, 'B'],
        handler: () => toggleBackground(),
      })
    }

    applySchema()
    applyActions()

    rememberPath(ctx.setting.getSetting(PATH_KEY, ''))

    ctx.registerHook('SETTING_CHANGED', (payload: { changedKeys?: string[], settings?: Record<string, unknown> } | undefined) => {
      const changedKeys = payload?.changedKeys || []
      if (changedKeys.includes(PATH_KEY)) {
        rememberPath(payload?.settings?.[PATH_KEY] ?? ctx.setting.getSetting(PATH_KEY, ''))
      }
      if (changedKeys.includes(PATH_KEY) || changedKeys.includes(OPACITY_KEY)) {
        void applyCurrent().catch(error => logger.warn('apply background failed', error))
      }
    })

    ctx.registerHook('I18N_CHANGE_LANGUAGE', () => {
      applySchema()
      applyActions()
    })

    void applyCurrent().catch(error => logger.warn('initial background apply failed', error))
  },
})
