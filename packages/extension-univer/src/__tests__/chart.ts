import { describe, expect, it } from 'vitest'
import {
  createLegacyChartEntry,
  escapeXml,
  extractSeriesFromValues,
  normalizeChart,
  renderChartSvg,
} from '../shared/chart'

function cell (value: unknown) {
  return { v: value, m: String(value ?? '') }
}

describe('Univer chart helpers', () => {
  it('normalizes legacy Luckysheet chart entries with chartData matrix', () => {
    const raw = {
      chart_id: 'chart_1',
      width: 420,
      height: 280,
      left: 30,
      top: 50,
      chartOptions: {
        chartType: 'pie',
        chartData: [
          [null, 'Mon', 'Tue', 'Wed'],
          ['BUS', 320, 302, 301],
          ['UBER', 120, 132, 101],
        ],
        title: { text: 'Trips' },
      },
    }
    const model = normalizeChart(raw)
    expect(model).toEqual({
      id: 'chart_1',
      type: 'pie',
      title: 'Trips',
      categories: ['Mon', 'Tue', 'Wed'],
      series: [
        { name: 'BUS', values: [320, 302, 301] },
        { name: 'UBER', values: [120, 132, 101] },
      ],
      width: 420,
      height: 280,
      left: 30,
      top: 50,
    })
    expect(normalizeChart(null)).toBeNull()
    expect(normalizeChart({ chartOptions: { chartType: 'column', chartData: [] } })).toBeNull()
  })

  it('creates legacy-compatible chart entries and round-trips them', () => {
    const entry = createLegacyChartEntry({
      id: 'chart_new',
      type: 'column',
      title: 'Sales',
      categories: ['Q1', 'Q2'],
      series: [{ name: 'North', values: [10, 20] }],
      left: 12,
      top: 34,
      sheetId: 'Sheet_1',
    })
    expect(entry.chart_id).toBe('chart_new')
    expect(entry.sheetIndex).toBe('Sheet_1')
    const options = entry.chartOptions as Record<string, unknown>
    expect(options.chartType).toBe('column')
    const data = options.chartData as unknown[][]
    expect(data[0].map(item => (item as Record<string, unknown>).v)).toEqual([null, 'Q1', 'Q2'])
    expect(data[1].map(item => (item as Record<string, unknown>).v)).toEqual(['North', 10, 20])

    const model = normalizeChart(entry)
    expect(model).toMatchObject({
      id: 'chart_new',
      type: 'column',
      title: 'Sales',
      categories: ['Q1', 'Q2'],
      series: [{ name: 'North', values: [10, 20] }],
      left: 12,
      top: 34,
    })
  })

  it('supports simplified models and value matrices', () => {
    const model = normalizeChart({
      id: 'simple',
      type: 'bar',
      title: 'Simple',
      categories: ['A', 'B'],
      series: [{ name: 'S', values: [1, 2] }],
    }, 2)
    expect(model?.type).toBe('bar')
    expect(model?.title).toBe('Simple')

    expect(extractSeriesFromValues([
      ['', 'Jan', 'Feb'],
      ['A', 1, 2],
      ['B', 3, 4],
    ])).toEqual({
      categories: ['Jan', 'Feb'],
      series: [
        { name: 'A', values: [1, 2] },
        { name: 'B', values: [3, 4] },
      ],
    })

    expect(extractSeriesFromValues([[5], [6], [7]])).toEqual({
      categories: ['1', '2', '3'],
      series: [{ name: 'Series 1', values: [5, 6, 7] }],
    })
  })

  it('renders SVG for every supported chart type and escapes labels', () => {
    const base = {
      id: 'c1',
      title: '<Title & "Test">',
      categories: ['<A>', 'B'],
      series: [{ name: 'S', values: [1, 2] }],
      width: 300,
      height: 200,
      left: 0,
      top: 0,
    }
    for (const type of ['column', 'bar', 'line', 'area', 'pie', 'scatter'] as const) {
      const svg = renderChartSvg({ ...base, type })
      expect(svg).toContain('<svg')
      expect(svg).toContain('&lt;Title &amp; &quot;Test&quot;&gt;')
      expect(svg).not.toContain('<Title')
    }
    expect(renderChartSvg({ ...base, type: 'column' })).toContain('<rect')
    expect(renderChartSvg({ ...base, type: 'line' })).toContain('<path')
    expect(renderChartSvg({ ...base, type: 'pie' })).toContain('<path')
    expect(renderChartSvg({ ...base, type: 'scatter' })).toContain('<circle')
    expect(escapeXml(`<a href="x">'&`)).toBe('&lt;a href=&quot;x&quot;&gt;&apos;&amp;')
  })
})
