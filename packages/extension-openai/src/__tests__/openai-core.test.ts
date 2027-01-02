import { describe, expect, it } from 'vitest'
import {
  buildRequestBody,
  consumeChatStreamResponse,
  extractChatText,
  normalizeBaseUrl,
  parseExtraParams,
  parseModelListResponse,
  parseStopSequences,
  SseLineDecoder,
} from '../openai-core'
import type { RequestParamsInput } from '../openai-core'
import { readPersistedSettings } from '../openai'

const baseParams: RequestParamsInput = {
  type: 'chat',
  model: 'gpt-4o-mini',
  chatSystem: '',
  input: 'Hello',
  instruction: '',
  prefix: 'const x = ',
  suffix: ';',
  temperature: 0.3,
  topP: 1,
  maxTokens: 1024,
  presencePenalty: 0,
  frequencyPenalty: 0,
  stopSequences: '',
  completionEndpointMode: 'chat',
  extraParamsJson: '',
}

describe('openai-core request building', () => {
  it('normalizes base URLs and tolerates pasted full endpoint URLs', () => {
    expect(normalizeBaseUrl('https://api.openai.com/v1/')).toBe('https://api.openai.com/v1')
    expect(normalizeBaseUrl('https://api.openai.com/v1/chat/completions')).toBe('https://api.openai.com/v1')
    expect(normalizeBaseUrl('http://localhost:11434/v1')).toBe('http://localhost:11434/v1')
    expect(normalizeBaseUrl('')).toBe('https://api.openai.com/v1')
    expect(() => normalizeBaseUrl('ftp://bad/v1')).toThrow()
  })

  it('never forces custom model names into hardcoded presets', () => {
    const out = buildRequestBody({ ...baseParams, model: 'deepseek-reasoner-custom' })
    expect(out.ok).toBe(true)
    if (out.ok) expect(out.value.body.model).toBe('deepseek-reasoner-custom')
  })

  it('routes edit through chat completions (never retired /edits)', () => {
    const out = buildRequestBody({ ...baseParams, type: 'edit', instruction: 'Translate to French', input: 'Good morning' })
    expect(out.ok).toBe(true)
    if (out.ok) {
      expect(out.value.urlSuffix).toBe('/chat/completions')
      const msgs = out.value.body.messages as Array<{ role: string, content: string }>
      expect(msgs[0].role).toBe('system')
      expect(msgs[1].content).toContain('Translate to French')
      expect(msgs[1].content).toContain('Good morning')
    }
  })

  it('supports chat FIM and legacy completion endpoints and omits -1 max_tokens', () => {
    const chatFim = buildRequestBody({ ...baseParams, type: 'completion', completionEndpointMode: 'chat', maxTokens: -1 })
    expect(chatFim.ok && chatFim.value.urlSuffix).toBe('/chat/completions')
    if (chatFim.ok) expect('max_tokens' in chatFim.value.body).toBe(false)

    const legacy = buildRequestBody({ ...baseParams, type: 'completion', completionEndpointMode: 'legacy' })
    expect(legacy.ok && legacy.value.urlSuffix).toBe('/completions')
    if (legacy.ok) {
      expect(legacy.value.body.prompt).toBe('const x = ')
      expect(legacy.value.body.suffix).toBe(';')
    }
  })

  it('parses stop sequences, penalties clamp and extra JSON params validation', () => {
    expect(parseStopSequences('')).toEqual({ ok: true, value: undefined })
    expect(parseStopSequences('END')).toEqual({ ok: true, value: 'END' })
    expect(parseStopSequences('["\\n", "\\t"]')).toEqual({ ok: true, value: ['\n', '\t'] })
    expect(parseStopSequences('[broken')).toEqual({ ok: false })

    expect(parseExtraParams('{"max_completion_tokens": 512}')).toEqual({ ok: true, value: { max_completion_tokens: 512 } })
    expect(parseExtraParams('[1,2]')).toEqual({ ok: false })

    const clamped = buildRequestBody({ ...baseParams, presencePenalty: -99, frequencyPenalty: 99 })
    expect(clamped.ok).toBe(true)
    if (clamped.ok) {
      expect(clamped.value.body.presence_penalty).toBe(-2)
      expect(clamped.value.body.frequency_penalty).toBe(2)
    }
  })

  it('extracts chat message or legacy text choices and model id list', () => {
    expect(extractChatText({ choices: [{ message: { content: 'A' } }, { text: 'B' }] })).toBe('AB')
    expect(parseModelListResponse({ data: [{ id: 'b-model' }, { id: 'a-model' }, { bad: 1 }] })).toEqual(['a-model', 'b-model'])
    expect(readPersistedSettings({ model: 'custom-local', temperature: 99, instructionHistory: 'bad' })).toMatchObject({
      model: 'custom-local',
      temperature: 2,
      instructionHistory: [],
    })
  })
})

describe('SSE stream consumption', () => {
  function makeSseResponse (chunks: string[], contentType = 'text/event-stream'): Response {
    const encoder = new TextEncoder()
    const stream = new ReadableStream<Uint8Array>({
      start (controller) {
        for (const c of chunks) controller.enqueue(encoder.encode(c))
        controller.close()
      },
    })
    return new Response(stream, { status: 200, headers: { 'content-type': contentType } })
  }

  it('handles split chunks, CRLF, multi-byte UTF-8 boundaries and [DONE]', async () => {
    const event1 = 'data: {"choices":[{"delta":{"content":"你好"}}]}\r\n\r\n'
    const event2 = 'data: {"choices":[{"delta":{"content":"，世界"}}]}\n\ndata: [DONE]\n\n'
    const full = event1 + event2
    // 故意按字节拆成不规则小块（跨多字节汉字中间切开）
    const encoder = new TextEncoder()
    const bytes = encoder.encode(full)
    const parts: Uint8Array[] = []
    for (let i = 0; i < bytes.length; i += 7) parts.push(bytes.subarray(i, i + 7))

    const stream = new ReadableStream<Uint8Array>({
      start (controller) {
        for (const p of parts) controller.enqueue(p)
        controller.close()
      },
    })
    const res = new Response(stream, { headers: { 'content-type': 'text/event-stream; charset=utf-8' } })
    const deltas: string[] = []
    const out = await consumeChatStreamResponse(res, undefined, {
      onDelta: (_d, fullText) => deltas.push(fullText),
    })
    expect(out.completed).toBe(true)
    expect(out.text).toBe('你好，世界')
    expect(deltas.at(-1)).toBe('你好，世界')
  })

  it('throws when SSE ends prematurely without [DONE] (truncation protection)', async () => {
    const res = makeSseResponse(['data: {"choices":[{"delta":{"content":"partial"}}]}\n\n'])
    await expect(consumeChatStreamResponse(res, undefined, { onDelta: () => {} })).rejects.toThrow(/\[DONE\]/)
  })

  it('falls back to plain JSON response when content-type is not SSE', async () => {
    const res = makeSseResponse([JSON.stringify({ choices: [{ message: { content: 'plain ok' } }] })], 'application/json')
    const out = await consumeChatStreamResponse(res, undefined, { onDelta: () => {} })
    expect(out).toEqual({ text: 'plain ok', completed: true })
  })

  it('line decoder flushes trailing partial line cleanly', () => {
    const d = new SseLineDecoder()
    expect(d.push('data: a\npart')).toEqual(['data: a'])
    expect(d.push('ial\n')).toEqual(['partial'])
    expect(d.flush()).toEqual([])
  })
})
