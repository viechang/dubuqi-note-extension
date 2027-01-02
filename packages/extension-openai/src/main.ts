import { errorMessage, ensureSettingGroup, registerPlugin } from './host'
import type { CancellationTokenLike, HostCtx, InlineCompletionContextLike, InlineCompletionsProviderLike, MonacoLike, PositionLike, TextModelLike } from './host'
import AIPanel from './AIPanel.vue'
import {
  defaultBaseUrl,
  defaultModel,
  settingKeyBaseUrl,
  settingKeyProxyUrl,
  type CompletionEndpointMode,
  type OpenAIMode,
  type RequestParamsInput,
} from './openai-core'
import { OpenAIService, type TranslateFn } from './openai'
import { messages, type OpenAIMessages } from './i18n'

const extensionId = __EXTENSION_ID__
const actionName = extensionId + '.trigger'
const openPanelActionName = extensionId + '.open-panel'
const setApiTokenActionName = extensionId + '.set-api-token'
const testConnectionActionName = extensionId + '.test-connection'
const completionEndpointSettingKey = 'plugin.editor-openai.completion-endpoint'
const extraParamsSettingKey = 'plugin.editor-openai.extra-params'

class CompletionProvider implements InlineCompletionsProviderLike {
  private readonly logger

  constructor (
    private readonly monaco: MonacoLike,
    private readonly ctx: HostCtx,
    private readonly service: OpenAIService,
    private readonly t: TranslateFn,
  ) {
    this.logger = ctx.utils.getLogger(extensionId + '.inline')
  }

  freeInlineCompletions (): void {
    // 无外部内联资源句柄需要释放（AbortController 在取消时自行回收）
  }

  handleItemDidShow (): void {
    // 建议显示回调无需额外副作用
  }

  async provideInlineCompletions (
    model: TextModelLike,
    position: PositionLike,
    context: InlineCompletionContextLike,
    token: CancellationTokenLike,
  ) {
    if (!this.service.setting.enable) return { items: [] }
    if (context.triggerKind !== this.monaco.languages.InlineCompletionTriggerKind.Explicit) return { items: [] }
    if (token.isCancellationRequested) return { items: [] }

    const RangeCtor = this.monaco.Range
    const range = new RangeCtor(position.lineNumber, position.column, position.lineNumber, position.column)

    const prefixText = model.getValueInRange(new RangeCtor(1, 1, position.lineNumber, position.column))
    const maxLine = model.getLineCount()
    const suffixText = model.getValueInRange(new RangeCtor(position.lineNumber, position.column, maxLine, model.getLineMaxColumn(maxLine)))
    const prefix = prefixText.slice(-Math.max(1, this.service.setting.prefixLength))
    const suffix = suffixText.slice(0, this.service.setting.suffixLength)

    const params: RequestParamsInput = this.service.buildParamsFromContext(undefined, 'completion')
    params.prefix = prefix
    params.suffix = suffix

    const controller = new AbortController()
    const cancelSub = token.onCancellationRequested(() => controller.abort())

    try {
      const { text } = await this.service.requestOnce(params, {
        stream: false,
        signal: controller.signal,
      })
      if (token.isCancellationRequested || !text) return { items: [] }
      // insertText 使用纯字符串（字面插入），避免模型输出中的 `$` 被当 snippet 占位符展开。
      return {
        items: [{
          text,
          insertText: text,
          range,
        }],
      }
    } catch (error) {
      if (controller.signal.aborted || token.isCancellationRequested || (error instanceof Error && error.name === 'AbortError')) {
        return { items: [] }
      }
      this.logger.warn('inline completion failed', error)
      this.ctx.ui.useToast().show('warning', this.t('error-title', errorMessage(error)), 5000)
      return { items: [] }
    } finally {
      cancelSub?.dispose()
    }
  }
}

registerPlugin({
  name: extensionId,
  register (ctx) {
    const i18n = ctx.i18n.createI18n<Record<keyof OpenAIMessages, string>>(messages, 'en')
    const service = new OpenAIService(ctx, extensionId, i18n.t)
    const logger = ctx.utils.getLogger(extensionId)
    const { ref, defineComponent, h, watch } = ctx.lib.vue

    // 宿主 `getSetting` 读取的是普通非响应式对象，watch(getSetting) 永远不会再触发；
    // 必须监听宿主原生 SETTING_CHANGED 钩子同步普通设置到 service 运行时选项。
    const applyRuntimeSettingsFromConfig = (changedKeys?: string[]) => {
      const shouldSyncEndpoint = !changedKeys || changedKeys.includes(completionEndpointSettingKey)
      if (shouldSyncEndpoint) {
        const val = ctx.setting.getSetting(completionEndpointSettingKey, 'chat')
        if (val === 'chat' || val === 'legacy') service.setting.completionEndpointMode = val as CompletionEndpointMode
      }
      const shouldSyncExtra = !changedKeys || changedKeys.includes(extraParamsSettingKey)
      if (shouldSyncExtra) {
        const extra = ctx.setting.getSetting(extraParamsSettingKey, '')
        if (typeof extra === 'string') service.setting.extraParamsJson = extra
      }
    }
    applyRuntimeSettingsFromConfig()

    ctx.registerHook('SETTING_CHANGED', (payload: { changedKeys?: string[] } | undefined) => {
      applyRuntimeSettingsFromConfig(payload?.changedKeys)
    })

    const panelOpen = ref(false)

    const applySchema = () => {
      ctx.setting.changeSchema((schema) => {
        ensureSettingGroup(schema, 'openai', 'OpenAI')
        // 绝不把任何以 -token / -secret 结尾的键放进 settings schema（宿主 settings-policy 保护键）。
        schema.properties[settingKeyBaseUrl] = {
          title: i18n.t('base-url-title'),
          description: i18n.t('base-url-desc'),
          type: 'string',
          defaultValue: defaultBaseUrl,
          group: 'openai',
          options: { inputAttributes: { placeholder: defaultBaseUrl } },
          suggestions: [
            { label: defaultBaseUrl, value: defaultBaseUrl },
            { label: 'https://api.deepseek.com/v1', value: 'https://api.deepseek.com/v1' },
            { label: 'http://localhost:11434/v1 (Ollama)', value: 'http://localhost:11434/v1' },
          ],
        }
        schema.properties[settingKeyProxyUrl] = {
          title: i18n.t('proxy-url-title'),
          description: i18n.t('proxy-url-desc'),
          type: 'string',
          defaultValue: '',
          group: 'openai',
          options: { inputAttributes: { placeholder: 'http://127.0.0.1:7890' } },
        }
        schema.properties[completionEndpointSettingKey] = {
          title: i18n.t('completion-mode-title'),
          description: i18n.t('completion-mode-desc'),
          type: 'string',
          enum: ['chat', 'legacy'],
          defaultValue: 'chat',
          group: 'openai',
          options: {
            // JSONEditor 原生 select 与宿主 setting-dropdown 均读取 snake_case 的 enum_titles（写 enumTitles 会被忽略）
            enum_titles: [i18n.t('completion-mode-chat'), i18n.t('completion-mode-legacy')],
          },
        }
        schema.properties[extraParamsSettingKey] = {
          title: i18n.t('extra-params-title'),
          description: i18n.t('extra-params-desc'),
          type: 'string',
          format: 'textarea',
          defaultValue: '',
          group: 'openai',
          options: { inputAttributes: { placeholder: '{}' } },
        }
      })
    }

    const applyActions = () => {
      ctx.action.registerAction({
        name: actionName,
        keys: [ctx.keybinding.CtrlCmd, ctx.keybinding.Alt, 'Period'],
        description: i18n.t('openai-complete'),
        forUser: true,
        handler: async () => {
          const editor = ctx.editor.getEditor()
          await editor.getAction('editor.action.inlineSuggest.trigger')?.run()
          editor.focus()
          return { ok: true }
        },
        when: () => ctx.store.state.showEditor && !ctx.store.state.presentation,
      })

      ctx.action.registerAction({
        name: openPanelActionName,
        description: i18n.t('open-panel'),
        forUser: true,
        forMcp: true,
        mcpDescription: 'Open or show the OpenAI assistant panel in the editor. Args: [visible:boolean?]. Returns { open: boolean }.',
        handler: (visible?: unknown) => {
          panelOpen.value = typeof visible === 'boolean' ? visible : true
          return { open: panelOpen.value }
        },
      })

      // 凭证写入仅限用户在桌面 UI 主动执行（不暴露给 MCP，避免凭证进入 MCP 调用日志）。
      ctx.action.registerAction({
        name: setApiTokenActionName,
        description: i18n.t('set-token'),
        forUser: true,
        handler: async (value?: unknown) => {
          if (typeof value === 'string' && value.trim()) {
            service.setToken(value.trim())
            ctx.ui.useToast().show('info', i18n.t('token-saved'), 2500)
            return { ok: true }
          }
          await service.promptForToken()
          return { ok: true }
        },
      })

      ctx.action.registerAction({
        name: testConnectionActionName,
        description: i18n.t('test-connection'),
        forUser: true,
        forMcp: true,
        mcpDescription: 'Test OpenAI-compatible API connection by listing models (GET /models). Args: none. Returns { ok: boolean, count?: number, error?: string }.',
        handler: async () => {
          const res = await service.testConnectionStructured()
          if (res.ok) {
            ctx.ui.useToast().show('info', i18n.t('test-ok', String(res.count)), 4000)
          } else {
            logger.warn('test connection failed', res.error)
            ctx.ui.useToast().show('warning', i18n.t('test-failed', res.error), 5000)
          }
          return res
        },
      })
    }

    applySchema()
    applyActions()

    ctx.editor.whenEditorReady().then(({ monaco }) => {
      monaco.languages.registerInlineCompletionsProvider('markdown', new CompletionProvider(monaco, ctx, service, i18n.t))
    }).catch(error => logger.warn('failed to register inline completions provider', error))

    ctx.statusBar.tapMenus((menus) => {
      if (!ctx.store.state.showEditor || ctx.store.state.presentation) return
      menus['status-bar-tool']?.list?.push({
        id: extensionId,
        type: 'normal',
        title: i18n.t('enable-toggle'),
        tips: i18n.t('status-tips'),
        order: 300,
        checked: service.setting.enable,
        onClick: () => {
          service.setting.enable = !service.setting.enable
          ctx.statusBar.refreshMenu()
        },
      })
    })

    const Root = defineComponent({
      name: 'OpenAIPanelRoot',
      setup () {
        return () => service.setting.enable
          ? h(AIPanel, {
              service,
              open: panelOpen.value,
              'onUpdate:open': (v: boolean) => { panelOpen.value = v },
            })
          : null
      },
    })

    const container = document.createElement('div')
    container.className = 'openai-panel-container'
    const host = document.querySelector('.editor-container') || document.body
    host.appendChild(container)
    const app = ctx.lib.vue.createApp(Root)
    app.mount(container)

    watch(() => service.setting.enable, () => {
      ctx.statusBar.refreshMenu()
      service.flushSettings()
    })

    ctx.registerHook('I18N_CHANGE_LANGUAGE', () => {
      applySchema()
      applyActions()
      ctx.statusBar.refreshMenu()
    })

    // 对外暴露窄 API（供自动化/其他扩展集成与真机验证使用）
    return {
      run: (input?: string, mode?: OpenAIMode) => service.runPanel(input, mode),
      cancel: () => service.cancel(),
      listModels: () => service.listModels(),
      testConnection: () => service.testConnectionStructured(),
      openPanel: (visible = true) => { panelOpen.value = visible },
      setBaseUrlForSession: (url: string) => ctx.setting.setSetting(settingKeyBaseUrl, url || defaultBaseUrl),
      defaultModel,
    }
  },
})
