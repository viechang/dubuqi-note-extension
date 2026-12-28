import {
  BooleanNumber,
  BorderStyleTypes,
  CellValueType,
  HorizontalAlign,
  LEGACY_DEFAULT_COLUMNS,
  LEGACY_DEFAULT_COLUMN_WIDTH,
  LEGACY_DEFAULT_ROWS,
  LEGACY_DEFAULT_ROW_HEIGHT,
  UNIVER_ENGINE_VERSION,
  UNIVER_RESOURCE_NAMES,
  VerticalAlign,
  WrapStrategy,
} from './types'
import type {
  LegacySheetExtras,
  LegacyWorkbookOptions,
  LuckysheetBorderSide,
  LuckysheetCell,
  LuckysheetMerge,
  LuckysheetSheet,
  UniverBorderData,
  UniverBorderStyle,
  UniverCellData,
  UniverColumnData,
  UniverFreeze,
  UniverMergeRange,
  UniverRowData,
  UniverStyleData,
  UniverWorkbookSnapshot,
  UniverWorksheetSnapshot,
} from './types'
import { cloneJson, computeLegacyHash, stableStringify } from './hash'
import { createDefaultLegacySheet, createDefaultLegacyWorkbook } from './default-workbook'

const KNOWN_SHEET_FIELDS = new Set([
  'name', 'color', 'status', 'order', 'hide', 'index', 'data', 'celldata', 'config',
  'frozen', 'zoomRatio', 'scrollLeft', 'scrollTop', 'defaultRowHeight', 'defaultColWidth',
  'showGridLines', 'row', 'column', 'luckysheet_conditionformat_save',
  'luckysheet_alternateformat_save', 'dataVerification', 'hyperlink', 'chart', 'images',
  '__univer', '__univerMeta',
])

const KNOWN_CELL_FIELDS = new Set([
  'v', 'm', 'ct', 'f', 'bg', 'fc', 'bl', 'it', 'ff', 'fs', 'ht', 'vt', 'tb', 'tr',
  'un', 'st', 'mc', 'bd', 'qp',
])

const MANAGED_CONFIG_FIELDS = new Set([
  'merge', 'rowlen', 'columnlen', 'rowhidden', 'colhidden', 'borderInfo',
])

const LEGACY_FONT_ARRAY = [
  'Times New Roman',
  'Arial',
  'Tahoma',
  'Verdana',
  '微软雅黑',
  '宋体',
  '黑体',
  '楷体',
  '仿宋',
  '新宋体',
  '华文新魏',
  '华文行楷',
  '华文隶书',
]

function normalizeLegacyFontFamily (value: unknown): string | undefined {
  if (typeof value === 'number' && Number.isInteger(value)) {
    return LEGACY_FONT_ARRAY[value]
  }
  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (/^\d+$/.test(trimmed)) {
      return LEGACY_FONT_ARRAY[Number(trimmed)]
    }
    return trimmed || undefined
  }
  return undefined
}

export interface LegacyToUniverResult {
  snapshot: UniverWorkbookSnapshot
  legacySheets: LuckysheetSheet[]
  legacyHash: string
  activeSheetId: string
  sheetIdByLegacyIndex: Record<string, string>
}

export interface UniverToLegacyResult {
  legacySheets: LuckysheetSheet[]
  snapshot: UniverWorkbookSnapshot
  legacyHash: string
}

function isObject (value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}

function toFiniteNumber (value: unknown, fallback = 0): number {
  const num = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(num) ? num : fallback
}

function normalizeColor (value: unknown): string | null {
  if (typeof value !== 'string') {
    return null
  }
  const color = value.trim()
  return color || null
}

function parseBorderStyle (value: unknown): number {
  const style = Math.trunc(toFiniteNumber(value, 0))
  if (style <= 0 || style > 13) {
    return 0
  }
  return style
}

function sideToUniverBorder (side: LuckysheetBorderSide | null | undefined): UniverBorderStyle | null {
  if (!side || typeof side !== 'object') {
    return null
  }
  const style = parseBorderStyle(side.style)
  if (!style) {
    return null
  }
  return {
    s: style,
    cl: { rgb: normalizeColor(side.color) || '#000000' },
  }
}

function sideToLegacyBorder (side: UniverBorderStyle | null | undefined): LuckysheetBorderSide | null {
  if (!side || typeof side !== 'object') {
    return null
  }
  const style = parseBorderStyle(side.s)
  if (!style) {
    return null
  }
  return {
    style,
    color: normalizeColor(side.cl?.rgb) || '#000000',
  }
}

function legacyHorizontalToUniver (value: unknown): number | undefined {
  if (value === undefined || value === null || value === '') {
    return undefined
  }
  switch (Number(value)) {
    case 0: return HorizontalAlign.CENTER
    case 1: return HorizontalAlign.LEFT
    case 2: return HorizontalAlign.RIGHT
    case 3: return HorizontalAlign.JUSTIFIED
    case 4: return HorizontalAlign.DISTRIBUTED
    default: return undefined
  }
}

function univerHorizontalToLegacy (value: unknown): number | undefined {
  switch (Number(value)) {
    case HorizontalAlign.LEFT: return 1
    case HorizontalAlign.CENTER: return 0
    case HorizontalAlign.RIGHT: return 2
    case HorizontalAlign.JUSTIFIED: return 3
    case HorizontalAlign.BOTH: return 3
    case HorizontalAlign.DISTRIBUTED: return 4
    default: return undefined
  }
}

function legacyVerticalToUniver (value: unknown): number | undefined {
  if (value === undefined || value === null || value === '') {
    return undefined
  }
  switch (Number(value)) {
    case 0: return VerticalAlign.MIDDLE
    case 1: return VerticalAlign.TOP
    case 2: return VerticalAlign.BOTTOM
    default: return undefined
  }
}

function univerVerticalToLegacy (value: unknown): number | undefined {
  switch (Number(value)) {
    case VerticalAlign.TOP: return 1
    case VerticalAlign.MIDDLE: return 0
    case VerticalAlign.BOTTOM: return 2
    default: return undefined
  }
}

function legacyWrapToUniver (value: unknown): number | undefined {
  if (value === undefined || value === null || value === '') {
    return undefined
  }
  switch (Number(value)) {
    case 0: return WrapStrategy.OVERFLOW
    case 1: return WrapStrategy.WRAP
    case 2: return WrapStrategy.CLIP
    default: return undefined
  }
}

function univerWrapToLegacy (value: unknown): number | undefined {
  switch (Number(value)) {
    case WrapStrategy.OVERFLOW: return 0
    case WrapStrategy.WRAP: return 1
    case WrapStrategy.CLIP: return 2
    default: return undefined
  }
}

function normalizeLegacySheets (input: unknown): LuckysheetSheet[] {
  if (!Array.isArray(input)) {
    return createDefaultLegacyWorkbook()
  }

  const sheets = input
    .filter(item => isObject(item))
    .map((item, index) => ({
      ...item,
      name: typeof item.name === 'string' && item.name.trim() ? item.name : `Sheet${index + 1}`,
      order: toFiniteNumber(item.order, index),
    })) as LuckysheetSheet[]

  if (!sheets.length) {
    return createDefaultLegacyWorkbook()
  }

  return sheets
}

function sortLegacySheets (sheets: LuckysheetSheet[]): LuckysheetSheet[] {
  return sheets
    .map((sheet, index) => ({ sheet, index, order: toFiniteNumber(sheet.order, index) }))
    .sort((a, b) => (a.order - b.order) || (a.index - b.index))
    .map(item => item.sheet)
}

function allocateSheetIds (sheets: LuckysheetSheet[]): Array<{ sheet: LuckysheetSheet, id: string }> {
  const used = new Set<string>()
  return sheets.map((sheet, index) => {
    const raw = sheet.index !== undefined && sheet.index !== null ? String(sheet.index).trim() : ''
    let id = raw && !used.has(raw) ? raw : `Sheet_${index + 1}`
    let suffix = 1
    while (used.has(id)) {
      id = `Sheet_${index + 1}_${suffix++}`
    }
    used.add(id)
    return { sheet, id }
  })
}

function collectLegacyCells (sheet: LuckysheetSheet): Map<string, { r: number, c: number, v: LuckysheetCell }> {
  const cells = new Map<string, { r: number, c: number, v: LuckysheetCell }>()
  const add = (r: unknown, c: unknown, value: unknown) => {
    const row = Math.trunc(toFiniteNumber(r, -1))
    const col = Math.trunc(toFiniteNumber(c, -1))
    if (row < 0 || col < 0) {
      return
    }
    if (value === null || value === undefined) {
      cells.delete(`${row}_${col}`)
      return
    }
    const cell: LuckysheetCell = typeof value === 'object' ? value as LuckysheetCell : { v: value }
    cells.set(`${row}_${col}`, { r: row, c: col, v: cell })
  }

  if (Array.isArray(sheet.celldata) && sheet.celldata.length > 0) {
    sheet.celldata.forEach(item => {
      if (isObject(item)) {
        add(item.r, item.c, item.v)
      }
    })
  } else if (Array.isArray(sheet.data)) {
    sheet.data.forEach((row, r) => {
      if (!Array.isArray(row)) {
        return
      }
      row.forEach((value, c) => {
        if (value !== null && value !== undefined) {
          add(r, c, value)
        }
      })
    })
  }

  return cells
}

function normalizeMerge (raw: unknown): LuckysheetMerge | null {
  if (!isObject(raw)) {
    return null
  }
  const r = Math.trunc(toFiniteNumber(raw.r, -1))
  const c = Math.trunc(toFiniteNumber(raw.c, -1))
  const rs = Math.trunc(toFiniteNumber(raw.rs, 1))
  const cs = Math.trunc(toFiniteNumber(raw.cs, 1))
  if (r < 0 || c < 0 || rs < 1 || cs < 1 || (rs === 1 && cs === 1)) {
    return null
  }
  return { r, c, rs, cs }
}

function collectLegacyMerges (sheet: LuckysheetSheet, cells: Map<string, { r: number, c: number, v: LuckysheetCell }>): LuckysheetMerge[] {
  const merges = new Map<string, LuckysheetMerge>()
  const configMerge = isObject(sheet.config?.merge) ? sheet.config!.merge! : {}
  Object.values(configMerge).forEach(raw => {
    const merge = normalizeMerge(raw)
    if (merge) {
      merges.set(`${merge.r}_${merge.c}`, merge)
    }
  })
  cells.forEach(({ r, c, v }) => {
    if (isObject(v.mc) && (toFiniteNumber(v.mc.rs, 1) > 1 || toFiniteNumber(v.mc.cs, 1) > 1)) {
      const merge = normalizeMerge({ r: v.mc.r ?? r, c: v.mc.c ?? c, rs: v.mc.rs, cs: v.mc.cs })
      if (merge) {
        merges.set(`${merge.r}_${merge.c}`, merge)
      }
    }
  })
  return Array.from(merges.values())
}

function collectLegacyBorders (sheet: LuckysheetSheet, cells: Map<string, { r: number, c: number, v: LuckysheetCell }>) {
  const borders = new Map<string, Record<string, LuckysheetBorderSide | null>>()
  const ensure = (key: string) => {
    let entry = borders.get(key)
    if (!entry) {
      entry = {}
      borders.set(key, entry)
    }
    return entry
  }
  const setSide = (key: string, side: 'l' | 'r' | 't' | 'b', value: LuckysheetBorderSide | null | undefined) => {
    if (!value || typeof value !== 'object') {
      return
    }
    const style = parseBorderStyle(value.style)
    if (!style) {
      ensure(key)[side] = null
      return
    }
    ensure(key)[side] = { style, color: normalizeColor(value.color) || '#000000' }
  }
  const applyAll = (key: string, sides: Array<'l' | 'r' | 't' | 'b'>, side: LuckysheetBorderSide) => {
    const entry = ensure(key)
    sides.forEach(item => {
      entry[item] = { ...side }
    })
  }

  const borderInfo = sheet.config?.borderInfo
  if (Array.isArray(borderInfo)) {
    borderInfo.forEach(item => {
      if (!isObject(item)) {
        return
      }
      if (item.rangeType === 'cell' && isObject(item.value)) {
        const r = Math.trunc(toFiniteNumber(item.value.row_index, -1))
        const c = Math.trunc(toFiniteNumber(item.value.col_index, -1))
        if (r < 0 || c < 0) {
          return
        }
        const key = `${r}_${c}`
        setSide(key, 'l', item.value.l)
        setSide(key, 'r', item.value.r)
        setSide(key, 't', item.value.t)
        setSide(key, 'b', item.value.b)
      } else if (item.rangeType === 'range' && Array.isArray(item.range)) {
        const side: LuckysheetBorderSide = {
          style: parseBorderStyle(item.style) || BorderStyleTypes.THIN,
          color: normalizeColor(item.color) || '#000000',
        }
        const borderType = String(item.borderType || '')
        item.range.forEach((range: unknown) => {
          if (!isObject(range) || !Array.isArray(range.row) || !Array.isArray(range.column)) {
            return
          }
          const r1 = Math.max(0, Math.trunc(toFiniteNumber(range.row[0], 0)))
          const r2 = Math.max(r1, Math.trunc(toFiniteNumber(range.row[1], r1)))
          const c1 = Math.max(0, Math.trunc(toFiniteNumber(range.column[0], 0)))
          const c2 = Math.max(c1, Math.trunc(toFiniteNumber(range.column[1], c1)))
          if (borderType === 'border-none') {
            for (let r = r1; r <= r2; r++) {
              for (let c = c1; c <= c2; c++) {
                const entry = ensure(`${r}_${c}`)
                entry.l = null
                entry.r = null
                entry.t = null
                entry.b = null
              }
            }
            return
          }
          if (borderType === 'border-left') {
            for (let r = r1; r <= r2; r++) setSide(`${r}_${c1}`, 'l', side)
            return
          }
          if (borderType === 'border-right') {
            for (let r = r1; r <= r2; r++) setSide(`${r}_${c2}`, 'r', side)
            return
          }
          if (borderType === 'border-top') {
            for (let c = c1; c <= c2; c++) setSide(`${r1}_${c}`, 't', side)
            return
          }
          if (borderType === 'border-bottom') {
            for (let c = c1; c <= c2; c++) setSide(`${r2}_${c}`, 'b', side)
            return
          }
          if (borderType === 'border-all' || borderType === 'border-inside' || borderType === 'border-outside' ||
            borderType === 'border-horizontal' || borderType === 'border-vertical') {
            for (let r = r1; r <= r2; r++) {
              for (let c = c1; c <= c2; c++) {
                const key = `${r}_${c}`
                if (borderType === 'border-all') {
                  applyAll(key, ['l', 'r', 't', 'b'], side)
                } else if (borderType === 'border-outside') {
                  if (r === r1) setSide(key, 't', side)
                  if (r === r2) setSide(key, 'b', side)
                  if (c === c1) setSide(key, 'l', side)
                  if (c === c2) setSide(key, 'r', side)
                } else {
                  if (borderType === 'border-inside' || borderType === 'border-horizontal') {
                    if (r > r1) setSide(key, 't', side)
                    if (r < r2) setSide(key, 'b', side)
                  }
                  if (borderType === 'border-inside' || borderType === 'border-vertical') {
                    if (c > c1) setSide(key, 'l', side)
                    if (c < c2) setSide(key, 'r', side)
                  }
                }
              }
            }
          }
        })
      }
    })
  }

  // 部分文件把边框直接写在单元格的 bd 字段上。
  cells.forEach(({ r, c, v }) => {
    if (!isObject(v.bd)) {
      return
    }
    const bd = v.bd
    const source = (isObject(bd.border) ? bd.border : bd) as Record<string, unknown>
    const key = `${r}_${c}`
    setSide(key, 't', source.t as LuckysheetBorderSide | null | undefined)
    setSide(key, 'r', source.r as LuckysheetBorderSide | null | undefined)
    setSide(key, 'b', source.b as LuckysheetBorderSide | null | undefined)
    setSide(key, 'l', source.l as LuckysheetBorderSide | null | undefined)
  })

  return borders
}

function normalizeFormula (formula: unknown): string | null {
  if (typeof formula !== 'string') {
    return null
  }
  const value = formula.trim()
  if (!value) {
    return null
  }
  return value.startsWith('=') ? value : `=${value}`
}

interface StyleRegistry {
  ids: Map<string, string>
  styles: Record<string, UniverStyleData>
}

function legacyCellToUniver (
  cell: LuckysheetCell,
  styleRegistry: StyleRegistry,
  borderSides: Record<string, LuckysheetBorderSide | null> | undefined,
  row: number,
  col: number,
): UniverCellData | null {
  const style: UniverStyleData = {}
  const bg = normalizeColor(cell.bg)
  if (bg) {
    style.bg = { rgb: bg }
  }
  const fc = normalizeColor(cell.fc)
  if (fc) {
    style.cl = { rgb: fc }
  }
  if (toFiniteNumber(cell.bl, 0) === 1) {
    style.bl = BooleanNumber.TRUE
  }
  if (toFiniteNumber(cell.it, 0) === 1) {
    style.it = BooleanNumber.TRUE
  }
  const fontFamily = normalizeLegacyFontFamily(cell.ff)
  if (fontFamily) {
    style.ff = fontFamily
  }
  const fontSize = toFiniteNumber(cell.fs, 0)
  if (fontSize > 0) {
    // Luckysheet 与 Univer 的 fs 都以 pt 为单位，直接 1:1 映射。
    style.fs = fontSize
  }
  const ht = legacyHorizontalToUniver(cell.ht)
  if (ht !== undefined) {
    style.ht = ht
  }
  const vt = legacyVerticalToUniver(cell.vt)
  if (vt !== undefined) {
    style.vt = vt
  }
  const tb = legacyWrapToUniver(cell.tb)
  if (tb !== undefined) {
    style.tb = tb
  }
  if (toFiniteNumber(cell.un, 0) === 1) {
    style.ul = { s: BooleanNumber.TRUE }
  }
  if (toFiniteNumber(cell.st, 0) === 1) {
    style.st = { s: BooleanNumber.TRUE }
  }
  if (isObject(cell.tr)) {
    const tr = cell.tr as { a?: unknown, v?: unknown }
    const angle = toFiniteNumber(tr.a, NaN)
    if (Number.isFinite(angle)) {
      const rotation: { a: number, v?: number } = { a: angle }
      if (tr.v !== undefined) {
        rotation.v = toFiniteNumber(tr.v, 0) ? BooleanNumber.TRUE : BooleanNumber.FALSE
      }
      style.tr = rotation
    }
  }

  const format = typeof cell.ct?.fa === 'string' ? cell.ct!.fa.trim() : ''
  if (format && format !== 'General' && format !== '@') {
    style.n = { pattern: format }
  }

  const bd: UniverBorderData = {}
  if (borderSides) {
    const l = sideToUniverBorder(borderSides.l)
    const r = sideToUniverBorder(borderSides.r)
    const t = sideToUniverBorder(borderSides.t)
    const b = sideToUniverBorder(borderSides.b)
    if (l) bd.l = l
    if (r) bd.r = r
    if (t) bd.t = t
    if (b) bd.b = b
  }
  if (Object.keys(bd).length > 0) {
    style.bd = bd
  }

  let styleId: string | undefined
  if (Object.keys(style).length > 0) {
    const styleKey = stableStringify(style)
    styleId = styleRegistry.ids.get(styleKey)
    if (!styleId) {
      styleId = `s${styleRegistry.ids.size + 1}`
      styleRegistry.ids.set(styleKey, styleId)
      styleRegistry.styles[styleId] = style
    }
  }

  const out: UniverCellData = {}
  const formula = normalizeFormula(cell.f)
  if (formula) {
    out.f = formula
  }

  const isInlineStr = cell.ct?.t === 'inlineStr' && Array.isArray(cell.ct?.s)
  const inlineText = isInlineStr
    ? cell.ct!.s!.map(item => (isObject(item) && item.v !== undefined && item.v !== null ? String(item.v) : '')).join('')
    : ''
  const hasValue = isInlineStr || (cell.v !== undefined && cell.v !== null)
  if (isInlineStr) {
    out.v = inlineText
  } else if (hasValue) {
    out.v = cell.v as string | number | boolean | null | undefined
  }

  const ctType = typeof cell.ct?.t === 'string' ? cell.ct!.t : ''
  let valueType: number | undefined
  if (isInlineStr || ctType === 'inlineStr') {
    valueType = CellValueType.STRING
  } else if (format === '@' || toFiniteNumber(cell.qp, 0) === 1) {
    valueType = CellValueType.FORCE_STRING
  } else if (ctType === 'n' || ctType === 'd') {
    valueType = CellValueType.NUMBER
  } else if (ctType === 'b') {
    valueType = CellValueType.BOOLEAN
  } else if (ctType === 's') {
    valueType = CellValueType.STRING
  } else if (hasValue) {
    if (typeof cell.v === 'number') {
      valueType = CellValueType.NUMBER
    } else if (typeof cell.v === 'boolean') {
      valueType = CellValueType.BOOLEAN
    } else {
      valueType = CellValueType.STRING
    }
  } else if (formula) {
    valueType = CellValueType.NUMBER
  }
  if (valueType !== undefined) {
    out.t = valueType
  }
  if (styleId) {
    out.s = styleId
  }

  const extra: Record<string, unknown> = {}
  Object.keys(cell).forEach(key => {
    if (!KNOWN_CELL_FIELDS.has(key)) {
      extra[key] = cell[key]
    }
  })
  const customPayload: Record<string, unknown> = {}
  if (Object.keys(extra).length > 0) {
    customPayload.extra = extra
  }
  if (isInlineStr) {
    customPayload.inlineStr = { text: inlineText, ct: cloneJson(cell.ct) }
  }
  if (Object.keys(customPayload).length > 0) {
    out.custom = { __ynLegacy: customPayload }
  }

  if (!out.f && !hasValue && !styleId && Object.keys(extra).length === 0 && !isInlineStr) {
    return null
  }

  return out
}

function legacyFrozenToUniver (frozen: LuckysheetSheet['frozen']): UniverFreeze {
  const empty: UniverFreeze = { xSplit: 0, ySplit: 0, startRow: -1, startColumn: -1 }
  if (!isObject(frozen) || !frozen.type || frozen.type === 'cancel') {
    return empty
  }
  const rowFocus = toFiniteNumber(frozen.range?.row_focus, 0)
  const colFocus = toFiniteNumber(frozen.range?.column_focus, 0)
  let xSplit = 0
  let ySplit = 0
  switch (frozen.type) {
    case 'row': ySplit = 1; break
    case 'column': xSplit = 1; break
    case 'both': xSplit = 1; ySplit = 1; break
    case 'rangeRow': ySplit = Math.max(0, rowFocus + 1); break
    case 'rangeColumn': xSplit = Math.max(0, colFocus + 1); break
    case 'rangeBoth':
      xSplit = Math.max(0, colFocus + 1)
      ySplit = Math.max(0, rowFocus + 1)
      break
    default: break
  }
  if (xSplit === 0 && ySplit === 0) {
    return empty
  }
  return {
    xSplit,
    ySplit,
    startRow: ySplit,
    startColumn: xSplit,
  }
}

function univerFrozenToLegacy (freeze: UniverFreeze | undefined): LuckysheetSheet['frozen'] | undefined {
  if (!freeze) {
    return undefined
  }
  const xSplit = Math.max(0, Math.trunc(toFiniteNumber(freeze.xSplit, 0)))
  const ySplit = Math.max(0, Math.trunc(toFiniteNumber(freeze.ySplit, 0)))
  if (xSplit === 0 && ySplit === 0) {
    return undefined
  }
  if (xSplit > 0 && ySplit > 0) {
    if (xSplit === 1 && ySplit === 1) {
      return { type: 'both' }
    }
    return { type: 'rangeBoth', range: { row_focus: ySplit - 1, column_focus: xSplit - 1 } }
  }
  if (ySplit > 0) {
    if (ySplit === 1) {
      return { type: 'row' }
    }
    return { type: 'rangeRow', range: { row_focus: ySplit - 1, column_focus: 0 } }
  }
  if (xSplit === 1) {
    return { type: 'column' }
  }
  return { type: 'rangeColumn', range: { row_focus: 0, column_focus: xSplit - 1 } }
}

function buildSheetCustom (sheet: LuckysheetSheet, dataRows: number, dataCols: number, active: boolean) {
  const extra: Record<string, unknown> = {}
  Object.keys(sheet).forEach(key => {
    if (!KNOWN_SHEET_FIELDS.has(key)) {
      extra[key] = sheet[key]
    }
  })
  const configExtra: Record<string, unknown> = {}
  if (isObject(sheet.config)) {
    Object.keys(sheet.config).forEach(key => {
      if (!MANAGED_CONFIG_FIELDS.has(key)) {
        configExtra[key] = sheet.config![key]
      }
    })
  }
  return {
    version: 1,
    active,
    dataRows,
    dataCols,
    extra,
    configExtra,
    original: {
      hyperlink: cloneJson(sheet.hyperlink),
      dataVerification: cloneJson(sheet.dataVerification),
      luckysheet_conditionformat_save: cloneJson(sheet.luckysheet_conditionformat_save),
      luckysheet_alternateformat_save: cloneJson(sheet.luckysheet_alternateformat_save),
      chart: cloneJson(sheet.chart),
      images: cloneJson(sheet.images),
    },
  }
}

/** 将旧格式（Luckysheet 兼容）工作簿数组转换为 Univer 工作簿快照。 */
export function legacyToUniverSnapshot (
  input: unknown,
  options: Pick<LegacyWorkbookOptions, 'locale' | 'workbookId' | 'workbookName' | 'defaultRowHeight' | 'defaultColumnWidth' | 'activeSheetId'> = {},
): LegacyToUniverResult {
  const normalized = normalizeLegacySheets(input)
  const legacySheets = sortLegacySheets(normalized)
  const allocated = allocateSheetIds(legacySheets)
  const styleRegistry: StyleRegistry = { ids: new Map(), styles: {} }
  const sheets: Record<string, UniverWorksheetSnapshot> = {}
  const sheetOrder: string[] = []
  const sheetIdByLegacyIndex: Record<string, string> = {}
  let activeSheetId = ''

  allocated.forEach(({ sheet, id }, index) => {
    const cells = collectLegacyCells(sheet)
    const borders = collectLegacyBorders(sheet, cells)
    const merges = collectLegacyMerges(sheet, cells)
    const cellData: Record<string, Record<string, UniverCellData>> = {}
    let maxRow = -1
    let maxCol = -1

    cells.forEach(({ r, c, v }) => {
      maxRow = Math.max(maxRow, r)
      maxCol = Math.max(maxCol, c)
      const converted = legacyCellToUniver(v, styleRegistry, borders.get(`${r}_${c}`), r, c)
      if (!converted) {
        return
      }
      if (!cellData[r]) {
        cellData[r] = {}
      }
      cellData[r][c] = converted
    })

    // 旧格式的边框可以画在空白单元格上，需要为这些位置补一个仅含样式的空单元格。
    borders.forEach((_sides, key) => {
      if (cells.has(key)) {
        return
      }
      const [r, c] = key.split('_').map(item => Math.trunc(toFiniteNumber(item, -1)))
      if (r < 0 || c < 0) {
        return
      }
      const converted = legacyCellToUniver({}, styleRegistry, _sides, r, c)
      if (converted) {
        if (!cellData[r]) {
          cellData[r] = {}
        }
        cellData[r][c] = converted
        maxRow = Math.max(maxRow, r)
        maxCol = Math.max(maxCol, c)
      }
    })

    const mergeData: UniverMergeRange[] = merges.map(merge => {
      maxRow = Math.max(maxRow, merge.r + merge.rs - 1)
      maxCol = Math.max(maxCol, merge.c + merge.cs - 1)
      return {
        startRow: merge.r,
        startColumn: merge.c,
        endRow: merge.r + merge.rs - 1,
        endColumn: merge.c + merge.cs - 1,
      }
    })

    const rowData: Record<string, UniverRowData> = {}
    const columnData: Record<string, UniverColumnData> = {}
    const config = isObject(sheet.config) ? sheet.config! : {}

    if (isObject(config.rowlen)) {
      Object.keys(config.rowlen).forEach(key => {
        const row = Math.trunc(toFiniteNumber(key, -1))
        const height = toFiniteNumber(config.rowlen![key], NaN)
        if (row >= 0 && Number.isFinite(height) && height > 0) {
          rowData[row] = { ...(rowData[row] || {}), h: height }
          maxRow = Math.max(maxRow, row)
        }
      })
    }
    if (isObject(config.rowhidden)) {
      Object.keys(config.rowhidden).forEach(key => {
        const row = Math.trunc(toFiniteNumber(key, -1))
        if (row >= 0 && config.rowhidden![key] !== null && config.rowhidden![key] !== undefined) {
          rowData[row] = { ...(rowData[row] || {}), hd: BooleanNumber.TRUE }
          maxRow = Math.max(maxRow, row)
        }
      })
    }
    if (isObject(config.columnlen)) {
      Object.keys(config.columnlen).forEach(key => {
        const col = Math.trunc(toFiniteNumber(key, -1))
        const width = toFiniteNumber(config.columnlen![key], NaN)
        if (col >= 0 && Number.isFinite(width) && width > 0) {
          columnData[col] = { ...(columnData[col] || {}), w: width }
          maxCol = Math.max(maxCol, col)
        }
      })
    }
    if (isObject(config.colhidden)) {
      Object.keys(config.colhidden).forEach(key => {
        const col = Math.trunc(toFiniteNumber(key, -1))
        if (col >= 0 && config.colhidden![key] !== null && config.colhidden![key] !== undefined) {
          columnData[col] = { ...(columnData[col] || {}), hd: BooleanNumber.TRUE }
          maxCol = Math.max(maxCol, col)
        }
      })
    }

    const rowCount = Math.max(1000, maxRow + 1)
    const columnCount = Math.max(20, maxCol + 1)
    const defaultRowHeight = toFiniteNumber(sheet.defaultRowHeight, toFiniteNumber(options.defaultRowHeight, LEGACY_DEFAULT_ROW_HEIGHT)) || LEGACY_DEFAULT_ROW_HEIGHT
    const defaultColumnWidth = toFiniteNumber(sheet.defaultColWidth, toFiniteNumber(options.defaultColumnWidth, LEGACY_DEFAULT_COLUMN_WIDTH)) || LEGACY_DEFAULT_COLUMN_WIDTH
    const hidden = toFiniteNumber(sheet.hide, 0) === 1
    const isActive = options.activeSheetId
      ? id === options.activeSheetId
      : (String(sheet.status) === '1' && !activeSheetId && !hidden)
    if (isActive) {
      activeSheetId = id
    }

    const dataRows = Array.isArray(sheet.data) ? sheet.data.length : 0
    const dataCols = Array.isArray(sheet.data) && Array.isArray(sheet.data[0]) ? sheet.data[0].length : 0
    const custom = buildSheetCustom(sheet, dataRows, dataCols, isActive)

    const snapshotSheet: UniverWorksheetSnapshot = {
      id,
      name: sheet.name || `Sheet${index + 1}`,
      tabColor: typeof sheet.color === 'string' ? sheet.color : '',
      hidden: hidden ? 1 : 0,
      freeze: legacyFrozenToUniver(sheet.frozen),
      rowCount,
      columnCount,
      zoomRatio: toFiniteNumber(sheet.zoomRatio, 1) || 1,
      scrollTop: toFiniteNumber(sheet.scrollTop, 0),
      scrollLeft: toFiniteNumber(sheet.scrollLeft, 0),
      defaultColumnWidth,
      defaultRowHeight,
      mergeData,
      cellData,
      rowData,
      columnData,
      rowHeader: { width: 46, hidden: 0 },
      columnHeader: { height: 20, hidden: 0 },
      showGridlines: sheet.showGridLines === 0 || sheet.showGridLines === false ? 0 : 1,
      rightToLeft: 0,
      custom: { __ynLegacy: custom },
    }

    sheets[id] = snapshotSheet
    sheetOrder.push(id)
    if (sheet.index !== undefined && sheet.index !== null) {
      sheetIdByLegacyIndex[String(sheet.index)] = id
    }
  })

  if (!activeSheetId && sheetOrder.length > 0) {
    activeSheetId = sheetOrder.find(id => !sheets[id].hidden) || sheetOrder[0]
    const custom = sheets[activeSheetId].custom as { __ynLegacy?: { active?: boolean } } | undefined
    if (custom?.__ynLegacy) {
      custom.__ynLegacy.active = true
    }
  }

  const snapshot: UniverWorkbookSnapshot = {
    id: options.workbookId || 'yn-univer-workbook',
    name: options.workbookName || 'Univer Workbook',
    appVersion: UNIVER_ENGINE_VERSION,
    locale: options.locale || 'en-US',
    styles: styleRegistry.styles,
    sheetOrder,
    sheets,
    resources: [],
    custom: {
      __ynLegacy: {
        version: 1,
        activeSheetId,
      },
    },
  }

  return {
    snapshot,
    legacySheets,
    legacyHash: computeLegacyHash(legacySheets),
    activeSheetId,
    sheetIdByLegacyIndex,
  }
}

function resolveCellStyle (snapshot: UniverWorkbookSnapshot, cell: UniverCellData): UniverStyleData {
  if (!cell.s) {
    return {}
  }
  if (typeof cell.s === 'string') {
    return snapshot.styles?.[cell.s] || {}
  }
  return cell.s as UniverStyleData
}

function extractPlainTextFromDocument (doc: unknown): string | null {
  if (!isObject(doc)) {
    return null
  }
  const body = isObject(doc.body) ? doc.body : null
  const stream = body?.dataStream
  if (typeof stream !== 'string') {
    return null
  }
  return stream.replace(/\r/g, '').replace(/\n+$/g, '')
}

function isDateFormat (pattern: string): boolean {
  return /(^|[^a-z])(yy+|mm|dd|hh|ss|am\/pm)([^a-z]|$)/i.test(pattern) && !/^0+(\.0+)?%?$/.test(pattern)
}

function formatLegacyValue (value: unknown, pattern: string): string {
  if (value === null || value === undefined) {
    return ''
  }
  if (typeof value === 'boolean') {
    return value ? 'TRUE' : 'FALSE'
  }
  if (typeof value === 'number' && pattern && isDateFormat(pattern)) {
    // 旧格式使用 Excel 1900 日期序列号；这里只生成可读缓存，精确格式仍由 Univer 负责。
    const utc = Math.round((value - 25569) * 86400000)
    const date = new Date(utc)
    if (!Number.isNaN(date.getTime())) {
      const pad = (n: number) => String(n).padStart(2, '0')
      return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`
    }
  }
  return String(value)
}

function styleToLegacyFields (style: UniverStyleData, borderCollector: (side: 'l' | 'r' | 't' | 'b', value: LuckysheetBorderSide) => void) {
  const cell: LuckysheetCell = {}
  const bg = normalizeColor(style.bg?.rgb)
  if (bg) {
    cell.bg = bg
  }
  const fc = normalizeColor(style.cl?.rgb)
  if (fc) {
    cell.fc = fc
  }
  if (toFiniteNumber(style.bl, 0) === 1) {
    cell.bl = 1
  }
  if (toFiniteNumber(style.it, 0) === 1) {
    cell.it = 1
  }
  if (typeof style.ff === 'string' && style.ff) {
    cell.ff = style.ff
  }
  const fontSize = toFiniteNumber(style.fs, 0)
  if (fontSize > 0) {
    cell.fs = fontSize
  }
  const ht = univerHorizontalToLegacy(style.ht)
  if (ht !== undefined) {
    cell.ht = ht
  }
  const vt = univerVerticalToLegacy(style.vt)
  if (vt !== undefined) {
    cell.vt = vt
  }
  const tb = univerWrapToLegacy(style.tb)
  if (tb !== undefined) {
    cell.tb = tb
  }
  if (toFiniteNumber(style.ul?.s, 0) === 1) {
    cell.un = 1
  }
  if (toFiniteNumber(style.st?.s, 0) === 1) {
    cell.st = 1
  }
  if (isObject(style.tr) && Number.isFinite(toFiniteNumber(style.tr?.a, NaN))) {
    cell.tr = {
      a: toFiniteNumber(style.tr!.a, 0),
      ...(style.tr!.v !== undefined ? { v: toFiniteNumber(style.tr!.v, 0) } : {}),
    }
  }
  if (isObject(style.bd)) {
    const sides: Array<'l' | 'r' | 't' | 'b'> = ['l', 'r', 't', 'b']
    sides.forEach(side => {
      const converted = sideToLegacyBorder(style.bd![side] as UniverBorderStyle | null | undefined)
      if (converted) {
        borderCollector(side, converted)
      }
    })
  }
  return cell
}

function getLegacyTypeChar (cell: UniverCellData, style: UniverStyleData, value: unknown): { fa: string, t: string } {
  const pattern = typeof style.n?.pattern === 'string' && style.n.pattern ? style.n.pattern : ''
  if (cell.t === CellValueType.FORCE_STRING || pattern === '@') {
    return { fa: pattern || '@', t: 's' }
  }
  if (cell.t === CellValueType.BOOLEAN || typeof value === 'boolean') {
    return { fa: pattern || 'General', t: 'b' }
  }
  if (cell.t === CellValueType.NUMBER || typeof value === 'number') {
    return { fa: pattern || 'General', t: pattern && isDateFormat(pattern) ? 'd' : 'n' }
  }
  return { fa: pattern || 'General', t: 'g' }
}

function extractHyperlinkFromCell (cell: UniverCellData, sheetNameById: Record<string, string>): { linkType: string, linkAddress: string, linkTooltip: string } | null {
  const doc = isObject(cell.p) ? cell.p : null
  const body = doc && isObject(doc.body) ? doc.body : null
  const ranges = body && Array.isArray(body.customRanges) ? body.customRanges : null
  if (!ranges) {
    return null
  }
  const linkRange = ranges.find(item => {
    if (!isObject(item)) return false
    const properties = isObject(item.properties) ? item.properties : null
    return !!properties && typeof properties.url === 'string'
  }) as { properties: { url: string, tooltip?: unknown } } | undefined
  if (!linkRange) {
    return null
  }
  const url = String(linkRange.properties.url)
  const tooltip = typeof linkRange.properties.tooltip === 'string' ? linkRange.properties.tooltip : ''
  const gidMatch = /^#gid=([^&]+)(?:&range=([A-Za-z0-9:]+))?/.exec(url)
  if (gidMatch) {
    const targetSheetName = sheetNameById[decodeURIComponent(gidMatch[1])]
    return {
      linkType: 'internal',
      linkAddress: targetSheetName && gidMatch[2] ? `${targetSheetName}!${gidMatch[2]}` : url,
      linkTooltip: tooltip,
    }
  }
  return { linkType: 'external', linkAddress: url, linkTooltip: tooltip }
}

function parseResourceData (snapshot: UniverWorkbookSnapshot, name: string): Record<string, unknown> | null {
  const resource = Array.isArray(snapshot.resources)
    ? snapshot.resources.find(item => item && item.name === name)
    : undefined
  if (!resource) {
    return null
  }
  try {
    const parsed = JSON.parse(resource.data || '{}')
    return isObject(parsed) ? parsed : null
  } catch {
    return null
  }
}

function univerOperatorToLegacy (operator: unknown): string {
  switch (String(operator)) {
    case 'between': return 'bw'
    case 'notBetween': return 'nb'
    case 'equal': return 'eq'
    case 'notEqual': return 'ne'
    case 'greaterThan': return 'gt'
    case 'greaterThanOrEqual': return 'gte'
    case 'lessThan': return 'lt'
    case 'lessThanOrEqual': return 'lte'
    default: return 'bw'
  }
}

function legacyOperatorToUniver (operator: unknown): string {
  switch (String(operator)) {
    case 'bw': return 'between'
    case 'nb': return 'notBetween'
    case 'eq': return 'equal'
    case 'ne': return 'notEqual'
    case 'gt': return 'greaterThan'
    case 'gte': return 'greaterThanOrEqual'
    case 'lt': return 'lessThan'
    case 'lte': return 'lessThanOrEqual'
    default: return 'between'
  }
}

function parseFormulaList (formula1: unknown): string[] | null {
  if (typeof formula1 !== 'string') {
    return null
  }
  try {
    const parsed = JSON.parse(formula1)
    if (Array.isArray(parsed)) {
      return parsed.map(item => String(item))
    }
  } catch {
    // 不是 JSON 列表，继续按逗号分隔处理。
  }
  return null
}

function extractDataValidationFromSnapshot (snapshot: UniverWorkbookSnapshot, sheetId: string): Record<string, unknown> | undefined {
  const data = parseResourceData(snapshot, UNIVER_RESOURCE_NAMES.dataValidation)
  if (!data) {
    return undefined
  }
  const rules = Array.isArray(data[sheetId]) ? data[sheetId] : []
  const result: Record<string, unknown> = {}
  rules.forEach((rule: unknown) => {
    if (!isObject(rule)) {
      return
    }
    const ranges = Array.isArray(rule.ranges) ? rule.ranges : []
    const cells: Array<[number, number]> = []
    ranges.forEach((range: unknown) => {
      if (!isObject(range)) return
      const r1 = Math.max(0, Math.trunc(toFiniteNumber(range.startRow, 0)))
      const r2 = Math.max(r1, Math.trunc(toFiniteNumber(range.endRow, r1)))
      const c1 = Math.max(0, Math.trunc(toFiniteNumber(range.startColumn, 0)))
      const c2 = Math.max(c1, Math.trunc(toFiniteNumber(range.endColumn, c1)))
      // 只展开较小的区域，避免异常范围拖垮保存流程。
      if ((r2 - r1 + 1) * (c2 - c1 + 1) > 10000) {
        cells.push([r1, c1])
        return
      }
      for (let r = r1; r <= r2; r++) {
        for (let c = c1; c <= c2; c++) {
          cells.push([r, c])
        }
      }
    })
    let item: Record<string, unknown> | null = null
    const type = String(rule.type || '')
    const legacyItem = isObject(rule.legacyItem) ? rule.legacyItem : null
    if (type === 'list' || type === 'listMultiple') {
      const list = parseFormulaList(rule.formula1)
      const value1 = list ? list.join(',') : String(rule.formula1 || '').replace(/^=/, '')
      item = {
        ...(legacyItem || {}),
        type: 'dropdown',
        type2: type === 'listMultiple' ? 1 : null,
        value1,
        value2: '',
        checked: legacyItem && legacyItem.checked !== undefined ? legacyItem.checked : false,
        remote: legacyItem && legacyItem.remote !== undefined ? legacyItem.remote : false,
        prohibitInput: rule.allowInvalid === false,
        hintShow: Boolean(rule.showInputMessage),
        hintText: rule.prompt || '',
      }
    } else if (type === 'custom' && legacyItem && (legacyItem.type === 'text_content' || legacyItem.type === 'text_length')) {
      // text_content / text_length 通过自定义公式映射到 Univer，回写时恢复原始旧格式字段。
      item = { ...cloneJson(legacyItem) }
    } else if (type === 'checkbox') {
      item = {
        ...(legacyItem || {}),
        type: 'checkbox',
        type2: null,
        value1: String(rule.formula1 ?? 'TRUE'),
        value2: String(rule.formula2 ?? 'FALSE'),
        checked: false,
        remote: false,
        prohibitInput: false,
        hintShow: false,
        hintText: '',
      }
    } else if (type === 'whole' || type === 'decimal') {
      item = {
        ...(legacyItem || {}),
        type: type === 'whole' ? 'number_integer' : 'number',
        type2: univerOperatorToLegacy(rule.operator),
        value1: String(rule.formula1 ?? ''),
        value2: String(rule.formula2 ?? ''),
        checked: false,
        remote: false,
        prohibitInput: rule.allowInvalid === false,
        hintShow: Boolean(rule.showInputMessage),
        hintText: rule.prompt || '',
      }
    } else if (type === 'textLength') {
      item = {
        ...(legacyItem || {}),
        type: 'text_length',
        type2: univerOperatorToLegacy(rule.operator),
        value1: String(rule.formula1 ?? ''),
        value2: String(rule.formula2 ?? ''),
        checked: false,
        remote: false,
        prohibitInput: rule.allowInvalid === false,
        hintShow: Boolean(rule.showInputMessage),
        hintText: rule.prompt || '',
      }
    } else if (type === 'date') {
      item = {
        ...(legacyItem || {}),
        type: 'date',
        type2: univerOperatorToLegacy(rule.operator),
        value1: String(rule.formula1 ?? ''),
        value2: String(rule.formula2 ?? ''),
        checked: false,
        remote: false,
        prohibitInput: rule.allowInvalid === false,
        hintShow: Boolean(rule.showInputMessage),
        hintText: rule.prompt || '',
      }
    }
    if (item) {
      cells.forEach(([r, c]) => {
        result[`${r}_${c}`] = { ...item }
      })
    }
  })
  return result
}

function extractConditionalFormattingFromSnapshot (snapshot: UniverWorkbookSnapshot, sheetId: string): unknown[] | undefined {
  const data = parseResourceData(snapshot, UNIVER_RESOURCE_NAMES.conditionalFormatting)
  if (!data) {
    return undefined
  }
  const rules: unknown[] = Array.isArray(data[sheetId]) ? data[sheetId] as unknown[] : []
  return rules.map((rule: unknown) => {
    const ruleRecord = isObject(rule) ? rule : {}
    const rawRanges = Array.isArray(ruleRecord.ranges) ? ruleRecord.ranges : []
    const cellrange = rawRanges.map((range: unknown) => {
      const rangeRecord = isObject(range) ? range : {}
      return {
        row: [toFiniteNumber(rangeRecord.startRow, 0), toFiniteNumber(rangeRecord.endRow, 0)],
        column: [toFiniteNumber(rangeRecord.startColumn, 0), toFiniteNumber(rangeRecord.endColumn, 0)],
      }
    })
    const cf = isObject(ruleRecord.rule) ? ruleRecord.rule : {}
    const style = isObject(cf.style) ? cf.style : {}
    const styleCl = isObject(style.cl) ? style.cl : {}
    const styleBg = isObject(style.bg) ? style.bg : {}
    const format = {
      textColor: typeof styleCl.rgb === 'string' ? styleCl.rgb : null,
      cellColor: typeof styleBg.rgb === 'string' ? styleBg.rgb : null,
    }
    if (cf.type === 'highlightCell') {
      const base: Record<string, unknown> = {
        type: 'default',
        cellrange,
        format,
        conditionName: 'textContains',
        conditionRange: [],
        conditionValue: [],
      }
      const subType = String(cf.subType || '')
      if (subType === 'number') {
        const operator = String(cf.operator || 'greaterThan')
        const names: Record<string, string> = {
          between: 'betweenness',
          notBetween: 'betweenness',
          equal: 'equal',
          notEqual: 'notEqual',
          greaterThan: 'greaterThan',
          greaterThanOrEqual: 'greaterThanOrEqual',
          lessThan: 'lessThan',
          lessThanOrEqual: 'lessThanOrEqual',
        }
        base.conditionName = names[operator] || 'greaterThan'
        base.conditionValue = Array.isArray(cf.value) ? cf.value : [cf.value ?? 0]
      } else if (subType === 'text') {
        const operators: Record<string, string> = {
          containsText: 'textContains',
          notContainsText: 'textNotContains',
          beginsWith: 'textStartsWith',
          endsWith: 'textEndsWith',
          equal: 'textIs',
          notEqual: 'textNotIs',
        }
        base.conditionName = operators[String(cf.operator)] || 'textContains'
        base.conditionValue = [cf.value ?? '']
      } else if (subType === 'duplicateValues') {
        base.conditionName = 'duplicateValue'
      } else if (subType === 'uniqueValues') {
        base.conditionName = 'uniqueValue'
      } else if (subType === 'formula') {
        base.conditionName = 'formula'
        base.conditionValue = [cf.value ?? '']
      } else if (subType === 'rank') {
        base.conditionName = cf.isPercent ? 'top10%' : 'top10'
        base.conditionValue = [cf.value ?? 10]
      } else if (subType === 'average') {
        base.conditionName = String(cf.operator || '').includes('less') ? 'BelowAverage' : 'AboveAverage'
      } else if (subType === 'timePeriod') {
        base.conditionName = 'occurrenceDate'
        base.conditionValue = [cf.operator ?? 'today']
      }
      return base
    }
    if (cf.type === 'colorScale') {
      const config = Array.isArray(cf.config) ? cf.config : []
      return {
        type: 'colorGradation',
        cellrange,
        format: config.map((item: unknown) => {
          const itemRecord = isObject(item) ? item : {}
          return typeof itemRecord.color === 'string' ? itemRecord.color : '#ffffff'
        }),
      }
    }
    if (cf.type === 'dataBar') {
      const cfConfig = isObject(cf.config) ? cf.config : {}
      return {
        type: 'dataBar',
        cellrange,
        format: [String(cfConfig.positiveColor || '#638ec6'), String(cfConfig.nativeColor || '#ffffff')],
      }
    }
    if (cf.type === 'iconSet') {
      const config = Array.isArray(cf.config) ? cf.config : []
      return {
        type: 'icons',
        cellrange,
        format: { len: String(config.length || 3), leftMin: '0', top: '0' },
      }
    }
    return null
  }).filter(Boolean)
}

function extractExtrasFromSnapshot (
  snapshot: UniverWorkbookSnapshot,
  sheet: UniverWorksheetSnapshot,
  sheetNameById: Record<string, string>,
): LegacySheetExtras {
  const hyperlink: Record<string, unknown> = {}
  const cellData = isObject(sheet.cellData) ? sheet.cellData : {}
  Object.keys(cellData).forEach(rowKey => {
    const row = cellData[rowKey]
    if (!isObject(row)) return
    Object.keys(row).forEach(colKey => {
      const cell = row[colKey]
      if (!isObject(cell)) return
      const link = extractHyperlinkFromCell(cell, sheetNameById)
      if (link) {
        hyperlink[`${rowKey}_${colKey}`] = link
      }
    })
  })
  return {
    hyperlink,
    dataVerification: extractDataValidationFromSnapshot(snapshot, sheet.id),
    conditionFormatting: extractConditionalFormattingFromSnapshot(snapshot, sheet.id),
  }
}

function buildLegacySheetFromSnapshot (
  snapshot: UniverWorkbookSnapshot,
  sheetId: string,
  sheetIndex: number,
  activeSheetId: string,
  sheetNameById: Record<string, string>,
  options: LegacyWorkbookOptions,
): LuckysheetSheet {
  const sheet = snapshot.sheets?.[sheetId] || { id: sheetId, name: `Sheet${sheetIndex + 1}` } as UniverWorksheetSnapshot
  const custom = isObject(sheet.custom) ? sheet.custom : {}
  const meta = (isObject(custom.__ynLegacy) ? custom.__ynLegacy : {}) as Record<string, unknown>
  const original = (isObject(meta.original) ? meta.original : {}) as Record<string, unknown>
  const autoExtras = extractExtrasFromSnapshot(snapshot, sheet, sheetNameById)
  const providedExtras = options.extras?.[sheetId]

  const hyperlink = (providedExtras && providedExtras.hyperlink !== undefined
    ? providedExtras.hyperlink
    : (autoExtras.hyperlink && Object.keys(autoExtras.hyperlink).length > 0 ? autoExtras.hyperlink : (original.hyperlink || {}))) as Record<string, unknown>
  const dataVerification = (providedExtras && providedExtras.dataVerification !== undefined
    ? providedExtras.dataVerification
    : (autoExtras.dataVerification !== undefined ? autoExtras.dataVerification : (original.dataVerification || {}))) as Record<string, unknown>
  const conditionFormatting = (providedExtras && providedExtras.conditionFormatting !== undefined
    ? providedExtras.conditionFormatting
    : (autoExtras.conditionFormatting !== undefined ? autoExtras.conditionFormatting : (original.luckysheet_conditionformat_save || []))) as unknown[]
  const metaExtra = isObject(meta.extra) ? meta.extra : {}
  const chart = (providedExtras && providedExtras.chart !== undefined
    ? providedExtras.chart
    : (original.chart || metaExtra.chart)) as unknown[] | undefined
  const images: unknown = providedExtras && providedExtras.images !== undefined
    ? providedExtras.images
    : (original.images || metaExtra.images)
  const alternateFormat = (providedExtras && providedExtras.alternateFormat !== undefined
    ? providedExtras.alternateFormat
    : (original.luckysheet_alternateformat_save || [])) as unknown[]

  const mergeData = Array.isArray(sheet.mergeData) ? sheet.mergeData : []
  const mergeMap = new Map<string, { r: number, c: number, rs: number, cs: number }>()
  mergeData.forEach(range => {
    if (!isObject(range)) return
    const r = Math.trunc(toFiniteNumber(range.startRow, 0))
    const c = Math.trunc(toFiniteNumber(range.startColumn, 0))
    const endRow = Math.max(r, Math.trunc(toFiniteNumber(range.endRow, r)))
    const endColumn = Math.max(c, Math.trunc(toFiniteNumber(range.endColumn, c)))
    const rs = endRow - r + 1
    const cs = endColumn - c + 1
    if (rs < 1 || cs < 1 || (rs === 1 && cs === 1)) {
      return
    }
    mergeMap.set(`${r}_${c}`, { r, c, rs, cs })
  })

  const cells = new Map<string, { r: number, c: number, v: LuckysheetCell }>()
  const borderInfo: unknown[] = []
  const cellData = isObject(sheet.cellData) ? sheet.cellData : {}
  let maxRow = -1
  let maxCol = -1

  Object.keys(cellData).forEach(rowKey => {
    const row = cellData[rowKey]
    const r = Math.trunc(toFiniteNumber(rowKey, -1))
    if (r < 0 || !isObject(row)) return
    Object.keys(row).forEach(colKey => {
      const c = Math.trunc(toFiniteNumber(colKey, -1))
      const cell = row[colKey]
      if (c < 0 || !isObject(cell)) return
      const style = resolveCellStyle(snapshot, cell as UniverCellData)
      const borders: Record<string, LuckysheetBorderSide> = {}
      const legacyCell = styleToLegacyFields(style, (side, value) => {
        borders[side] = value
      })

      let value = cell.v
      const plainText = extractPlainTextFromDocument(cell.p)
      if ((value === undefined || value === null) && plainText !== null) {
        value = plainText
      }
      const typeInfo = getLegacyTypeChar(cell as UniverCellData, style, value)
      legacyCell.ct = typeInfo
      if (typeInfo.fa === '@') {
        legacyCell.qp = 1
      }
      if (value !== undefined && value !== null) {
        legacyCell.v = value
      }
      if (cell.f) {
        legacyCell.f = String(cell.f)
      }
      let displayValue: string | null | undefined
      if (options.displayValue) {
        displayValue = options.displayValue(sheetId, r, c)
      }
      if (displayValue === undefined || displayValue === null) {
        displayValue = plainText !== null ? plainText : formatLegacyValue(value, typeInfo.fa)
      }
      legacyCell.m = displayValue

      const cellCustom = isObject(cell.custom) ? cell.custom : {}
      const cellLegacy = isObject(cellCustom.__ynLegacy) ? cellCustom.__ynLegacy : {}
      const extra = cellLegacy.extra
      if (isObject(extra)) {
        Object.keys(extra).forEach(key => {
          if (!KNOWN_CELL_FIELDS.has(key)) {
            legacyCell[key] = extra[key]
          }
        })
      }
      const inlineMeta = isObject(cellLegacy.inlineStr) ? cellLegacy.inlineStr : null
      if (inlineMeta && legacyCell.v === inlineMeta.text && isObject(inlineMeta.ct)) {
        legacyCell.ct = cloneJson(inlineMeta.ct)
      }

      if (Object.keys(borders).length > 0) {
        borderInfo.push({
          rangeType: 'cell',
          value: {
            row_index: r,
            col_index: c,
            ...borders,
          },
        })
      }

      if (legacyCell.f || legacyCell.v !== undefined || legacyCell.m !== '' || Object.keys(legacyCell).length > 2) {
        cells.set(`${r}_${c}`, { r, c, v: legacyCell })
        maxRow = Math.max(maxRow, r)
        maxCol = Math.max(maxCol, c)
      }
    })
  })

  mergeMap.forEach(merge => {
    const topLeftKey = `${merge.r}_${merge.c}`
    const topLeft = cells.get(topLeftKey) || { r: merge.r, c: merge.c, v: { m: '' } }
    topLeft.v.mc = { r: merge.r, c: merge.c, rs: merge.rs, cs: merge.cs }
    cells.set(topLeftKey, topLeft)
    for (let r = merge.r; r < merge.r + merge.rs; r++) {
      for (let c = merge.c; c < merge.c + merge.cs; c++) {
        if (r === merge.r && c === merge.c) continue
        const key = `${r}_${c}`
        const existing = cells.get(key) || { r, c, v: { m: '' } }
        existing.v.mc = { r: merge.r, c: merge.c }
        cells.set(key, existing)
        maxRow = Math.max(maxRow, r)
        maxCol = Math.max(maxCol, c)
      }
    }
  })

  const rowData = isObject(sheet.rowData) ? sheet.rowData : {}
  const columnData = isObject(sheet.columnData) ? sheet.columnData : {}
  const rowlen: Record<string, number> = {}
  const rowhidden: Record<string, number> = {}
  const columnlen: Record<string, number> = {}
  const colhidden: Record<string, number> = {}

  Object.keys(rowData).forEach(key => {
    const row = Math.trunc(toFiniteNumber(key, -1))
    const data = rowData[key]
    if (row < 0 || !isObject(data)) return
    if (Number.isFinite(toFiniteNumber(data.h, NaN))) {
      rowlen[row] = toFiniteNumber(data.h, 0)
      maxRow = Math.max(maxRow, row)
    }
    if (toFiniteNumber(data.hd, 0) === 1) {
      rowhidden[row] = 0
      maxRow = Math.max(maxRow, row)
    }
  })
  Object.keys(columnData).forEach(key => {
    const col = Math.trunc(toFiniteNumber(key, -1))
    const data = columnData[key]
    if (col < 0 || !isObject(data)) return
    if (Number.isFinite(toFiniteNumber(data.w, NaN))) {
      columnlen[col] = toFiniteNumber(data.w, 0)
      maxCol = Math.max(maxCol, col)
    }
    if (toFiniteNumber(data.hd, 0) === 1) {
      colhidden[col] = 0
      maxCol = Math.max(maxCol, col)
    }
  })

  const rows = Math.max(maxRow + 1, toFiniteNumber(meta.dataRows, 0), LEGACY_DEFAULT_ROWS)
  const cols = Math.max(maxCol + 1, toFiniteNumber(meta.dataCols, 0), LEGACY_DEFAULT_COLUMNS)
  const data: unknown[][] = Array.from({ length: rows }, () => Array.from({ length: cols }, () => null))
  const celldata: Array<{ r: number, c: number, v: LuckysheetCell }> = []
  const sortedCells = Array.from(cells.values()).sort((a, b) => (a.r - b.r) || (a.c - b.c))
  sortedCells.forEach(({ r, c, v }) => {
    if (r < rows && c < cols) {
      data[r][c] = v
    }
    celldata.push({ r, c, v })
  })

  const mergeConfig: Record<string, LuckysheetMerge> = {}
  mergeMap.forEach((merge, key) => {
    mergeConfig[key] = merge
  })

  const config: Record<string, unknown> = {
    ...(isObject(meta.configExtra) ? meta.configExtra : {}),
    merge: mergeConfig,
    rowlen,
    columnlen,
    rowhidden,
    colhidden,
    borderInfo,
  }

  const hidden = toFiniteNumber(sheet.hidden, 0) === 1
  const isActive = activeSheetId ? sheetId === activeSheetId : sheetIndex === 0
  const frozen = univerFrozenToLegacy(sheet.freeze)

  const legacySheet: LuckysheetSheet = {
    ...(isObject(meta.extra) ? meta.extra : {}),
    name: sheet.name || `Sheet${sheetIndex + 1}`,
    color: typeof sheet.tabColor === 'string' ? sheet.tabColor : '',
    status: isActive ? 1 : 0,
    order: sheetIndex,
    hide: hidden ? 1 : 0,
    index: sheet.id,
    data,
    celldata,
    config,
    zoomRatio: toFiniteNumber(sheet.zoomRatio, 1) || 1,
    scrollLeft: toFiniteNumber(sheet.scrollLeft, 0),
    scrollTop: toFiniteNumber(sheet.scrollTop, 0),
    defaultRowHeight: toFiniteNumber(sheet.defaultRowHeight, LEGACY_DEFAULT_ROW_HEIGHT),
    defaultColWidth: toFiniteNumber(sheet.defaultColumnWidth, LEGACY_DEFAULT_COLUMN_WIDTH),
    showGridLines: sheet.showGridlines === 0 ? 0 : 1,
    luckysheet_conditionformat_save: conditionFormatting || [],
    luckysheet_alternateformat_save: alternateFormat || [],
    dataVerification: dataVerification || {},
    hyperlink: hyperlink || {},
    calcChain: celldata
      .filter(item => typeof item.v.f === 'string' && item.v.f.length > 0)
      .map(item => ({
        r: item.r,
        c: item.c,
        index: sheet.id,
        color: 'w',
        parent: null,
        chidren: {},
        times: 0,
      })),
  }

  if (frozen) {
    legacySheet.frozen = frozen
  }
  if (chart !== undefined) {
    legacySheet.chart = chart
  }
  if (images !== undefined) {
    legacySheet.images = images
  }

  return legacySheet
}

/** 将 Univer 工作簿快照转换回旧格式（Luckysheet 兼容）工作表数组。 */
export function univerSnapshotToLegacySheets (
  snapshot: UniverWorkbookSnapshot,
  options: LegacyWorkbookOptions = {},
): LuckysheetSheet[] {
  const sheetOrder = Array.isArray(snapshot.sheetOrder) && snapshot.sheetOrder.length > 0
    ? snapshot.sheetOrder.filter(id => snapshot.sheets?.[id])
    : Object.keys(snapshot.sheets || {})
  const sheets = snapshot.sheets || {}
  const sheetNameById: Record<string, string> = {}
  sheetOrder.forEach(id => {
    sheetNameById[id] = sheets[id]?.name || id
  })
  const activeSheetId = options.activeSheetId || sheetOrder.find(id => {
    const custom = sheets[id]?.custom
    if (!isObject(custom)) return false
    const legacy = custom.__ynLegacy
    return isObject(legacy) && !!legacy.active
  }) || sheetOrder[0] || ''

  return sheetOrder.map((sheetId, index) => buildLegacySheetFromSnapshot(
    snapshot,
    sheetId,
    index,
    activeSheetId,
    sheetNameById,
    options,
  ))
}

/** 把快照序列化为可写入 .univer 文件的旧格式兼容数组，并附带 __univer 快照用于无损往返。 */
export function serializeUniverWorkbook (
  snapshot: UniverWorkbookSnapshot,
  options: LegacyWorkbookOptions = {},
): UniverToLegacyResult {
  const legacySheets = univerSnapshotToLegacySheets(snapshot, options)
  const legacyHash = computeLegacyHash(legacySheets)
  const snapshotForFile = cloneJson(snapshot)
  if (legacySheets.length > 0) {
    legacySheets[0].__univer = snapshotForFile
    legacySheets[0].__univerMeta = {
      version: 1,
      engine: 'univer',
      engineVersion: UNIVER_ENGINE_VERSION,
      legacyHash,
      savedAt: options.savedAt || new Date().toISOString(),
    }
  }
  return { legacySheets, snapshot: snapshotForFile, legacyHash }
}

export interface ParsedWorkbook {
  snapshot: UniverWorkbookSnapshot
  legacySheets: LuckysheetSheet[]
  legacyHash: string
  activeSheetId: string
  source: 'legacy' | 'snapshot'
  /** 是否还需要把旧格式里的超链接 / 数据验证 / 条件格式灌入 Univer（快照路径已经包含）。 */
  needsHydration: boolean
  sheetIdByLegacyIndex: Record<string, string>
}

function isWorkbookSnapshot (value: unknown): value is UniverWorkbookSnapshot {
  return isObject(value) && isObject(value.sheets) && Array.isArray(value.sheetOrder)
}

/** 解析文件内容：支持旧格式数组、带 __univer 的新格式数组以及原生 Univer 快照对象。 */
export function parseWorkbookContent (
  content: string,
  options: Pick<LegacyWorkbookOptions, 'locale' | 'workbookId' | 'workbookName' | 'defaultRowHeight' | 'defaultColumnWidth' | 'activeSheetId'> = {},
): ParsedWorkbook {
  const text = typeof content === 'string' ? content.trim() : ''
  let parsed: unknown = null
  if (text) {
    try {
      parsed = JSON.parse(text)
    } catch (error) {
      throw new Error(`Invalid workbook JSON: ${error instanceof Error ? error.message : String(error)}`)
    }
  }

  const legacyArray = Array.isArray(parsed)
    ? parsed
    : isObject(parsed) && Array.isArray(parsed.data)
      ? parsed.data
      : isObject(parsed) && Array.isArray(parsed.sheets)
        ? parsed.sheets
        : null

  if (legacyArray) {
    const legacySheets = normalizeLegacySheets(legacyArray)
    const first = legacySheets[0]
    if (first && isObject(first.__univer) && isWorkbookSnapshot(first.__univer)) {
      const computedHash = computeLegacyHash(legacySheets)
      const meta = first.__univerMeta
      if (isObject(meta) && meta.legacyHash === computedHash) {
        const snapshot = cloneJson(first.__univer)
        const activeSheetId = options.activeSheetId || legacySheets.find(sheet => String(sheet.status) === '1')?.index?.toString() || snapshot.sheetOrder?.[0] || ''
        return {
          snapshot,
          legacySheets,
          legacyHash: computedHash,
          activeSheetId,
          source: 'snapshot',
          needsHydration: false,
          sheetIdByLegacyIndex: {},
        }
      }
    }

    const converted = legacyToUniverSnapshot(legacySheets, options)
    return {
      snapshot: converted.snapshot,
      legacySheets: converted.legacySheets,
      legacyHash: converted.legacyHash,
      activeSheetId: converted.activeSheetId,
      source: 'legacy',
      needsHydration: true,
      sheetIdByLegacyIndex: converted.sheetIdByLegacyIndex,
    }
  }

  if (isWorkbookSnapshot(parsed)) {
    const snapshot = cloneJson(parsed)
    const legacySheets = univerSnapshotToLegacySheets(snapshot, options)
    return {
      snapshot,
      legacySheets,
      legacyHash: computeLegacyHash(legacySheets),
      activeSheetId: options.activeSheetId || snapshot.sheetOrder?.[0] || '',
      source: 'snapshot',
      needsHydration: false,
      sheetIdByLegacyIndex: {},
    }
  }

  if (text) {
    throw new Error('Unsupported workbook format')
  }

  const converted = legacyToUniverSnapshot(createDefaultLegacyWorkbook(), options)
  return {
    snapshot: converted.snapshot,
    legacySheets: converted.legacySheets,
    legacyHash: converted.legacyHash,
    activeSheetId: converted.activeSheetId,
    source: 'legacy',
    needsHydration: false,
    sheetIdByLegacyIndex: converted.sheetIdByLegacyIndex,
  }
}

/** 读取快照资源里的超链接 / 数据验证 / 条件格式，供保存时写回旧格式字段。 */
export function extractLegacyExtrasFromSnapshot (snapshot: UniverWorkbookSnapshot): Record<string, LegacySheetExtras> {
  const sheetOrder = Array.isArray(snapshot.sheetOrder) ? snapshot.sheetOrder : Object.keys(snapshot.sheets || {})
  const sheetNameById: Record<string, string> = {}
  sheetOrder.forEach(id => {
    sheetNameById[id] = snapshot.sheets?.[id]?.name || id
  })
  const result: Record<string, LegacySheetExtras> = {}
  sheetOrder.forEach(sheetId => {
    const sheet = snapshot.sheets?.[sheetId]
    if (!sheet) return
    result[sheetId] = extractExtrasFromSnapshot(snapshot, sheet, sheetNameById)
  })
  return result
}

export function getDefaultLegacySheet (): LuckysheetSheet {
  return createDefaultLegacySheet()
}

export function getLegacyOperatorForUniver (operator: unknown): string {
  return legacyOperatorToUniver(operator)
}
