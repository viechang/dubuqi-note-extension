import type { LuckysheetSheet } from './types'

/** 稳定序列化：对象键排序，避免不同插入顺序影响哈希。 */
export function stableStringify (value: unknown): string {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value)
  }

  if (Array.isArray(value)) {
    return '[' + value.map(item => stableStringify(item)).join(',') + ']'
  }

  const record = value as Record<string, unknown>
  const keys = Object.keys(record).filter(key => record[key] !== undefined).sort()
  return '{' + keys.map(key => JSON.stringify(key) + ':' + stableStringify(record[key])).join(',') + '}'
}

/** 32 位 FNV-1a 哈希，输出 8 位十六进制字符串。 */
export function hashString (input: string): string {
  let hash = 0x811c9dc5
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0).toString(16).padStart(8, '0')
}

/** 去掉文件级运行时元数据（__univer / __univerMeta），用于检测旧实现是否改写过内容。 */
export function stripRuntimeMetadata (sheets: LuckysheetSheet[]): LuckysheetSheet[] {
  return sheets.map(sheet => {
    if (!sheet || typeof sheet !== 'object') {
      return sheet
    }

    const copy: Record<string, unknown> = {}
    Object.keys(sheet).forEach(key => {
      if (key === '__univer' || key === '__univerMeta') {
        return
      }
      copy[key] = sheet[key]
    })
    return copy as LuckysheetSheet
  })
}

/** 计算工作簿旧格式内容的稳定哈希（忽略 __univer / __univerMeta）。 */
export function computeLegacyHash (sheets: LuckysheetSheet[]): string {
  return hashString(stableStringify(stripRuntimeMetadata(sheets)))
}

export function cloneJson<T> (value: T): T {
  if (value === undefined) {
    return value
  }
  return JSON.parse(JSON.stringify(value))
}
