export type OpenAIMode = 'chat' | 'edit' | 'completion'
export type CompletionEndpointMode = 'chat' | 'legacy'

export const settingKeyBaseUrl = 'plugin.editor-openai.base-url'
export const settingKeyProxyUrl = 'plugin.editor-openai.proxy-url'
export const defaultBaseUrl = 'https://api.openai.com/v1'

/** 预设建议模型（仅作 datalist 候选，绝不覆盖用户自定义模型名）。 */
export const presetModels = [
  'gpt-4o-mini',
  'gpt-4o',
  'gpt-4.1-mini',
  'gpt-4.1',
  'o4-mini',
]

export const defaultModel = 'gpt-4o-mini'

/**
 * 规范化 OpenAI 兼容服务根地址：
 * - 去除首尾空白与末尾多余 `/`；
 * - 容错处理用户误粘贴完整 endpoint URL（如 `https://api.openai.com/v1/chat/completions` → `https://api.openai.com/v1`）；
 * - 非 http(s) 或非法 URL 抛错（交给上层本地化提示）。
 */
export function normalizeBaseUrl (raw: unknown): string {
  let text = typeof raw === 'string' ? raw.trim() : ''
  if (!text) return defaultBaseUrl
  text = text.replace(/\/+$/, '').replace(/\/(chat\/completions|completions)$/i, '').replace(/\/+$/, '')

  const parsed = new URL(text)
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error(`Unsupported base URL protocol: ${parsed.protocol}`)
  }
  return text
}

export function getModelsUrl (baseUrl: string): string {
  return `${normalizeBaseUrl(baseUrl)}/models`
}

export function parseStopSequences (raw: unknown): { ok: true, value?: string | string[] } | { ok: false } {
  if (typeof raw !== 'string' || !raw.trim()) return { ok: true, value: undefined }
  const trimmed = raw.trim()
  if (trimmed.startsWith('[')) {
    try {
      const parsed: unknown = JSON.parse(trimmed)
      if (Array.isArray(parsed) && parsed.every(x => typeof x === 'string')) {
        return { ok: true, value: parsed.length ? parsed as string[] : undefined }
      }
      return { ok: false }
    } catch {
      return { ok: false }
    }
  }
  return { ok: true, value: trimmed }
}

export function clampNumber (value: unknown, min: number, max: number, fallback: number): number {
  const n = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(n)) return fallback
  return Math.min(max, Math.max(min, n))
}

export function parseExtraParams (jsonText: unknown): { ok: true, value: Record<string, unknown> } | { ok: false } {
  if (jsonText === undefined || jsonText === null || String(jsonText).trim() === '') return { ok: true, value: {} }
  try {
    const parsed: unknown = JSON.parse(String(jsonText))
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return { ok: true, value: parsed as Record<string, unknown> }
    }
    return { ok: false }
  } catch {
    return { ok: false }
  }
}

export interface RequestParamsInput {
  type: OpenAIMode
  model: string
  chatSystem: string
  input: string
  instruction: string
  prefix: string
  suffix: string
  temperature: number
  topP: number
  maxTokens: number
  presencePenalty: number
  frequencyPenalty: number
  stopSequences: string
  completionEndpointMode: CompletionEndpointMode
  extraParamsJson: string
}

export interface BuiltRequestBody {
  urlSuffix: '/chat/completions' | '/completions'
  body: Record<string, unknown>
  kind: 'chat' | 'edit' | 'completion'
}

export function buildEditSystemPrompt (): string {
  return 'You are a precise writing and editing assistant. Apply the user instruction to the provided text. ' +
    'Return ONLY the resulting text, with no markdown code fences, quotes, or explanations.'
}

export function buildCompletionSystemPrompt (): string {
  return 'Complete the text at the cursor position marked by <CURSOR>. ' +
    'Return ONLY the text that should be inserted at the cursor, with no explanation or repetition of surrounding text.'
}

/**
 * 构造三类模式的请求路径与 body：
 * - chat：现代 `/chat/completions`；
 * - edit：走 `/chat/completions`（OpenAI 官方 `/v1/edits` 早已下线，旧接口直接 404）；
 * - completion：默认走 `/chat/completions` FIM 提示（兼容 chat-only 模型），用户可选 legacy `/completions`（供 vLLM/Ollama 补全模型）。
 */
export function buildRequestBody (input: RequestParamsInput): { ok: true, value: BuiltRequestBody } | { ok: false, reason: 'empty-input' | 'stop' | 'extra-params' } {
  const model = (input.model || '').trim() || defaultModel
  const stop = parseStopSequences(input.stopSequences)
  if (!stop.ok) return { ok: false, reason: 'stop' }

  const extra = parseExtraParams(input.extraParamsJson)
  if (!extra.ok) return { ok: false, reason: 'extra-params' }

  const common: Record<string, unknown> = {
    model,
    temperature: clampNumber(input.temperature, 0, 2, 0.3),
    top_p: clampNumber(input.topP, 0, 1, 1),
  }
  if (input.maxTokens !== -1 && Number.isFinite(input.maxTokens) && input.maxTokens > 0) {
    common.max_tokens = Math.round(input.maxTokens)
  }
  const presence = clampNumber(input.presencePenalty, -2, 2, 0)
  const frequency = clampNumber(input.frequencyPenalty, -2, 2, 0)
  if (presence !== 0) common.presence_penalty = presence
  if (frequency !== 0) common.frequency_penalty = frequency
  if (stop.value !== undefined) common.stop = stop.value

  if (input.type === 'chat') {
    const content = input.input.trim()
    if (!content) return { ok: false, reason: 'empty-input' }
    const messages: Array<{ role: string, content: string }> = []
    if (input.chatSystem.trim()) messages.push({ role: 'system', content: input.chatSystem.trim() })
    messages.push({ role: 'user', content })
    return {
      ok: true,
      value: {
        urlSuffix: '/chat/completions',
        kind: 'chat',
        body: { ...common, ...extra.value, messages },
      },
    }
  }

  if (input.type === 'edit') {
    const text = input.input || input.prefix
    if (!text.trim() || !input.instruction.trim()) return { ok: false, reason: 'empty-input' }
    const messages = [
      { role: 'system', content: buildEditSystemPrompt() },
      { role: 'user', content: `Instruction: ${input.instruction.trim()}\n\nText:\n${text}` },
    ]
    return {
      ok: true,
      value: {
        urlSuffix: '/chat/completions',
        kind: 'edit',
        body: { ...common, ...extra.value, messages },
      },
    }
  }

  // completion
  if (input.completionEndpointMode === 'legacy') {
    if (!input.prefix && !input.suffix) return { ok: false, reason: 'empty-input' }
    const body: Record<string, unknown> = {
      ...common,
      ...extra.value,
      prompt: input.prefix,
      n: 1,
    }
    if (input.suffix) body.suffix = input.suffix
    return { ok: true, value: { urlSuffix: '/completions', kind: 'completion', body } }
  }

  if (!input.prefix && !input.suffix) return { ok: false, reason: 'empty-input' }
  const promptWithCursor = `${input.prefix}<CURSOR>${input.suffix}`
  return {
    ok: true,
    value: {
      urlSuffix: '/chat/completions',
      kind: 'completion',
      body: {
        ...common,
        ...extra.value,
        messages: [
          { role: 'system', content: buildCompletionSystemPrompt() },
          { role: 'user', content: promptWithCursor },
        ],
      },
    },
  }
}

export function extractChatText (json: unknown): string {
  if (!json || typeof json !== 'object') return ''
  const choices = (json as { choices?: unknown }).choices
  if (!Array.isArray(choices)) return ''
  const parts: string[] = []
  for (const c of choices) {
    if (!c || typeof c !== 'object') continue
    const item = c as { message?: { content?: unknown }, text?: unknown }
    if (item.message && typeof item.message.content === 'string') parts.push(item.message.content)
    else if (typeof item.text === 'string') parts.push(item.text)
  }
  return parts.join('')
}

export function parseModelListResponse (json: unknown): string[] {
  if (!json || typeof json !== 'object') return []
  const data = (json as { data?: unknown }).data
  if (!Array.isArray(data)) return []
  const out: string[] = []
  for (const item of data) {
    if (item && typeof item === 'object' && typeof (item as { id?: unknown }).id === 'string') {
      out.push((item as { id: string }).id)
    }
  }
  return out.sort()
}

/**
 * 增量 SSE 解析器（纯逻辑，可处理多字节 UTF-8 跨块、CRLF、跨块半行、多行 data: 字段与注释心跳行）。
 */
export class SseLineDecoder {
  private buffer = ''

  push (text: string): string[] {
    this.buffer += text
    const lines: string[] = []
    let idx = 0
    for (let i = 0; i < this.buffer.length; i++) {
      if (this.buffer[i] === '\n') {
        let line = this.buffer.slice(idx, i)
        if (line.endsWith('\r')) line = line.slice(0, -1)
        lines.push(line)
        idx = i + 1
      }
    }
    this.buffer = this.buffer.slice(idx)
    return lines
  }

  flush (): string[] {
    if (!this.buffer) return []
    let last = this.buffer
    this.buffer = ''
    if (last.endsWith('\r')) last = last.slice(0, -1)
    return [last]
  }
}

export interface StreamCallbacks {
  onDelta: (delta: string, fullText: string) => void
}

/**
 * 消费上游 SSE ReadableStream：
 * - 严格累积 `data:` 负载块（空行分隔事件，支持多行 data）；
 * - 收到 `[DONE]` 立即标记完成并结束读取；
 * - 若流在未收到 `[DONE]` 且非外部 abort 的情况下 EOF，抛错防止把截断结果当完整结果；
 * - 非 SSE content-type（如网关返回 JSON 错误或整段 JSON）走普通 JSON 解析兜底。
 */
export async function consumeChatStreamResponse (
  res: Response,
  signal: AbortSignal | undefined,
  callbacks: StreamCallbacks,
): Promise<{ text: string, completed: boolean }> {
  const contentType = (res.headers.get('content-type') || '').toLowerCase()

  if (!contentType.includes('text/event-stream')) {
    const text = await res.text()
    let parsed: unknown
    try {
      parsed = JSON.parse(text)
    } catch {
      throw new Error(`Invalid non-stream response (HTTP ${res.status}): ${text.slice(0, 200)}`)
    }
    const out = extractChatText(parsed)
    if (out) callbacks.onDelta(out, out)
    return { text: out, completed: true }
  }

  if (!res.body) throw new Error('Response body stream is missing')

  const reader = res.body.getReader()
  const decoder = new TextDecoder('utf-8')
  const lineDecoder = new SseLineDecoder()
  let fullText = ''
  let done = false
  let dataLines: string[] = []

  const dispatchEvent = (lines: string[]) => {
    const nonEmpty = lines.filter(l => l.startsWith('data:'))
    if (!nonEmpty.length) return false
    const payload = nonEmpty.map(l => l.slice(5).replace(/^ /, '')).join('\n')
    if (payload.trim() === '[DONE]') {
      done = true
      return true
    }
    try {
      const json: unknown = JSON.parse(payload)
      if (json && typeof json === 'object') {
        const choices = (json as { choices?: unknown }).choices
        if (Array.isArray(choices)) {
          for (const c of choices) {
            if (!c || typeof c !== 'object') continue
            const item = c as { delta?: { content?: unknown }, text?: unknown }
            const delta = item.delta && typeof item.delta.content === 'string'
              ? item.delta.content
              : (typeof item.text === 'string' ? item.text : '')
            if (delta) {
              fullText += delta
              callbacks.onDelta(delta, fullText)
            }
          }
        }
      }
    } catch {
      // 单个非 JSON 的 data 片段忽略（心跳/注释等）
    }
    return false
  }

  try {
    while (!done) {
      if (signal?.aborted) break
      const { value, done: readerDone } = await reader.read()
      if (readerDone) break
      if (!value) continue
      const chunkText = decoder.decode(value, { stream: true })
      for (const line of lineDecoder.push(chunkText)) {
        if (line === '') {
          if (dispatchEvent(dataLines)) break
          dataLines = []
        } else {
          dataLines.push(line)
        }
      }
    }

    if (!done && !signal?.aborted) {
      const tail = decoder.decode()
      for (const line of [...lineDecoder.push(tail), ...lineDecoder.flush()]) {
        if (line === '') {
          if (dispatchEvent(dataLines)) { done = true; break }
          dataLines = []
        } else {
          dataLines.push(line)
        }
      }
      if (!done && dataLines.length) {
        dispatchEvent(dataLines)
        dataLines = []
      }
    }

    if (!done && !signal?.aborted) {
      throw new Error('Stream closed before completion ([DONE] not received)')
    }
    return { text: fullText, completed: done && !signal?.aborted }
  } finally {
    try {
      await reader.cancel().catch(() => undefined)
    } catch {
      // ignore cancel error
    }
    reader.releaseLock()
  }
}
