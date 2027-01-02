import { describe, expect, it } from 'vitest'
import {
  BackgroundApplier,
  buildBackgroundCss,
  classifyBackgroundInput,
  clampOpacity,
  escapeCssUrl,
} from '../background-core'

describe('background-core', () => {
  it('classifies input schemes safely', () => {
    expect(classifyBackgroundInput('')).toEqual({ kind: 'empty' })
    expect(classifyBackgroundInput('   ')).toEqual({ kind: 'empty' })
    expect(classifyBackgroundInput('https://example.com/a.png')).toEqual({ kind: 'remote', url: 'https://example.com/a.png' })
    expect(classifyBackgroundInput('http://example.com/a.png')).toEqual({ kind: 'invalid-http' })
    expect(classifyBackgroundInput('data:text/html;base64,PGI+')).toEqual({ kind: 'invalid-data' })
    expect(classifyBackgroundInput('data:image/png;base64,AAAA')).toEqual({ kind: 'data', url: 'data:image/png;base64,AAAA' })
    expect(classifyBackgroundInput('file:///C:/a.png')).toEqual({ kind: 'invalid-scheme' })
    expect(classifyBackgroundInput('C:\\pics\\a.png')).toEqual({ kind: 'local', filePath: 'C:\\pics\\a.png' })
    expect(classifyBackgroundInput('/home/u/a.webp')).toEqual({ kind: 'local', filePath: '/home/u/a.webp' })
  })

  it('clamps opacity and escapes CSS url strings', () => {
    expect(clampOpacity(-1)).toBe(0)
    expect(clampOpacity(2)).toBe(1)
    expect(clampOpacity(Number.NaN)).toBe(0.2)
    expect(clampOpacity(0.35)).toBe(0.35)
    const BS = String.fromCharCode(92)
    expect(escapeCssUrl('a"b' + BS + 'c\n')).toBe('a' + BS + '"b' + BS + BS + 'c')
    const css = buildBackgroundCss('data:image/png;base64,AAAA', 0.5)
    expect(css).toContain('opacity: 0.5;')
    expect(css).toContain('pointer-events: none;')
  })

  it('never lets a slower stale local read overwrite a newer change (no applying lock)', async () => {
    const styles: string[] = []
    let resolveSlow: ((value: string) => void) | undefined
    const slowPromise = new Promise<string>(resolve => { resolveSlow = resolve })

    const applier = new BackgroundApplier({
      onStyle: css => { styles.push(css) },
      resolveLocal: async (filePath) => {
        if (filePath.includes('slow')) return slowPromise
        return 'data:image/png;base64,NEW'
      },
    })

    const p1 = applier.apply(classifyBackgroundInput('slow.png'), 0.2)
    // 上一次读图尚未返回时，用户紧接着切换图片/调整不透明度：
    const p2 = applier.apply(classifyBackgroundInput('fast.png'), 0.6)
    expect(await p2).toBe('applied')

    resolveSlow?.('data:image/png;base64,OLD')
    expect(await p1).toBe('stale')

    const appliedStyles = styles.filter(s => s.includes('background:'))
    expect(appliedStyles).toHaveLength(1)
    expect(appliedStyles[0]).toContain('data:image/png;base64,NEW')
    expect(appliedStyles[0]).toContain('opacity: 0.6;')
    expect(styles.at(-1)).not.toContain('OLD')
  })

  it('applies https remote urls directly and rejects non-image bridge outputs', async () => {
    let css = ''
    const applier = new BackgroundApplier({
      onStyle: s => { css = s },
      resolveLocal: async () => 'https://evil.example/not-allowed.png',
    })
    expect(await applier.apply(classifyBackgroundInput('https://ok.example/a.png'), 0.4)).toBe('applied')
    expect(css).toContain('https://ok.example/a.png')
    expect(await applier.apply(classifyBackgroundInput('C:/x/y.png'), 0.4)).toBe('invalid-data')
  })

  it('handles bridge errors and invalid scheme outcomes without stale toasts', async () => {
    const outcomes: string[] = []
    const applier = new BackgroundApplier({
      onStyle: () => undefined,
      resolveLocal: async () => { throw new Error('ENOENT') },
    })
    outcomes.push(await applier.apply(classifyBackgroundInput('missing.png'), 0.3))
    outcomes.push(await applier.apply(classifyBackgroundInput('http://x/y.png'), 0.3))
    outcomes.push(await applier.apply(classifyBackgroundInput(''), 0.3))
    expect(outcomes).toEqual(['cleared', 'invalid-http', 'cleared'])
  })
})
