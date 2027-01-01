import type { UniverEmbedConfig } from '../runtime/controller'

/** iframe 内非执行 JSON 配置块的 DOM id（严格 CSP script-src 'self' 下不执行内联脚本）。 */
export const UNIVER_CONFIG_SCRIPT_ID = 'univer-embed-config'

export type UniverBootConfig = UniverEmbedConfig & { isElectron?: boolean }

/**
 * 从 `<script type="application/json" id="univer-embed-config">` 非执行数据块读取并解析嵌入配置。
 * 数据块缺失、为空、JSON 损坏或解析结果不是普通对象时返回 undefined（调用方中止启动）。
 */
export function readUniverEmbedConfig (
  doc: Pick<Document, 'getElementById'>
): UniverBootConfig | undefined {
  const el = doc.getElementById(UNIVER_CONFIG_SCRIPT_ID)
  const raw = el?.textContent
  if (typeof raw !== 'string' || !raw.trim()) {
    return undefined
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return undefined
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return undefined
  }

  return parsed as UniverBootConfig
}
