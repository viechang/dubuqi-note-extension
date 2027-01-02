import type { SimpleCompletionItem } from './host'

export interface SnippetItem {
  trigger: string
  content: string
}

export function getSnippetStorageKeys (extensionId: string): { legacyLocalKey: string, userFile: string, backupLocalKey: string } {
  return {
    legacyLocalKey: extensionId + '.snippets',
    userFile: extensionId + '.snippets.json',
    backupLocalKey: extensionId + '.snippets.backup',
  }
}

export function normalizeSnippetItem (raw: unknown): SnippetItem | null {
  if (!raw || typeof raw !== 'object') return null
  const item = raw as { trigger?: unknown, content?: unknown }
  if (typeof item.trigger !== 'string' || typeof item.content !== 'string') return null
  const trigger = item.trigger.replace(/\s+/g, ' ').trim()
  if (!trigger || !item.content) return null
  return { trigger, content: item.content }
}

export function sanitizeSnippets (input: unknown): SnippetItem[] {
  if (!Array.isArray(input)) return []
  const out: SnippetItem[] = []
  const seen = new Set<string>()
  for (const entry of input) {
    const item = normalizeSnippetItem(entry)
    if (!item) continue
    const key = JSON.stringify([item.trigger, item.content])
    if (seen.has(key)) continue
    seen.add(key)
    out.push(item)
  }
  return out
}

export function parseSnippetsJson (text: string): SnippetItem[] {
  try {
    return sanitizeSnippets(JSON.parse(text))
  } catch {
    return []
  }
}

/** 用户片段内容按「字面文本」插入，转义 Monaco snippet 元字符 `\` / `$` / `}`，避免 `$HOME` 被当作占位变量吞掉。 */
export function escapeSnippetText (text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\$/g, '\\$')
    .replace(/\}/g, '\\}')
}

export function makeSnippetPreview (content: string, maxLength = 80): string {
  const compact = content.replace(/\s+/g, ' ').trim()
  return compact.length > maxLength ? compact.slice(0, maxLength) + '…' : compact
}

export function buildCompletionItems (snippets: SnippetItem[]): SimpleCompletionItem[] {
  const items: SimpleCompletionItem[] = []
  for (const s of snippets) {
    const triggers = s.trigger.split(/\s+/).filter(Boolean)
    const detail = makeSnippetPreview(s.content)
    for (const token of triggers) {
      items.push({
        label: '/ ' + token,
        insertText: escapeSnippetText(s.content),
        detail,
      })
    }
  }
  return items
}
