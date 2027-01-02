import { describe, expect, it, vi } from 'vitest'

vi.mock('@yank-note/runtime-api', () => ({
  getExtensionBasePath: () => '/extensions/@viechang$extension-repl',
  ctx: {
    utils: { path: { join: (...parts: string[]) => parts.filter(Boolean).join('/') } },
    theme: { getColorScheme: () => 'light' },
    lib: {
      vue: {
        defineComponent: (opts: unknown) => opts,
        ref: (v: unknown) => ({ value: v }),
        watch: vi.fn(),
        onBeforeUnmount: vi.fn(),
        h: vi.fn(),
      },
    },
    registerHook: vi.fn(),
    removeHook: vi.fn(),
    ui: { useToast: () => ({ show: vi.fn() }) },
    i18n: { createI18n: () => ({ t: (k: string) => k }), t: (k: string) => k },
  },
}))

import { hashAppletCode, pickSafeAppletAttrs } from '../applet'

describe('repl applet pure helpers', () => {
  it('keeps only whitelisted attributes with non-empty trimmed string values and caps length at 500', () => {
    const long = 'x'.repeat(600)
    const out = pickSafeAppletAttrs({
      title: '  Demo title  ',
      style: 'position:fixed;inset:0',
      onload: 'alert(1)',
      'aria-label': long,
      tabindex: '0',
      empty: '   ',
    })
    expect(out.title).toBe('Demo title')
    expect(out['aria-label']).toHaveLength(500)
    expect(out.tabindex).toBe('0')
    expect('style' in out).toBe(false)
    expect('onload' in out).toBe(false)
    expect('empty' in out).toBe(false)
  })

  it('returns empty object for non-object or array inputs', () => {
    expect(pickSafeAppletAttrs(null)).toEqual({})
    expect(pickSafeAppletAttrs('title=x')).toEqual({})
    expect(pickSafeAppletAttrs(['title'])).toEqual({})
  })

  it('produces stable unsigned base36 hash for code identity', () => {
    const a = hashAppletCode('<template><div>hi</div></template>')
    const b = hashAppletCode('<template><div>hi</div></template>')
    const c = hashAppletCode('<template><div>bye</div></template>')
    expect(a).toBe(b)
    expect(a).not.toBe(c)
    expect(a).toMatch(/^[a-z0-9]+$/)
  })
})
