export function extractMarkmapListSource (
  source: unknown,
  bMarks: unknown,
  map: [number, number] | null | undefined,
): string {
  if (typeof source !== 'string' || !Array.isArray(bMarks) || !map) return ''
  const start = bMarks[map[0]]
  const end = bMarks[map[1]] ?? source.length
  if (typeof start !== 'number' || typeof end !== 'number' || end < start) return ''
  return source
    .substring(start, end)
    .replace(/\{.markmap[^}]*\}/gm, '')
    .trim()
}

export interface MarkmapLinksApi {
  mdRuleConvertLink: (state: unknown) => unknown
  htmlHandleLink: (el: HTMLAnchorElement) => boolean
}

export interface MarkmapWikiLinksApi {
  mdRuleWikiLinks: (state: unknown, silent?: boolean) => boolean
}

/** 给 highlight.js 主题 CSS 每个选择器加上前缀（用于生成 [app-theme="dark"] 作用域暗色样式）。 */
export function scopeCssRules (css: string, scopePrefix: string): string {
  const cleaned = css.replace(/\/\*[\s\S]*?\*\//g, '').trim()
  const blocks = cleaned.split('}')
  const out: string[] = []
  for (const block of blocks) {
    const trimmed = block.trim()
    if (!trimmed) continue
    const brace = trimmed.indexOf('{')
    if (brace < 0) continue
    const selector = trimmed.slice(0, brace).trim()
    const body = trimmed.slice(brace + 1).trim()
    if (!selector || !body) continue
    if (selector.startsWith('@')) {
      out.push(`${selector} { ${body} }`)
    } else {
      const scopedSelectors = selector
        .split(',')
        .map(s => `${scopePrefix} ${s.trim()}`)
        .join(', ')
      out.push(`${scopedSelectors} { ${body} }`)
    }
  }
  return out.join('\n') + '\n'
}

/** 合并 highlight.js 亮色/暗色主题为一份本地 CSS，暗色规则仅在 html[app-theme="dark"] 下生效。 */
export function buildCombinedHighlightCss (lightCss: string, darkCss: string): string {
  return scopeCssRules(lightCss, '') + '\n' + scopeCssRules(darkCss, 'html[app-theme="dark"]')
}

export function isValidLocalAssetHref (href: string): boolean {
  return !/^https?:\/\//i.test(href) && !/^javascript:/i.test(href)
}
