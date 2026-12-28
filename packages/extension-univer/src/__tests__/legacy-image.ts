import { describe, expect, it } from 'vitest'
import { normalizeLegacyImages } from '../shared/legacy-image'

const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQImWNgYGBgAAAABQABh6FO1AAAAABJRU5ErkJggg=='

describe('legacy Luckysheet image compatibility', () => {
  it('normalizes Luckysheet object-map images using default position/size', () => {
    const images = {
      img1: {
        src: PNG,
        default: { width: 304, height: 64, left: 80, top: 45 },
        originWidth: 304,
        originHeight: 64,
      },
    }
    expect(normalizeLegacyImages(images)).toEqual([{
      id: 'img1',
      src: PNG,
      width: 304,
      height: 64,
      left: 80,
      top: 45,
    }])
  })

  it('supports arrays, external URLs and safe fallback dimensions', () => {
    const list = normalizeLegacyImages([
      { src: 'https://example.com/a.png', originWidth: 200, originHeight: 90 },
      { src: 'javascript:alert(1)', width: 10, height: 10 },
      { src: 'file:///C:/secret.png', width: 10, height: 10 },
      { src: 'not-a-url' },
    ])
    expect(list).toHaveLength(1)
    expect(list[0]).toMatchObject({
      src: 'https://example.com/a.png',
      width: 200,
      height: 90,
    })
  })

  it('handles invalid or missing input safely', () => {
    expect(normalizeLegacyImages(null)).toEqual([])
    expect(normalizeLegacyImages(undefined)).toEqual([])
    expect(normalizeLegacyImages('bad')).toEqual([])
  })
})
