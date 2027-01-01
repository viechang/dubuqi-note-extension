import { App, createApp } from 'vue'
import { Ctx, ctx, registerPlugin } from '@yank-note/runtime-api'
import Monaco from '@yank-note/runtime-api/types/types/third-party/monaco-editor'
import { actionName, defaultBaseUrl, getBaseUrl, i18n, loading, promptForToken, requestApi, setApiTokenActionName, setToken, setting, settingKeyBaseUrl, testConnectionActionName } from './openai'
import AIPanel from './AIPanel.vue'

const { getLogger } = ctx.utils

const extensionId = __EXTENSION_ID__

class CompletionProvider implements Monaco.languages.InlineCompletionsProvider {
  private readonly monaco: typeof Monaco
  private readonly ctx: Ctx
  private logger = getLogger(extensionId)

  constructor (monaco: typeof Monaco, ctx: Ctx) {
    this.monaco = monaco
    this.ctx = ctx
  }

  freeInlineCompletions (): void {
    loading.value = false
  }

  handleItemDidShow (): void {
    loading.value = false
  }

  public async provideInlineCompletions (
    _model: Monaco.editor.IModel,
    position: Monaco.Position,
    context: Monaco.languages.InlineCompletionContext,
    token: Monaco.CancellationToken
  ): Promise<Monaco.languages.InlineCompletions> {
    if (!setting.enable) {
      return { items: [] }
    }

    if (context.triggerKind !== this.monaco.languages.InlineCompletionTriggerKind.Explicit) {
      return { items: [] }
    }

    return {
      items: await this.provideSuggestions(position, token)
    }
  }

  private async provideSuggestions (position: Monaco.Position, token: Monaco.CancellationToken): Promise<Monaco.languages.InlineCompletion[]> {
    if (token.isCancellationRequested) {
      return []
    }

    token.onCancellationRequested(() => {
      loading.value = false
      this.ctx.ui.useToast().show('warning', 'Canceled', 2000)
    })

    const range = new this.monaco.Range(
      position.lineNumber,
      position.column,
      position.lineNumber,
      position.column,
    )

    let stop = setting.stopSequences

    try {
      stop = JSON.parse(stop)
    } catch {
      // ignore
    }

    let url: string
    let body: any

    if (setting.type === 'chat') {
      const content = setting.input
      const system = setting.chatSystem.trim()
      if (!content) {
        return []
      }

      const messages = [{ role: 'user', content }]
      if (system.trim()) {
        messages.unshift({ role: 'system', content: system })
      }

      url = `${getBaseUrl()}/chat/completions`

      body = {
        model: setting.chatModel,
        messages,
        temperature: setting.temperature,
        n: 1,
        top_p: setting.topP,
        frequency_penalty: setting.frequencyPenalty,
        presence_penalty: setting.presencePenalty,
        max_tokens: setting.maxTokens,
        stop: stop || undefined,
      }

      setting.chatSystemHistory.unshift(setting.chatSystem.trim())
      setting.chatSystemHistory = [...new Set(setting.chatSystemHistory.slice(0, 20))]
    } else {
      url = setting.type === 'completion'
        ? `${getBaseUrl()}/completions`
        : `${getBaseUrl()}/edits`

      body = setting.type === 'completion'
        ? {
            model: setting.model,
            temperature: setting.temperature,
            n: 1,
            top_p: setting.topP,
            frequency_penalty: setting.frequencyPenalty,
            presence_penalty: setting.presencePenalty,
            prompt: setting.prefix,
            max_tokens: setting.maxTokens,
            suffix: setting.suffix || undefined,
            stop: stop || undefined,
          }
        : {
            model: setting.editModel,
            input: setting.input,
            instruction: setting.instruction,
            n: 1,
            temperature: setting.temperature,
            top_p: setting.topP,
          }

      if (setting.type === 'edit') {
        setting.instructionHistory.unshift(setting.instruction.trim())
        setting.instructionHistory = [...new Set(setting.instructionHistory.slice(0, 20))]
      }
    }

    this.logger.debug('provideSuggestions', 'request', setting.model, body)

    try {
      const res = await requestApi(url, body)

      this.logger.debug('provideSuggestions', 'result', res)

      if (!res.choices) {
        this.ctx.ui.useToast().show('warning', JSON.stringify(res), 5000)
        return []
      }

      return (res.choices).map((x: any) => {
        const text = x.message ? x.message.content : x.text

        return {
          text: text,
          insertText: { snippet: text },
          range,
        }
      })
    } catch (error: any) {
      this.ctx.ui.useToast().show('warning', error.message || `${error}`, 5000)
      this.logger.error('provideSuggestions', 'error', error)
      throw error
    }
  }
}

registerPlugin({
  name: extensionId,
  register (ctx) {
    ctx.editor.whenEditorReady().then(({ monaco }) => {
      monaco.languages.registerInlineCompletionsProvider(
        'markdown',
        new CompletionProvider(monaco, ctx)
      )
    })

    ctx.setting.changeSchema((schema) => {
      if (!schema.groups.some((x: any) => x.value === 'plugin')) {
        schema.groups.push({ value: 'plugin', label: 'Plugin' } as any)
      }

      // 注意：不放以 -token 结尾的 schema 键（宿主 settings-policy 禁止通用设置接口写入）。
      // Token 通过 set-api-token 动作或 AI 面板 Token 输入框存到本地 storage；此处仅保留 base-url 普通设置。
      schema.properties[settingKeyBaseUrl] = {
        title: 'OpenAI Base URL',
        description: '兼容 OpenAI API 的服务根地址（默认 https://api.openai.com/v1）',
        type: 'string',
        defaultValue: defaultBaseUrl,
        group: 'plugin' as any,
        options: {
          inputAttributes: { placeholder: defaultBaseUrl }
        },
      }
    })

    ctx.action.registerAction({
      name: actionName,
      keys: [ctx.keybinding.CtrlCmd, ctx.keybinding.Alt, 'Period'],
      description: i18n.t('openai-complete'),
      forUser: true,
      handler: () => {
        ctx.editor.getEditor().getAction('editor.action.inlineSuggest.trigger')?.run()
        ctx.editor.getEditor().focus()
      },
      when: () => ctx.store.state.showEditor && !ctx.store.state.presentation,
    })

    ctx.action.registerAction({
      name: setApiTokenActionName,
      description: 'OpenAI: Set API Token',
      forUser: true,
      handler: async (value?: string) => {
        if (typeof value === 'string' && value.trim()) {
          setToken(value.trim())
          ctx.ui.useToast().show('info', 'OpenAI API token saved locally', 2500)
          return true
        }
        await promptForToken()
        return true
      },
    })

    ctx.action.registerAction({
      name: testConnectionActionName,
      description: 'OpenAI: Test connection',
      forUser: true,
      handler: async () => {
        try {
          const res = await requestApi(`${getBaseUrl()}/models`)
          const count = Array.isArray(res?.data) ? res.data.length : 0
          ctx.ui.useToast().show('info', `OpenAI connection OK (${count} models)`, 4000)
          return { ok: true, count }
        } catch (error: any) {
          ctx.ui.useToast().show('warning', 'OpenAI connection failed: ' + (error?.message || String(error)), 5000)
          throw error
        }
      },
    })

    ctx.statusBar.tapMenus((menus) => {
      if (!ctx.store.state.showEditor || ctx.store.state.presentation) {
        return
      }

      menus['status-bar-tool']?.list?.push(
        {
          id: actionName,
          type: 'normal',
          title: i18n.t('openai-complete'),
          checked: setting.enable,
          onClick: () => {
            setting.enable = !setting.enable
          },
        },
      )
    })

    const div = document.createElement('div')
    div.className = 'openai-panel-container'
    div.style.position = 'absolute'
    div.style.right = '3%'
    div.style.bottom = '20px'
    div.style.zIndex = '2048'
    div.style.maxWidth = '85%'
    document.querySelector('.editor-container')?.appendChild(div)

    let panel: App | null = null

    ctx.lib.vue.watch(() => setting.enable, (val) => {
      ctx.statusBar.refreshMenu()

      if (val) {
        div.style.display = 'block'
        panel = createApp(AIPanel)
        panel.mount(div)
      } else {
        div.style.display = 'none'
        panel?.unmount()
        panel = null
      }
    }, { immediate: true })
  }
})
