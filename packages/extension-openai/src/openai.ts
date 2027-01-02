import type { Ref } from 'vue'
import type { HostCtx, ScopedI18n } from './host'
import { errorMessage } from './host'
import type { OpenAIMessages } from './i18n'
import {
  buildRequestBody,
  consumeChatStreamResponse,
  defaultBaseUrl,
  defaultModel,
  extractChatText,
  getModelsUrl,
  normalizeBaseUrl,
  parseModelListResponse,
  settingKeyBaseUrl,
  settingKeyProxyUrl,
  type CompletionEndpointMode,
  type OpenAIMode,
  type RequestParamsInput,
} from './openai-core'

export type TranslateFn = ScopedI18n<Record<keyof OpenAIMessages, string>>['t']

export interface OpenAISettingsState {
  type: OpenAIMode
  chatSystem: string
  chatModel: string
  input: string
  instruction: string
  instructionHistory: string[]
  chatSystemHistory: string[]
  editModel: string
  enable: boolean
  prefix: string
  suffix: string
  model: string
  prefixLength: number
  suffixLength: number
  maxTokens: number
  topP: number
  temperature: number
  presencePenalty: number
  frequencyPenalty: number
  stopSequences: string
  completionEndpointMode: CompletionEndpointMode
  extraParamsJson: string
}

export const defaultSetting: OpenAISettingsState = {
  type: 'chat',
  chatSystem: '',
  chatModel: defaultModel,
  input: '',
  instruction: '',
  instructionHistory: [],
  chatSystemHistory: [],
  editModel: defaultModel,
  enable: true,
  prefix: '',
  suffix: '',
  model: defaultModel,
  prefixLength: 256,
  suffixLength: 256,
  maxTokens: 1024,
  topP: 1,
  temperature: 0.3,
  presencePenalty: 0,
  frequencyPenalty: 0,
  stopSequences: '',
  completionEndpointMode: 'chat',
  extraParamsJson: '',
}

function clampNum (v: unknown, min: number, max: number, fallback: number): number {
  const n = typeof v === 'number' ? v : Number(v)
  if (!Number.isFinite(n)) return fallback
  return Math.min(max, Math.max(min, n))
}

function strList (v: unknown): string[] {
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, 20) : []
}

/** 仅恢复类型合法的持久化字段，绝不覆盖用户自定义模型名。 */
export function readPersistedSettings (raw: unknown): Partial<OpenAISettingsState> {
  if (!raw || typeof raw !== 'object') return {}
  const r = raw as Record<string, unknown>
  const patch: Partial<OpenAISettingsState> = {}
  if (r.type === 'chat' || r.type === 'edit' || r.type === 'completion') patch.type = r.type
  if (typeof r.chatSystem === 'string') patch.chatSystem = r.chatSystem
  if (typeof r.chatModel === 'string' && r.chatModel.trim()) patch.chatModel = r.chatModel
  if (typeof r.editModel === 'string' && r.editModel.trim()) patch.editModel = r.editModel
  if (typeof r.model === 'string' && r.model.trim()) patch.model = r.model
  if (typeof r.instruction === 'string') patch.instruction = r.instruction
  if (typeof r.enable === 'boolean') patch.enable = r.enable
  if (r.completionEndpointMode === 'chat' || r.completionEndpointMode === 'legacy') patch.completionEndpointMode = r.completionEndpointMode
  if (typeof r.extraParamsJson === 'string') patch.extraParamsJson = r.extraParamsJson
  if (typeof r.stopSequences === 'string') patch.stopSequences = r.stopSequences
  patch.instructionHistory = strList(r.instructionHistory)
  patch.chatSystemHistory = strList(r.chatSystemHistory)
  patch.prefixLength = clampNum(r.prefixLength, 1, 8000, defaultSetting.prefixLength)
  patch.suffixLength = clampNum(r.suffixLength, 0, 8000, defaultSetting.suffixLength)
  patch.maxTokens = clampNum(r.maxTokens, -1, 128000, defaultSetting.maxTokens)
  patch.temperature = clampNum(r.temperature, 0, 2, defaultSetting.temperature)
  patch.topP = clampNum(r.topP, 0, 1, defaultSetting.topP)
  patch.presencePenalty = clampNum(r.presencePenalty, -2, 2, 0)
  patch.frequencyPenalty = clampNum(r.frequencyPenalty, -2, 2, 0)
  return patch
}

export class HttpStatusError extends Error {
  constructor (public readonly status: number, public readonly detail: string) {
    super(`HTTP ${status}: ${detail}`)
    this.name = 'HttpStatusError'
  }
}

export class OpenAIService {
  readonly tokenStorageKey: string
  readonly storageSettingKey: string
  readonly setting: OpenAISettingsState
  readonly loading: Ref<boolean>
  readonly resultText: Ref<string>
  readonly fetchingModels: Ref<boolean>
  readonly availableModels: Ref<string[]>

  private panelAbort: AbortController | null = null
  private panelSeq = 0
  private saveTimer: ReturnType<typeof setTimeout> | null = null

  constructor (
    private readonly ctx: HostCtx,
    private readonly extensionId: string,
    private readonly t: TranslateFn,
  ) {
    this.tokenStorageKey = extensionId + '.api-token'
    this.storageSettingKey = extensionId + '.setting'
    const { reactive, ref } = ctx.lib.vue

    const persisted = ctx.utils.storage.get<unknown>(this.storageSettingKey, defaultSetting)
    this.setting = reactive<OpenAISettingsState>({
      ...defaultSetting,
      ...readPersistedSettings(persisted),
    })

    this.loading = ref(false)
    this.resultText = ref('')
    this.fetchingModels = ref(false)
    this.availableModels = ref<string[]>([])

    ctx.lib.vue.watch(this.setting, () => {
      if (this.saveTimer !== null) clearTimeout(this.saveTimer)
      this.saveTimer = setTimeout(() => {
        this.saveTimer = null
        this.persistSettings()
      }, 600)
    }, { deep: true })
  }

  persistSettings (): void {
    const payload = {
      ...this.setting,
      prefix: '',
      suffix: '',
    }
    const ok = this.ctx.utils.storage.set(this.storageSettingKey, payload)
    if (!ok) this.ctx.utils.getLogger(this.extensionId).warn('failed to persist openai settings to localStorage')
  }

  flushSettings (): void {
    if (this.saveTimer !== null) {
      clearTimeout(this.saveTimer)
      this.saveTimer = null
      this.persistSettings()
    }
  }

  getToken (): string {
    return String(this.ctx.utils.storage.get(this.tokenStorageKey, '') || '')
  }

  setToken (value: string): void {
    const ok = this.ctx.utils.storage.set(this.tokenStorageKey, String(value || '').trim())
    if (!ok) this.ctx.utils.getLogger(this.extensionId).warn('failed to write API token to local storage')
  }

  async promptForToken (): Promise<string> {
    const input = await this.ctx.ui.useModal().input({
      title: this.t('token-prompt-title'),
      value: this.getToken(),
      placeholder: this.t('token-placeholder'),
    })
    if (typeof input === 'string') {
      this.setToken(input)
      this.ctx.ui.useToast().show('info', this.t('token-saved'), 2500)
    }
    return this.getToken()
  }

  private authHeaders (): Record<string, string> {
    const token = this.getToken()
    // 允许空 token（本地免鉴权服务如 Ollama / LM Studio）；非空任意长度均允许（去掉旧版 <40 长度误杀）。
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  getBaseUrl (): string {
    return normalizeBaseUrl(this.ctx.setting.getSetting(settingKeyBaseUrl, defaultBaseUrl))
  }

  private getProxy (): string | undefined {
    const proxy = this.ctx.setting.getSetting(settingKeyProxyUrl, '')
    const trimmed = typeof proxy === 'string' ? proxy.trim() : ''
    return trimmed || undefined
  }

  private currentModelFor (mode: OpenAIMode): string {
    if (mode === 'chat') return this.setting.chatModel
    if (mode === 'edit') return this.setting.editModel
    return this.setting.model
  }

  private rememberInputs (mode: OpenAIMode): void {
    if (mode === 'chat' && this.setting.chatSystem.trim()) {
      const trimmed = this.setting.chatSystem.trim()
      this.setting.chatSystemHistory = [trimmed, ...this.setting.chatSystemHistory.filter(x => x !== trimmed)].slice(0, 20)
    }
    if (mode === 'edit' && this.setting.instruction.trim()) {
      const trimmed = this.setting.instruction.trim()
      this.setting.instructionHistory = [trimmed, ...this.setting.instructionHistory.filter(x => x !== trimmed)].slice(0, 20)
    }
  }

  buildParamsFromContext (textInput?: string, modeOverride?: OpenAIMode): RequestParamsInput {
    const mode = modeOverride || this.setting.type
    return {
      type: mode,
      model: this.currentModelFor(mode),
      chatSystem: this.setting.chatSystem,
      input: textInput !== undefined ? textInput : this.setting.input,
      instruction: this.setting.instruction,
      prefix: this.setting.prefix,
      suffix: this.setting.suffix,
      temperature: this.setting.temperature,
      topP: this.setting.topP,
      maxTokens: this.setting.maxTokens,
      presencePenalty: this.setting.presencePenalty,
      frequencyPenalty: this.setting.frequencyPenalty,
      stopSequences: this.setting.stopSequences,
      completionEndpointMode: this.setting.completionEndpointMode,
      extraParamsJson: this.setting.extraParamsJson,
    }
  }

  /**
   * 单次完整请求（不占用面板 loading/resultText 状态，供内联补全、测试与自动化脚本调用）。
   * - stream=false 时使用非流式 `jsonBody` 请求；
   * - stream=true 时使用宿主 `proxyFetch` 的 `sse: true` + `idleTimeout` 流式档（按数据活跃续期而非 5 分钟硬截断）。
   */
  async requestOnce (
    params: RequestParamsInput,
    opts: { stream?: boolean, signal?: AbortSignal, onText?: (fullText: string, delta: string) => void } = {},
  ): Promise<{ text: string, completed: boolean }> {
    const built = buildRequestBody(params)
    if (!built.ok) {
      throw new Error(this.t(built.reason === 'empty-input' ? 'empty-input' : built.reason === 'stop' ? 'invalid-stop' : 'invalid-extra-params'))
    }

    const baseUrl = this.getBaseUrl()
    const url = `${baseUrl}${built.value.urlSuffix}`
    const headers = { ...this.authHeaders() }

    if (!opts.stream) {
      const res = await this.ctx.api.proxyFetch(url, {
        method: 'POST',
        headers,
        jsonBody: true,
        body: { ...built.value.body, stream: false },
        timeout: 120_000,
        signal: opts.signal,
        proxy: this.getProxy(),
      })
      if (!res.ok) {
        const detail = (await res.text().catch(() => '')).slice(0, 500)
        throw new HttpStatusError(res.status, detail)
      }
      const json: unknown = await res.json()
      const text = extractChatText(json)
      opts.onText?.(text, text)
      return { text, completed: true }
    }

    const res = await this.ctx.api.proxyFetch(url, {
      method: 'POST',
      headers,
      jsonBody: true,
      body: { ...built.value.body, stream: true },
      sse: true,
      idleTimeout: 120_000,
      timeout: 60_000,
      signal: opts.signal,
      proxy: this.getProxy(),
    })
    if (!res.ok) {
      const detail = (await res.text().catch(() => '')).slice(0, 500)
      throw new HttpStatusError(res.status, detail)
    }

    return consumeChatStreamResponse(res, opts.signal, {
      onDelta: (delta, fullText) => opts.onText?.(fullText, delta),
    })
  }

  /** 面板主请求：支持取消上一次进行中请求、实时流式更新结果文本。 */
  async runPanel (textInput?: string, modeOverride?: OpenAIMode): Promise<string> {
    this.cancel()
    const current = ++this.panelSeq
    const controller = new AbortController()
    this.panelAbort = controller
    this.loading.value = true
    this.resultText.value = ''

    this.rememberInputs(modeOverride || this.setting.type)
    this.flushSettings()

    const params = this.buildParamsFromContext(textInput, modeOverride)
    const stream = params.type !== 'completion' || params.completionEndpointMode === 'chat'

    try {
      const out = await this.requestOnce(params, {
        stream,
        signal: controller.signal,
        onText: (full) => {
          if (current === this.panelSeq) this.resultText.value = full
        },
      })
      if (current !== this.panelSeq) return out.text
      this.resultText.value = out.text
      return out.text
    } catch (error) {
      if (current !== this.panelSeq || controller.signal.aborted || (error instanceof Error && error.name === 'AbortError')) {
        return this.resultText.value
      }
      const logger = this.ctx.utils.getLogger(this.extensionId)
      logger.warn('panel request failed', error)
      if (error instanceof HttpStatusError && (error.status === 401 || error.status === 403)) {
        this.ctx.ui.useToast().show('warning', this.t('conn-need-token', String(error.status)), 6000)
        void this.promptForToken().catch(e => logger.warn('prompt token failed', e))
      } else {
        this.ctx.ui.useToast().show('warning', this.t('error-title', errorMessage(error)), 6000)
      }
      throw error
    } finally {
      if (current === this.panelSeq) {
        this.loading.value = false
        this.panelAbort = null
      }
    }
  }

  cancel (): void {
    this.panelSeq++
    if (this.panelAbort) {
      this.panelAbort.abort()
      this.panelAbort = null
    }
    this.loading.value = false
  }

  async listModels (): Promise<string[]> {
    if (this.fetchingModels.value) return this.availableModels.value
    this.fetchingModels.value = true
    try {
      const url = getModelsUrl(this.getBaseUrl())
      const res = await this.ctx.api.proxyFetch(url, {
        method: 'GET',
        headers: this.authHeaders(),
        timeout: 20_000,
        proxy: this.getProxy(),
      })
      if (!res.ok) {
        const detail = (await res.text().catch(() => '')).slice(0, 300)
        throw new HttpStatusError(res.status, detail)
      }
      const json: unknown = await res.json()
      const models = parseModelListResponse(json)
      this.availableModels.value = models
      return models
    } finally {
      this.fetchingModels.value = false
    }
  }

  /** 返回 JSON 可序列化结果（供命令动作与宿主 MCP 调用）。 */
  async testConnectionStructured (): Promise<{ ok: true, count: number } | { ok: false, error: string }> {
    try {
      const models = await this.listModels()
      return { ok: true, count: models.length }
    } catch (error) {
      return { ok: false, error: errorMessage(error) }
    }
  }
}
