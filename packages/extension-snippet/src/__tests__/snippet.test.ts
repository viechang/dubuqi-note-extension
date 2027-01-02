import { describe, expect, it } from 'vitest'
import {
  buildCompletionItems,
  escapeSnippetText,
  getSnippetStorageKeys,
  parseSnippetsJson,
  sanitizeSnippets,
  type SnippetItem,
} from '../snippet-core'
import { SnippetManager, type SnippetStorageAdapter } from '../snippet'
import type { HostCtx, LoggerLike } from '../host'

describe('snippet-core', () => {
  it('sanitizes and deduplicates malformed entries safely', () => {
    const input = [
      { trigger: '  a   b ', content: 'hello' },
      { trigger: 'a b', content: 'hello' },
      { trigger: '', content: 'empty trigger' },
      { trigger: 'ok', content: '' },
      { trigger: 42, content: 'bad type' },
      null,
    ]
    expect(sanitizeSnippets(input)).toEqual([{ trigger: 'a b', content: 'hello' }])
    expect(sanitizeSnippets('not an array')).toEqual([])
  })

  it('parses broken json to empty array instead of throwing', () => {
    expect(parseSnippetsJson('{broken json')).toEqual([])
    expect(parseSnippetsJson('[{"trigger":"x","content":"y"}]')).toEqual([{ trigger: 'x', content: 'y' }])
  })

  it('escapes snippet metacharacters so $ variables stay literal', () => {
    expect(escapeSnippetText('echo $HOME and ${1} and \\path')).toBe('echo \\$HOME and \\${1\\} and \\\\path')
    const items = buildCompletionItems([{ trigger: 'sig mail', content: 'Hi $USER,\nBR' }])
    expect(items).toHaveLength(2)
    expect(items.map(i => i.label)).toEqual(['/ sig', '/ mail'])
    expect(items[0].insertText).toContain('\\$USER')
  })
})

function makeMemoryAdapter (initial?: { exists?: boolean, fileContent?: string, legacy?: SnippetItem[] }) {
  const store = new Map<string, string>()
  let fileContent = initial?.fileContent ?? ''
  let exists = initial?.exists ?? false
  let failWrites = false
  if (initial?.legacy?.length) {
    store.set(getSnippetStorageKeys('test-ext').legacyLocalKey, JSON.stringify(initial.legacy))
  }

  const adapter: SnippetStorageAdapter = {
    hasUserFile: async () => exists,
    readUserFileText: async () => fileContent,
    writeUserFileText: async (_name, content) => {
      if (failWrites) throw new Error('EACCES')
      fileContent = content
      exists = true
    },
    getLocal: (key, fallback) => {
      const raw = store.get(key)
      return raw === undefined ? fallback : JSON.parse(raw)
    },
    setLocal: (key, value) => {
      store.set(key, JSON.stringify(value))
      return true
    },
    removeLocal: (key) => {
      store.delete(key)
      return true
    },
  }
  return {
    adapter,
    getFileContent: () => fileContent,
    setFileContent: (v: string) => { fileContent = v },
    setFailWrites: (v: boolean) => { failWrites = v },
    hasLocalKey: (key: string) => store.has(key),
  }
}

function makeStubCtx (): HostCtx {
  const logger: LoggerLike = { debug: () => {}, info: () => {}, warn: () => {}, error: () => {} }
  return {
    utils: { getLogger: () => logger },
    editor: { tapSimpleCompletionItems: () => {} },
  } as unknown as HostCtx
}

describe('SnippetManager storage lifecycle', () => {
  it('migrates legacy localStorage only after successful file write', async () => {
    const mem = makeMemoryAdapter({ exists: false, legacy: [{ trigger: 'hi', content: 'Hello' }] })
    const mgr = new SnippetManager(makeStubCtx(), 'test-ext', { adapter: mem.adapter })
    await mgr.whenReady()

    expect(mgr.getSnippets()).toEqual([{ trigger: 'hi', content: 'Hello' }])
    expect(JSON.parse(mem.getFileContent())).toEqual([{ trigger: 'hi', content: 'Hello' }])
    expect(mem.hasLocalKey('test-ext.snippets')).toBe(false)
  })

  it('keeps local data and removes nothing when migration write fails', async () => {
    const mem = makeMemoryAdapter({ exists: false, legacy: [{ trigger: 'hi', content: 'Hello' }] })
    mem.setFailWrites(true)
    let warned = ''
    const mgr = new SnippetManager(makeStubCtx(), 'test-ext', {
      adapter: mem.adapter,
      onLoadWarning: (r) => { warned = r },
    })
    await mgr.whenReady()
    expect(warned).toBe('migration-write-failed')
    expect(mgr.getSnippets()).toEqual([{ trigger: 'hi', content: 'Hello' }])
    expect(mem.hasLocalKey('test-ext.snippets')).toBe(true)
  })

  it('does not clobber fresh edits that happen before initial load resolves', async () => {
    let releaseRead: (() => void) | undefined
    const gate = new Promise<void>(resolve => { releaseRead = resolve })
    const mem = makeMemoryAdapter({ exists: true, fileContent: JSON.stringify([{ trigger: 'old', content: 'old' }]) })
    const slowAdapter: SnippetStorageAdapter = {
      ...mem.adapter,
      readUserFileText: async (name) => {
        await gate
        return mem.adapter.readUserFileText(name)
      },
    }
    const mgr = new SnippetManager(makeStubCtx(), 'test-ext', { adapter: slowAdapter })
    const updatePromise = mgr.update([{ trigger: 'new', content: 'new content' }])
    releaseRead?.()
    await Promise.all([mgr.whenReady(), updatePromise])
    expect(mgr.getSnippets()).toEqual([{ trigger: 'new', content: 'new content' }])
    expect(JSON.parse(mem.getFileContent())).toEqual([{ trigger: 'new', content: 'new content' }])
  })

  it('coalesces rapid writes to latest snapshot and reports write failures', async () => {
    const mem = makeMemoryAdapter({ exists: true, fileContent: '[]' })
    const results: boolean[] = []
    const mgr = new SnippetManager(makeStubCtx(), 'test-ext', {
      adapter: mem.adapter,
      onSaveResult: ok => results.push(ok),
    })
    await mgr.whenReady()
    const p1 = mgr.update([{ trigger: 'a', content: '1' }])
    const p2 = mgr.update([{ trigger: 'b', content: '2' }])
    expect(await Promise.all([p1, p2])).toEqual([true, true])
    expect(JSON.parse(mem.getFileContent())).toEqual([{ trigger: 'b', content: '2' }])

    mem.setFailWrites(true)
    const failResult = await mgr.update([{ trigger: 'c', content: '3' }])
    expect(failResult).toBe(false)
    expect(results.at(-1)).toBe(false)
    // 文件写失败但本地备份保留了最新片段
    expect(mgr.getSnippets()).toEqual([{ trigger: 'c', content: '3' }])
    expect(mem.hasLocalKey('test-ext.snippets')).toBe(true)
  })

  it('never overwrites an existing file when initial read fails', async () => {
    const mem = makeMemoryAdapter({ exists: true, fileContent: 'original-disk-bytes' })
    const badAdapter: SnippetStorageAdapter = {
      ...mem.adapter,
      readUserFileText: async () => { throw new Error('network down') },
    }
    const mgr = new SnippetManager(makeStubCtx(), 'test-ext', { adapter: badAdapter })
    await mgr.whenReady()
    expect(mem.getFileContent()).toBe('original-disk-bytes')
  })
})
