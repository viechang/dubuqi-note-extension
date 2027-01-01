import { describe, expect, it } from 'vitest'
import { UNIVER_CONFIG_SCRIPT_ID, readUniverEmbedConfig } from '../shared/embed-config'

function docWithText (text: string | null | undefined) {
  return {
    getElementById: (id: string) => (id === UNIVER_CONFIG_SCRIPT_ID ? { textContent: text } : null),
  }
}

describe('readUniverEmbedConfig', () => {
  it('parses config from non-executable JSON script block', () => {
    const config = { repo: 'main', path: '/a/b.univer', editable: false }
    expect(readUniverEmbedConfig(docWithText(JSON.stringify(config)))).toEqual(config)
  })

  it('returns undefined when block is missing, empty or invalid JSON', () => {
    expect(readUniverEmbedConfig({ getElementById: () => null })).toBeUndefined()
    expect(readUniverEmbedConfig(docWithText('   '))).toBeUndefined()
    expect(readUniverEmbedConfig(docWithText('{bad json'))).toBeUndefined()
  })

  it('rejects JSON primitives, null and arrays', () => {
    expect(readUniverEmbedConfig(docWithText('null'))).toBeUndefined()
    expect(readUniverEmbedConfig(docWithText('123'))).toBeUndefined()
    expect(readUniverEmbedConfig(docWithText('"str"'))).toBeUndefined()
    expect(readUniverEmbedConfig(docWithText('[]'))).toBeUndefined()
  })
})
