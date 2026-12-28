export interface LegacyImageModel {
  id: string
  src: string
  width: number
  height: number
  left: number
  top: number
}

function isRecord (value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}

function toPositiveNumber (value: unknown, fallback: number): number {
  const num = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(num) && num > 0 ? num : fallback
}

function toNonNegativeNumber (value: unknown, fallback: number): number {
  const num = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(num) && num >= 0 ? num : fallback
}

function isSafeImageSource (src: unknown): src is string {
  if (typeof src !== 'string') {
    return false
  }
  const trimmed = src.trim()
  return /^(?:data:image\/|https?:\/\/|blob:)/i.test(trimmed)
}

/**
 * 解析 Luckysheet 旧文件中的图片表（通常是 id -> 图片配置 的对象，也可能是数组）。
 * 只接受 data:image / http(s) / blob 来源，避免 javascript: 等危险协议。
 */
export function normalizeLegacyImages (images: unknown): LegacyImageModel[] {
  const entries: Array<[string, unknown]> = Array.isArray(images)
    ? images.map((item, index) => [String(index), item])
    : isRecord(images)
      ? Object.entries(images)
      : []

  const result: LegacyImageModel[] = []
  entries.forEach(([key, value], index) => {
    if (!isRecord(value) || !isSafeImageSource(value.src)) {
      return
    }
    const pos = isRecord(value.default) ? value.default : value
    const width = toPositiveNumber(pos.width ?? value.originWidth, 160)
    const height = toPositiveNumber(pos.height ?? value.originHeight, 120)
    const left = toNonNegativeNumber(pos.left ?? value.fixedLeft, 20 + index * 16)
    const top = toNonNegativeNumber(pos.top ?? value.fixedTop, 20 + index * 16)
    result.push({
      id: key || `image_${index + 1}`,
      src: value.src.trim(),
      width,
      height,
      left,
      top,
    })
  })
  return result
}
