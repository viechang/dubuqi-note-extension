export const PATH_KEY = 'extension-background.path'
export const OPACITY_KEY = 'extension-background.opacity'
export const LAST_PATH_STORAGE_KEY = 'extension-background.last-path'
export const TOGGLE_ACTION = 'extension-background.toggle'
export const STYLE_ELEMENT_ID = 'extension-background-style'
export const DEFAULT_OPACITY = 0.2

export type BackgroundSource =
  | { kind: 'empty' }
  | { kind: 'remote', url: string }
  | { kind: 'data', url: string }
  | { kind: 'local', filePath: string }
  | { kind: 'invalid-http' }
  | { kind: 'invalid-data' }
  | { kind: 'invalid-scheme' }

const DATA_IMAGE_RE = /^data:image\/(?:png|jpe?g|gif|webp|bmp|avif|svg\+xml);base64,[a-z0-9+/=\s]+$/i
const DRIVE_PATH_RE = /^[a-zA-Z]:[\\/]/
const SCHEME_RE = /^[a-z][a-z0-9+.-]*:/i

export function clampOpacity (raw: unknown): number {
  if (typeof raw !== 'number' || !Number.isFinite(raw)) return DEFAULT_OPACITY
  return Math.min(1, Math.max(0, raw))
}

export function escapeCssUrl (url: string): string {
  return url
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/[\0-\x1f\x7f]/g, '')
}

export function classifyBackgroundInput (raw: unknown): BackgroundSource {
  const input = typeof raw === 'string' ? raw.trim() : ''
  if (!input) return { kind: 'empty' }
  if (/^https:\/\//i.test(input)) return { kind: 'remote', url: input }
  if (/^http:\/\//i.test(input)) return { kind: 'invalid-http' }
  if (/^data:/i.test(input)) {
    return DATA_IMAGE_RE.test(input) ? { kind: 'data', url: input } : { kind: 'invalid-data' }
  }
  if (DRIVE_PATH_RE.test(input) || input.startsWith('\\\\')) {
    return { kind: 'local', filePath: input }
  }
  if (SCHEME_RE.test(input)) return { kind: 'invalid-scheme' }
  return { kind: 'local', filePath: input }
}

export function buildBackgroundCss (imageUrl: string, opacityRaw: unknown): string {
  const url = escapeCssUrl(imageUrl)
  if (!url) return ''
  const opacity = clampOpacity(opacityRaw)
  return [
    '#app::before {',
    '  content: "";',
    '  width: 100%;',
    '  height: 100%;',
    '  position: absolute;',
    '  top: 0;',
    '  left: 0;',
    '  z-index: 1000000;',
    '  pointer-events: none;',
    `  background: url("${url}") no-repeat center/cover;`,
    `  opacity: ${opacity};`,
    '}',
  ].join('\n')
}

export type ApplyOutcome = 'applied' | 'cleared' | 'stale' | 'invalid-http' | 'invalid-data' | 'invalid-scheme' | 'bridge-missing'

export interface ApplierOptions {
  onStyle: (css: string) => void
  resolveLocal?: (filePath: string) => Promise<string>
  onLocalError?: (error: unknown) => void
}

/**
 * 背景应用器：只用单调递增序号做「最新一次写入生效」，不用 applying 布尔锁拦截并发调用。
 * 旧实现在异步读图未返回时丢弃后续设置变更，会导致用户拖动不透明度滑块无反应。
 */
export class BackgroundApplier {
  private seq = 0
  private disposed = false

  constructor (private readonly options: ApplierOptions) {}

  dispose (): void {
    this.disposed = true
    this.seq++
    this.options.onStyle('')
  }

  async apply (source: BackgroundSource, opacityRaw: unknown): Promise<ApplyOutcome> {
    const current = ++this.seq
    if (this.disposed) return 'stale'

    if (source.kind === 'empty') {
      this.options.onStyle('')
      return 'cleared'
    }

    if (source.kind === 'invalid-http') {
      this.options.onStyle('')
      return 'invalid-http'
    }
    if (source.kind === 'invalid-data') {
      this.options.onStyle('')
      return 'invalid-data'
    }
    if (source.kind === 'invalid-scheme') {
      this.options.onStyle('')
      return 'invalid-scheme'
    }

    let url = ''
    if (source.kind === 'remote' || source.kind === 'data') {
      url = source.url
    } else {
      if (!this.options.resolveLocal) {
        this.options.onStyle('')
        return 'bridge-missing'
      }
      try {
        url = await this.options.resolveLocal(source.filePath)
      } catch (error) {
        if (current !== this.seq || this.disposed) return 'stale'
        this.options.onStyle('')
        this.options.onLocalError?.(error)
        return 'cleared'
      }
    }

    // 异步读取期间若路径或开关已再次变化，丢弃过期结果且不弹过期提示。
    if (current !== this.seq || this.disposed) return 'stale'

    const validFinal = source.kind === 'local'
      ? DATA_IMAGE_RE.test(url)
      : (/^https:\/\//i.test(url) || DATA_IMAGE_RE.test(url))
    if (!validFinal) {
      // 窄桥正常只返回 data:image/*;base64,...；非图片 data: 或其他协议拒绝写入样式。
      this.options.onStyle('')
      return 'invalid-data'
    }

    this.options.onStyle(buildBackgroundCss(url, opacityRaw))
    return 'applied'
  }
}
