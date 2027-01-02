export const DRAWIO_CHANNEL = 'dubuqi-drawio-editor'

export const SUPPORTED_EXTENSIONS = ['.drawio.svg', '.drawio.png', '.drawio'] as const
export type DrawioExtension = '.drawio' | '.drawio.svg' | '.drawio.png'

/** 按后缀判断支持的文件（优先匹配长后缀 `.drawio.svg` / `.drawio.png`，大小写不敏感）。 */
export function isDrawioFilePath (filePath: unknown): boolean {
  if (typeof filePath !== 'string') return false
  const lower = filePath.toLowerCase()
  return SUPPORTED_EXTENSIONS.some(ext => lower.endsWith(ext))
}

export function getDrawioFileKind (filePath: string): 'drawio' | 'svg' | 'png' {
  const lower = filePath.toLowerCase()
  if (lower.endsWith('.png')) return 'png'
  if (lower.endsWith('.svg')) return 'svg'
  return 'drawio'
}

/** 纯 XML 初始画布模板（内嵌非压缩 mxGraphModel，draw.io 可直接解析，便于阅读与 diff）。 */
export const INITIAL_DRAWIO_XML = '<mxfile host="Dubuqi Note" type="embed"><diagram id="page1" name="Page-1"><mxGraphModel dx="1200" dy="800" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="850" pageHeight="1100" math="0" shadow="0"><root><mxCell id="0"/><mxCell id="1" parent="0"/><mxCell id="label1" value="Draw.io" style="rounded=0;whiteSpace=wrap;html=1;" vertex="1" parent="1"><mxGeometry x="120" y="120" width="120" height="60" as="geometry"/></mxCell></root></mxGraphModel></diagram></mxfile>'

export function buildInitialDrawioSvg (): string {
  const escapedXml = escapeHtmlAttr(INITIAL_DRAWIO_XML)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="160px" height="100px" viewBox="0 0 160 100" content="${escapedXml}"><rect width="100%" height="100%" fill="#ffffff"/><text x="20" y="55" font-size="14">Draw.io</text></svg>`
}

// 1x1 白色 PNG（最小有效 base64 二进制模板）
export const MINIMAL_PNG_BASE64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='

export function escapeHtmlAttr (value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export function decodeHtmlEntities (value: string): string {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#10;/g, '\n')
    .replace(/&#13;/g, '\r')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
}

/** 从 drawio `.drawio` XML、`.drawio.svg`（content 属性）或 data URL 提取 mxfile XML / data URL。 */
export function resolveDrawioViewerSource (rawContent: string, isPngFile = false, base64Content?: string): { kind: 'xml' | 'url', value: string } {
  if (isPngFile && base64Content) {
    return { kind: 'url', value: `data:image/png;base64,${base64Content}` }
  }

  let text = (rawContent || '').replace(/<!--[\s\S]*?-->/g, '').trim()
  // 去掉首行 --drawio-- 标记文本（非 XML 注释包裹形式）
  if (text.startsWith('--drawio--')) {
    text = text.split('\n').slice(1).join('\n').trim()
  }

  if (text.startsWith('data:')) {
    return { kind: 'url', value: text }
  }

  if (text.includes('<svg')) {
    const m = text.match(/\bcontent="([^"]*)"/)
    if (m && m[1]) {
      const decoded = decodeHtmlEntities(m[1]).trim()
      if (decoded.startsWith('<mxfile')) return { kind: 'xml', value: decoded }
    }
  }

  if (text.startsWith('<mxfile')) {
    return { kind: 'xml', value: text }
  }

  // 兜底：内容若已是纯 base64 mxfile，按 data:image/png;base64 交给 viewer url 尝试（draw.io viewer 支持图片 url 数据）
  if (rawContent.startsWith('data:image/')) {
    return { kind: 'url', value: rawContent }
  }
  return { kind: 'xml', value: text }
}

export function clampDrawioPageIndex (page: unknown): number {
  const n = typeof page === 'number' ? page : Number(page)
  if (!Number.isFinite(n)) return 0
  return Math.max(0, Math.floor(n) - 1)
}

/** 生成 fence 预览 HTML（仅外链脚本，无内联 script，符合 `/embed/` script-src 'self'）。 */
export function buildViewerHtml (baseExtPath: string, config: {
  xml?: string
  url?: string
  page: number
}): string {
  const dataMxgraph: Record<string, unknown> = {
    highlight: '#00afff',
    lightbox: false,
    nav: true,
    resize: true,
    toolbar: 'pages zoom layers',
    page: config.page,
  }
  if (config.xml !== undefined) dataMxgraph.xml = config.xml
  if (config.url !== undefined) dataMxgraph.url = config.url

  return `<link rel="stylesheet" href="${baseExtPath}/main/style.css">
<script src="${baseExtPath}/main/drawio-boot.js"></script>
<div class="mxgraph" data-mxgraph="${escapeHtmlAttr(JSON.stringify(dataMxgraph))}"></div>
<script src="${baseExtPath}/webapp/js/viewer.min.js"></script>`
}

/** 解析 draw.io 导出 data 载荷为 SVG XML 字符串（兼容原始 XML / data:image/svg+xml;base64 / 纯 base64 三种形态）。 */
export function decodeSvgExportPayload (payload: string): string {
  const text = (payload || '').trim()
  if (text.startsWith('<svg') || text.startsWith('<?xml')) return text
  let b64 = text
  if (/^data:image\/svg\+xml;base64,/i.test(b64)) {
    b64 = b64.replace(/^data:image\/svg\+xml;base64,/i, '')
  }
  const binary = atob(b64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return new TextDecoder('utf-8').decode(bytes)
}

/** 把 draw.io 导出 PNG 载荷规范为纯 base64 字符串（供 writeFile asBase64 使用）。 */
export function normalizePngBase64Payload (payload: string): string {
  return (payload || '').trim().replace(/^data:image\/png;base64,/i, '').replace(/\s+/g, '')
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
