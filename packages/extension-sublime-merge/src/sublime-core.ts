/**
 * 清洗主进程窄桥抛出的原始 Electron IPC 错误包装前缀：
 * 例如 `Error invoking remote method 'yn:extensions:open-in-sublime-merge': Error: spawn xxx ENOENT`
 * → `spawn xxx ENOENT`，避免把 IPC 通道名和多层 `Error:` 前缀直接展示给用户。
 */
export function cleanBridgeErrorMessage (raw: unknown): string {
  let text = ''
  if (typeof raw === 'string') {
    text = raw
  } else if (raw && typeof (raw as { message?: unknown }).message === 'string') {
    text = (raw as { message: string }).message
  } else {
    text = String(raw ?? '')
  }

  // 循环剥离可能多层嵌套的 IPC 包装与 Error: 前缀
  for (let i = 0; i < 4; i++) {
    const next = text
      .replace(/^\s*Error invoking remote method '[^']+':\s*/i, '')
      .replace(/^\s*Error:\s*/i, '')
    if (next === text) break
    text = next
  }

  text = text.trim()
  return text || 'Unknown error'
}
