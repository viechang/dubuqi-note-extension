export const EXCALIDRAW_CHANNEL = 'dubuqi-excalidraw-editor'
export const LIBRARY_FILE = 'libraries.excalidrawlib'
export const LIBRARY_RETURN_URL = 'https://excalidraw.com/#addLibrary='
export const SETTING_KEY_FONT_HANDWRITING = 'plugin.excalidraw.font.handwriting'

export const EXCALIDRAW_EXTENSIONS = ['.excalidraw.svg', '.excalidraw.png', '.excalidraw'] as const
export type ExcalidrawExtension = '.excalidraw' | '.excalidraw.svg' | '.excalidraw.png'

export function isExcalidrawFilePath (filePath: unknown): boolean {
  if (typeof filePath !== 'string') return false
  const lower = filePath.toLowerCase()
  return EXCALIDRAW_EXTENSIONS.some(ext => lower.endsWith(ext))
}

/** 仅允许 https: 外部可嵌入链接（CSP img-src 允许 https:、data:、blob:，不允许远程 http:）。 */
export function isValidEmbeddableLink (link: unknown, currentOrigin: string): boolean {
  if (typeof link !== 'string' || !link) return false
  try {
    const url = new URL(link)
    if (url.protocol !== 'https:') return false
    if (url.origin === currentOrigin) return false
    return true
  } catch {
    return false
  }
}

/** 清洗写入 CSS @font-face local() 的字体族名称，防止引号/括号注入额外 CSS 规则。 */
export function sanitizeFontFamily (name: unknown): string {
  if (typeof name !== 'string') return ''
  return name.replace(/['"\\;{}\n\r\0]/g, '').trim().slice(0, 120)
}

export function buildHandwritingCss (fontName: unknown): string {
  const safe = sanitizeFontFamily(fontName)
  if (!safe) return ''
  // Excalidraw 0.18 默认手写字体为 Excalifont（兼容旧 Virgil 名称）
  return `@font-face { font-family: 'Excalifont'; src: local('${safe}'); font-display: swap; }\n` +
    `@font-face { font-family: 'Virgil'; src: local('${safe}'); font-display: swap; }`
}

export function extractLibraryItems (payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload
  if (payload && typeof payload === 'object') {
    const items = (payload as { libraryItems?: unknown }).libraryItems
    if (Array.isArray(items)) return items
  }
  return []
}

export const INITIAL_EXCALIDRAW_JSON = JSON.stringify({
  type: 'excalidraw',
  version: 2,
  source: 'https://github.com/viechang/dubuqi-note-extension/tree/main/packages/extension-excalidraw',
  elements: [],
  appState: { viewBackgroundColor: '#ffffff', gridSize: null },
  files: {},
}, null, 2)

/** 新建空白 Excalidraw SVG：纯本地样式，绝不引用 unpkg/jsdelivr 远端字体或 CSS。 */
export function buildInitialExcalidrawSvg (): string {
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="240px" height="120px" viewBox="0 0 240 120" fill="none">' +
    '<rect x="0.5" y="0.5" width="239" height="119" fill="#ffffff" stroke="#1e1e1e" stroke-width="1.5"/>' +
    '<text x="120" y="66" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#1e1e1e">Excalidraw</text>' +
    '</svg>\n'
}

export const MINIMAL_PNG_BASE64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='

export function stripBase64DataUrlPrefix (input: string): string {
  const trimmed = (input || '').trim()
  const m = /^data:[^;]+;base64,/i.exec(trimmed)
  return m ? trimmed.slice(m[0].length).replace(/\s+/g, '') : trimmed.replace(/\s+/g, '')
}

export interface SwitchDocFileLike {
  repo: string
  path: string
}

/**
 * 按严格顺序先切换文档、确认目标文档已生效后再切换自定义编辑器。
 * 直接 `void switchDoc(file); switchEditor(name)` 会在切换未完成时先改编辑器，随后被宿主
 * `changeEditor`（`DOC_BEFORE_SWITCH`）重算可用编辑器列表而覆盖回默认编辑器。
 */
export async function openDocWithCustomEditor<T extends SwitchDocFileLike> (
  deps: {
    switchDoc: (doc: T) => Promise<unknown>
    getCurrentFile: () => { repo: string, path: string } | null | undefined
    switchEditor: (name: string) => void
  },
  file: T,
  editorName: string,
): Promise<boolean> {
  await deps.switchDoc(file)
  const current = deps.getCurrentFile()
  if (!current || current.repo !== file.repo || current.path !== file.path) {
    return false
  }
  deps.switchEditor(editorName)
  return true
}
