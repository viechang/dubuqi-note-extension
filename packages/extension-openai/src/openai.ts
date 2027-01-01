import { ctx } from '@yank-note/runtime-api'
import { reactive, ref, watch } from 'vue'

export const tokenStorageKey = __EXTENSION_ID__ + '.api-token'
export const settingKeyBaseUrl = 'plugin.editor-openai.base-url'
export const actionName = __EXTENSION_ID__ + '.trigger'
export const testConnectionActionName = __EXTENSION_ID__ + '.test-connection'
export const setApiTokenActionName = __EXTENSION_ID__ + '.set-api-token'
export const defaultBaseUrl = 'https://api.openai.com/v1'

export const models = [
  'gpt-3.5-turbo-instruct',
  'gpt-4o-mini',
  'gpt-4o',
]

export const editModels = [
  'gpt-3.5-turbo-instruct',
  'gpt-4o-mini',
]

export const chatModels = [
  'gpt-4o-mini',
  'gpt-4o',
  'gpt-4.1-mini',
]

export const i18n = ctx.i18n.createI18n({
  en: {
    'openai-complete': 'OpenAI Complete',
    'api-token': 'OpenAI Api Token',
    'api-token-desc': 'You can get your api token from <a target="_blank" href="https://platform.openai.com">openai.com</a>',
  },
  'zh-CN': {
    'openai-complete': 'OpenAI 自动补全',
    'api-token': 'OpenAI Api Token',
    'api-token-desc': '你可以从 <a target="_blank" href="https://platform.openai.com">openai.com</a> 获取',
  }
})

const defaultSetting = {
  baseUrl: defaultBaseUrl,
  type: 'chat' as 'completion' | 'edit' | 'chat',
  chatSystem: '',
  chatModel: chatModels[0],
  input: '',
  instruction: '',
  instructionHistory: [] as string[],
  chatSystemHistory: [] as string[],
  editModel: editModels[0],
  enable: true,
  prefix: '',
  suffix: '',
  model: models[0],
  prefixLength: 128,
  suffixLength: 128,
  maxTokens: 1024,
  topP: 1,
  temperature: 0.3,
  presencePenalty: 0,
  frequencyPenalty: 0,
  stopSequences: '',
}

const storageSettingKey = __EXTENSION_ID__ + '.setting'
export const setting = reactive({
  ...defaultSetting,
  ...ctx.utils.storage.get(storageSettingKey, defaultSetting)
})

if (!models.includes(setting.model)) {
  setting.model = models[0]
}

if (!editModels.includes(setting.editModel)) {
  setting.editModel = editModels[0]
}

if (!chatModels.includes(setting.chatModel)) {
  setting.chatModel = chatModels[0]
}

const saveSetting = ctx.lib.lodash.debounce(() => {
  ctx.utils.storage.set(storageSettingKey, ctx.lib.lodash.omit(setting, ['suffix', 'prefix']))
}, 1000, { leading: true })

watch(setting, saveSetting)

export const loading = ref(false)

export function getBaseUrl (): string {
  const raw = ctx.setting.getSetting(settingKeyBaseUrl, defaultBaseUrl) || defaultBaseUrl
  const cleaned = String(raw).trim().replace(/\/+$/, '')
  return cleaned || defaultBaseUrl
}

/**
 * 通过宿主受控代理 proxyFetch 请求 OpenAI 兼容接口：
 * - 业务 Authorization 经 x-proxy-headers 白名单封装传给目标服务器，不会与宿主内部 JWT 混淆或泄漏；
 * - 浏览器端只请求同源 /api/proxy-fetch/...，满足主窗口 connect-src 'self'；
 * - proxyFetch 在代理层错误时抛出异常，普通上游非 2xx 返回 HTTP Response（此处统一检查 res.ok）。
 */
/**
 * Token 存本机 localStorage（ctx.utils.storage），不走通用设置合并接口：
 * 宿主 settings-policy 将任何以 `-token` / `-secret` 结尾的 settings 键列为受保护键（POST 403 且表单过滤），
 * 因此 API 凭证改用插件本地存储持久化，避免受保护键拦截并防止经设置接口越权改写。
 */
export function getToken (): string {
  return String(ctx.utils.storage.get(tokenStorageKey, '') || '')
}

export function setToken (value: string): void {
  ctx.utils.storage.set(tokenStorageKey, String(value || '').trim())
}

export async function promptForToken (): Promise<string> {
  const input = await ctx.ui.useModal().input({
    title: 'OpenAI API Token',
    value: getToken(),
    placeholder: 'sk-...',
  })
  if (typeof input === 'string' && input.trim()) {
    setToken(input.trim())
  }
  return getToken()
}

export async function requestApi (url: string, body?: Record<string, unknown>) {
  if (loading.value) {
    throw new Error('Loading')
  }

  const token = getToken()

  if (token.length < 40) {
    setTimeout(() => {
      void promptForToken()
    }, 0)
    throw new Error('No API token (please set via "OpenAI: Set API Token" or AI panel Token input)')
  }

  const headers: Record<string, string> = { Authorization: `Bearer ${token}` }

  let payload: string | undefined
  if (body !== undefined && body !== null) {
    payload = JSON.stringify(body)
    headers['Content-Type'] = 'application/json'
  }

  try {
    loading.value = true
    const res = await ctx.api.proxyFetch(url, {
      headers,
      body: payload,
      method: payload ? 'POST' : 'GET',
      timeout: 60_000,
    })

    if (!res.ok) {
      const text = await res.text().catch(() => '')
      throw new Error(`OpenAI request failed (${res.status}): ${text.slice(0, 300)}`)
    }

    return await res.json()
  } finally {
    loading.value = false
  }
}
