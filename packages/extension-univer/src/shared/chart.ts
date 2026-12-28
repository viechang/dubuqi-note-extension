export type ChartType = 'column' | 'bar' | 'line' | 'pie' | 'area' | 'scatter'

export interface ChartSeries {
  name: string
  values: number[]
}

export interface ChartModel {
  id: string
  type: ChartType
  title: string
  categories: string[]
  series: ChartSeries[]
  width: number
  height: number
  left: number
  top: number
}

export interface CreateChartOptions {
  id: string
  type: ChartType
  title: string
  categories: string[]
  series: ChartSeries[]
  left?: number
  top?: number
  width?: number
  height?: number
  sheetId?: string
}

const CHART_COLORS = ['#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#3ba272', '#fc8452', '#9a60b4']

function isRecord (value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}

function toFiniteNumber (value: unknown, fallback: number): number {
  const num = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(num) ? num : fallback
}

function cellValueToPrimitive (value: unknown): unknown {
  if (isRecord(value)) {
    if (value.v !== undefined && value.v !== null) {
      return value.v
    }
    if (value.m !== undefined && value.m !== null) {
      return value.m
    }
    return ''
  }
  return value
}

function toChartType (value: unknown): ChartType {
  const type = String(value || '').toLowerCase()
  if (type === 'bar') return 'bar'
  if (type === 'line') return 'line'
  if (type === 'pie') return 'pie'
  if (type === 'area') return 'area'
  if (type === 'scatter') return 'scatter'
  return 'column'
}

function parseChartDataMatrix (raw: unknown): { categories: string[], series: ChartSeries[] } {
  if (!Array.isArray(raw)) {
    return { categories: [], series: [] }
  }
  const matrix = raw.map(row => Array.isArray(row) ? row.map(cellValueToPrimitive) : [])
  if (!matrix.length) {
    return { categories: [], series: [] }
  }

  const firstRow = matrix[0] || []
  const hasHeaderRow = matrix.length > 1 && firstRow.length > 1 && firstRow.slice(1).some(value => typeof value === 'string' && value !== '')
  const hasHeaderColumn = matrix.length > 1 && matrix.slice(1).some(row => typeof row[0] === 'string' && row[0] !== '')

  if (!hasHeaderRow && !hasHeaderColumn) {
    const values = matrix.map(row => toFiniteNumber(row[0], 0))
    return {
      categories: values.map((_value, index) => String(index + 1)),
      series: [{ name: 'Series 1', values }],
    }
  }

  const dataRows = hasHeaderRow ? matrix.slice(1) : matrix
  const categories = hasHeaderRow
    ? firstRow.slice(1).map((value, index) => String(value ?? index + 1))
    : dataRows.map((row, index) => String(row[0] ?? index + 1))
  const series = dataRows.map((row, rowIndex) => {
    const name = hasHeaderColumn && hasHeaderRow
      ? String(row[0] ?? `Series ${rowIndex + 1}`)
      : `Series ${rowIndex + 1}`
    const values = (hasHeaderRow ? row.slice(1) : [row[hasHeaderColumn ? 1 : 0]]).map(value => toFiniteNumber(value, 0))
    return { name, values }
  })

  return { categories, series }
}

/** 把旧 Luckysheet chart 条目或运行时简化模型归一化为可渲染的 ChartModel。 */
export function normalizeChart (raw: unknown, index = 0): ChartModel | null {
  if (!isRecord(raw)) {
    return null
  }

  const id = typeof raw.chart_id === 'string' && raw.chart_id
    ? raw.chart_id
    : (typeof raw.id === 'string' && raw.id ? raw.id : `chart_${index + 1}`)

  let type: ChartType = toChartType(raw.chartType || raw.type)
  let title = typeof raw.title === 'string' ? raw.title : ''
  let categories: string[] = []
  let series: ChartSeries[] = []

  const chartOptions = isRecord(raw.chartOptions) ? raw.chartOptions : null
  if (chartOptions) {
    type = toChartType(chartOptions.chartType || chartOptions.chartAllType || raw.type)
    if (isRecord(chartOptions.title) && typeof chartOptions.title.text === 'string') {
      title = chartOptions.title.text
    }
    const parsed = parseChartDataMatrix(chartOptions.chartData)
    categories = parsed.categories
    series = parsed.series
  } else if (Array.isArray(raw.categories) && Array.isArray(raw.series)) {
    categories = raw.categories.map((value, itemIndex) => String(value ?? itemIndex + 1))
    series = raw.series.filter(isRecord).map((item, seriesIndex) => ({
      name: typeof item.name === 'string' ? item.name : `Series ${seriesIndex + 1}`,
      values: Array.isArray(item.values) ? item.values.map(value => toFiniteNumber(value, 0)) : [],
    }))
  }

  if (!title) {
    title = `Chart ${index + 1}`
  }
  if (!series.length) {
    return null
  }

  const width = Math.max(180, toFiniteNumber(raw.width, 400))
  const height = Math.max(140, toFiniteNumber(raw.height, 260))
  const left = Math.max(0, toFiniteNumber(raw.left, 20 + index * 16))
  const top = Math.max(0, toFiniteNumber(raw.top, 40 + index * 16))

  return { id, type, title, categories, series, width, height, left, top }
}

/** 生成可写入旧格式 chart 数组的条目（保留 chartOptions.chartData 结构以便旧实现识别）。 */
export function createLegacyChartEntry (options: CreateChartOptions): Record<string, unknown> {
  const categories = options.categories.length
    ? options.categories
    : Array.from({ length: Math.max(0, ...options.series.map(item => item.values.length)) }, (_value, index) => String(index + 1))
  const headerRow = [
    { v: null, m: '', ct: { fa: 'General', t: 'g' } },
    ...categories.map(label => ({ v: label, m: label, ct: { fa: 'General', t: 'g' } })),
  ]
  const dataRows = options.series.map(item => [
    { v: item.name, m: item.name, ct: { fa: 'General', t: 'g' } },
    ...item.values.map(value => ({ v: value, m: String(value), ct: { fa: 'General', t: 'n' } })),
  ])
  const chartOptions = {
    chart_id: options.id,
    chartAllType: `echarts|${options.type}|default`,
    chartPro: 'echarts',
    chartType: options.type,
    chartStyle: 'default',
    chartData: [headerRow, ...dataRows],
    rangeTxt: '',
    title: { show: true, text: options.title },
  }
  return {
    chart_id: options.id,
    width: options.width ?? 400,
    height: options.height ?? 260,
    left: options.left ?? 20,
    top: options.top ?? 40,
    sheetIndex: options.sheetId || '',
    chartOptions,
  }
}

export function escapeXml (value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function formatNumber (value: number): string {
  if (!Number.isFinite(value)) return '0'
  if (Math.abs(value) >= 1000000) return `${(value / 1000000).toFixed(1)}M`
  if (Math.abs(value) >= 1000) return `${(value / 1000).toFixed(1)}k`
  return String(Math.round(value * 100) / 100)
}

function truncateLabel (value: string, maxLength = 10): string {
  return value.length > maxLength ? `${value.slice(0, maxLength - 1)}…` : value
}

function renderPie (model: ChartModel, width: number, height: number): string {
  const values = model.series[0]?.values || []
  const total = values.reduce((sum, value) => sum + Math.max(0, value), 0)
  const cx = width / 2
  const cy = height / 2
  const radius = Math.max(20, Math.min(width, height) / 2 - 16)
  if (total <= 0) {
    return `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="#e5e7eb" />`
  }
  let angle = -Math.PI / 2
  const slices = values.map((value, index) => {
    const portion = Math.max(0, value) / total
    const start = angle
    const end = angle + portion * Math.PI * 2
    angle = end
    if (portion <= 0) return ''
    if (portion >= 0.9999) {
      return `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="${CHART_COLORS[index % CHART_COLORS.length]}" />`
    }
    const x1 = cx + Math.cos(start) * radius
    const y1 = cy + Math.sin(start) * radius
    const x2 = cx + Math.cos(end) * radius
    const y2 = cy + Math.sin(end) * radius
    const largeArc = portion > 0.5 ? 1 : 0
    return `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${CHART_COLORS[index % CHART_COLORS.length]}" stroke="#fff" stroke-width="1" />`
  }).join('')
  return slices
}

function renderAxes (model: ChartModel, width: number, height: number) {
  const padding = { left: 42, right: 12, top: 12, bottom: 26 }
  const plotWidth = Math.max(10, width - padding.left - padding.right)
  const plotHeight = Math.max(10, height - padding.top - padding.bottom)
  const allValues = model.series.flatMap(item => item.values)
  const rawMax = Math.max(0, ...allValues)
  const rawMin = Math.min(0, ...allValues)
  const max = rawMax === rawMin ? rawMax + 1 : rawMax
  const min = rawMin === rawMax ? rawMin - 1 : rawMin
  const scaleY = (value: number) => padding.top + plotHeight - ((value - min) / (max - min)) * plotHeight
  const baseline = scaleY(0)
  const gridLines = [0, 0.25, 0.5, 0.75, 1].map(ratio => {
    const y = padding.top + plotHeight * ratio
    const value = max - (max - min) * ratio
    return `<line x1="${padding.left}" y1="${y.toFixed(2)}" x2="${width - padding.right}" y2="${y.toFixed(2)}" stroke="#e5e7eb" stroke-width="1" /><text x="${padding.left - 6}" y="${(y + 3).toFixed(2)}" text-anchor="end" font-size="10" fill="#6b7280">${escapeXml(formatNumber(value))}</text>`
  }).join('')
  const categoryCount = Math.max(1, model.categories.length)
  const step = plotWidth / categoryCount
  const labels = model.categories.map((label, index) => {
    const x = padding.left + step * index + step / 2
    return `<text x="${x.toFixed(2)}" y="${(height - 8).toFixed(2)}" text-anchor="middle" font-size="10" fill="#6b7280">${escapeXml(truncateLabel(label))}</text>`
  }).join('')
  return { padding, plotWidth, plotHeight, scaleY, baseline, gridLines, labels, step, max, min }
}

function renderColumnOrBar (model: ChartModel, width: number, height: number, horizontal: boolean): string {
  const axes = renderAxes(model, width, height)
  const { padding, plotWidth, plotHeight, scaleY, baseline, step } = axes
  const seriesCount = Math.max(1, model.series.length)
  const groupWidth = horizontal ? plotHeight / Math.max(1, model.categories.length) : step * 0.8
  const barSize = groupWidth / seriesCount
  const zeroX = padding.left
  const maxValue = Math.max(1, ...model.series.flatMap(item => item.values.map(Math.abs)))

  const bars = model.series.map((item, seriesIndex) => {
    return item.values.map((value, valueIndex) => {
      const color = CHART_COLORS[seriesIndex % CHART_COLORS.length]
      if (horizontal) {
        const y = padding.top + (horizontal ? (plotHeight / Math.max(1, model.categories.length)) * valueIndex : 0) + barSize * seriesIndex
        const barWidth = (Math.abs(value) / maxValue) * plotWidth
        return `<rect x="${zeroX}" y="${y.toFixed(2)}" width="${Math.max(0, barWidth).toFixed(2)}" height="${Math.max(1, barSize - 2).toFixed(2)}" fill="${color}" />`
      }
      const x = padding.left + step * valueIndex + step * 0.1 + barSize * seriesIndex
      const y = scaleY(value)
      const barHeight = Math.abs(baseline - y)
      return `<rect x="${x.toFixed(2)}" y="${Math.min(y, baseline).toFixed(2)}" width="${Math.max(1, barSize - 2).toFixed(2)}" height="${Math.max(0, barHeight).toFixed(2)}" fill="${color}" />`
    }).join('')
  }).join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" height="100%" role="img" aria-label="${escapeXml(model.title)}">${axes.gridLines}${axes.labels}${bars}<line x1="${padding.left}" y1="${baseline.toFixed(2)}" x2="${width - padding.right}" y2="${baseline.toFixed(2)}" stroke="#9ca3af" stroke-width="1" /></svg>`
}

function renderLineOrArea (model: ChartModel, width: number, height: number, area: boolean): string {
  const axes = renderAxes(model, width, height)
  const { padding, step, scaleY, labels, gridLines } = axes
  const paths = model.series.map((item, seriesIndex) => {
    const color = CHART_COLORS[seriesIndex % CHART_COLORS.length]
    const points = item.values.map((value, valueIndex) => ({
      x: padding.left + step * valueIndex + step / 2,
      y: scaleY(value),
    }))
    if (!points.length) return ''
    const line = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`).join(' ')
    const areaPath = area
      ? `<path d="${line} L ${points[points.length - 1].x.toFixed(2)} ${axes.baseline.toFixed(2)} L ${points[0].x.toFixed(2)} ${axes.baseline.toFixed(2)} Z" fill="${color}" fill-opacity="0.25" />`
      : ''
    const dots = points.map(point => `<circle cx="${point.x.toFixed(2)}" cy="${point.y.toFixed(2)}" r="2.5" fill="${color}" />`).join('')
    return `${areaPath}<path d="${line}" fill="none" stroke="${color}" stroke-width="2" />${dots}`
  }).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" height="100%" role="img" aria-label="${escapeXml(model.title)}">${gridLines}${labels}${paths}</svg>`
}

function renderScatter (model: ChartModel, width: number, height: number): string {
  const axes = renderAxes(model, width, height)
  const { padding, step, scaleY, labels, gridLines } = axes
  const dots = model.series.map((item, seriesIndex) => {
    const color = CHART_COLORS[seriesIndex % CHART_COLORS.length]
    return item.values.map((value, valueIndex) => {
      const x = padding.left + step * valueIndex + step / 2
      return `<circle cx="${x.toFixed(2)}" cy="${scaleY(value).toFixed(2)}" r="3.5" fill="${color}" />`
    }).join('')
  }).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" height="100%" role="img" aria-label="${escapeXml(model.title)}">${gridLines}${labels}${dots}</svg>`
}

/** 渲染简单但完整的 SVG 图表（不依赖第三方图表库）。 */
export function renderChartSvg (model: ChartModel): string {
  const width = Math.max(120, Math.round(model.width))
  const height = Math.max(90, Math.round(model.height))
  if (model.type === 'pie') {
    const pie = renderPie(model, width, height)
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" height="100%" role="img" aria-label="${escapeXml(model.title)}">${pie}</svg>`
  }
  if (model.type === 'bar') {
    return renderColumnOrBar(model, width, height, true)
  }
  if (model.type === 'line') {
    return renderLineOrArea(model, width, height, false)
  }
  if (model.type === 'area') {
    return renderLineOrArea(model, width, height, true)
  }
  if (model.type === 'scatter') {
    return renderScatter(model, width, height)
  }
  return renderColumnOrBar(model, width, height, false)
}

/** 从二维选区值构造图表系列（第一行作为分类表头、第一列作为系列名）。 */
export function extractSeriesFromValues (values: unknown[][]): { categories: string[], series: ChartSeries[] } {
  return parseChartDataMatrix(values)
}
