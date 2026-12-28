/** Univer 表格扩展的共享常量与类型定义。 */

export const UNIVER_EXTENSION_ID = '@viechang/extension-univer'
export const LEGACY_EXTENSION_ID = '@yank-note/extension-luckysheet'
export const UNIVER_FILE_EXTENSION = '.univer'
export const LEGACY_FILE_EXTENSION = '.luckysheet'
export const SUPPORTED_FILE_EXTENSIONS = [UNIVER_FILE_EXTENSION, LEGACY_FILE_EXTENSION]
export const UNIVER_ENGINE_VERSION = '1.7.0'

/** 与 @univerjs/core 的枚举值保持一致（这里不引入运行时依赖，便于扩展脚本按需打包）。 */
export const CellValueType = {
  STRING: 1,
  NUMBER: 2,
  BOOLEAN: 3,
  FORCE_STRING: 4,
} as const

export const BooleanNumber = {
  FALSE: 0,
  TRUE: 1,
} as const

export const HorizontalAlign = {
  UNSPECIFIED: 0,
  LEFT: 1,
  CENTER: 2,
  RIGHT: 3,
  JUSTIFIED: 4,
  BOTH: 5,
  DISTRIBUTED: 6,
} as const

export const VerticalAlign = {
  UNSPECIFIED: 0,
  TOP: 1,
  MIDDLE: 2,
  BOTTOM: 3,
} as const

export const WrapStrategy = {
  UNSPECIFIED: 0,
  OVERFLOW: 1,
  CLIP: 2,
  WRAP: 3,
} as const

export const BorderStyleTypes = {
  NONE: 0,
  THIN: 1,
  HAIR: 2,
  DOTTED: 3,
  DASHED: 4,
  DASH_DOT: 5,
  DASH_DOT_DOT: 6,
  DOUBLE: 7,
  MEDIUM: 8,
  MEDIUM_DASHED: 9,
  MEDIUM_DASH_DOT: 10,
  MEDIUM_DASH_DOT_DOT: 11,
  SLANT_DASH_DOT: 12,
  THICK: 13,
} as const

export const UNIVER_RESOURCE_NAMES = {
  dataValidation: 'SHEET_DATA_VALIDATION_PLUGIN',
  conditionalFormatting: 'SHEET_CONDITIONAL_FORMATTING_PLUGIN',
} as const

export const LEGACY_DEFAULT_ROW_HEIGHT = 19
export const LEGACY_DEFAULT_COLUMN_WIDTH = 73
export const LEGACY_DEFAULT_ROWS = 20
export const LEGACY_DEFAULT_COLUMNS = 14

export interface LuckysheetCellType {
  fa?: string
  t?: string
  s?: Array<{ v?: unknown, [key: string]: unknown }>
}

export interface LuckysheetBorderSide {
  style?: number | string
  color?: string
}

export interface LuckysheetCellBorder {
  t?: LuckysheetBorderSide | null
  r?: LuckysheetBorderSide | null
  b?: LuckysheetBorderSide | null
  l?: LuckysheetBorderSide | null
}

export interface LuckysheetCell {
  v?: unknown
  m?: unknown
  ct?: LuckysheetCellType
  f?: string
  bg?: string | null
  fc?: string | null
  bl?: number
  it?: number
  ff?: string | number | null
  fs?: number
  ht?: number
  vt?: number
  tb?: number
  tr?: { a?: number, v?: number } | number | null
  un?: number
  st?: number
  mc?: { r: number, c: number, rs?: number, cs?: number }
  bd?: LuckysheetCellBorder | { border?: Record<string, LuckysheetBorderSide | null> } | null
  qp?: number
  [key: string]: unknown
}

export interface LuckysheetMerge {
  r: number
  c: number
  rs: number
  cs: number
}

export interface LuckysheetBorderInfoCell {
  rangeType: 'cell'
  value: {
    row_index: number
    col_index: number
    l?: LuckysheetBorderSide
    r?: LuckysheetBorderSide
    t?: LuckysheetBorderSide
    b?: LuckysheetBorderSide
  }
}

export interface LuckysheetBorderInfoRange {
  rangeType: 'range'
  borderType: string
  color?: string
  style?: number | string
  range: Array<{ row: [number, number], column: [number, number] }>
}

export type LuckysheetBorderInfo = LuckysheetBorderInfoCell | LuckysheetBorderInfoRange

export interface LuckysheetSheetConfig {
  merge?: Record<string, LuckysheetMerge>
  rowlen?: Record<string, number>
  columnlen?: Record<string, number>
  rowhidden?: Record<string, number>
  colhidden?: Record<string, number>
  borderInfo?: LuckysheetBorderInfo[]
  [key: string]: unknown
}

export interface LuckysheetSheet {
  name?: string
  color?: string
  status?: number | string
  order?: number
  hide?: number
  index?: string | number
  data?: unknown[][]
  celldata?: Array<{ r: number, c: number, v: LuckysheetCell }>
  config?: LuckysheetSheetConfig
  frozen?: { type?: string, range?: { row_focus?: number, column_focus?: number } }
  zoomRatio?: number
  scrollLeft?: number
  scrollTop?: number
  defaultRowHeight?: number
  defaultColWidth?: number
  showGridLines?: number | boolean
  row?: number
  column?: number
  luckysheet_select_save?: unknown[]
  luckysheet_selection_range?: unknown[]
  luckysheet_conditionformat_save?: unknown[]
  luckysheet_alternateformat_save?: unknown[]
  dataVerification?: Record<string, unknown>
  hyperlink?: Record<string, unknown>
  chart?: unknown[]
  images?: unknown
  calcChain?: unknown[]
  filter?: unknown
  filter_select?: unknown
  __univer?: UniverWorkbookSnapshot
  __univerMeta?: UniverFileMeta
  [key: string]: unknown
}

export interface UniverFileMeta {
  version: number
  engine: 'univer'
  engineVersion: string
  legacyHash: string
  savedAt?: string
}

export interface UniverColorStyle {
  rgb?: string | null
  th?: string | number
}

export interface UniverBorderStyle {
  s: number
  cl: UniverColorStyle
}

export interface UniverBorderData {
  t?: UniverBorderStyle | null
  r?: UniverBorderStyle | null
  b?: UniverBorderStyle | null
  l?: UniverBorderStyle | null
  [key: string]: UniverBorderStyle | null | undefined
}

export interface UniverTextDecoration {
  s: number
  c?: number
  cl?: UniverColorStyle
  t?: number
}

export interface UniverStyleData {
  ff?: string | null
  fs?: number
  it?: number
  bl?: number
  ul?: UniverTextDecoration | null
  st?: UniverTextDecoration | null
  bg?: UniverColorStyle | null
  bd?: UniverBorderData | null
  cl?: UniverColorStyle | null
  n?: { pattern: string } | null
  tr?: { a: number, v?: number } | null
  ht?: number | null
  vt?: number | null
  tb?: number | null
  [key: string]: unknown
}

export interface UniverCellData {
  v?: string | number | boolean | null
  t?: number | null
  f?: string | null
  s?: string | UniverStyleData | null
  p?: unknown
  custom?: unknown
  [key: string]: unknown
}

export interface UniverRowData {
  h?: number
  hd?: number
  ah?: number
  ia?: number
  s?: string | UniverStyleData | null
  custom?: unknown
  [key: string]: unknown
}

export interface UniverColumnData {
  w?: number
  hd?: number
  s?: string | UniverStyleData | null
  custom?: unknown
  [key: string]: unknown
}

export interface UniverFreeze {
  xSplit: number
  ySplit: number
  startRow: number
  startColumn: number
}

export interface UniverMergeRange {
  startRow: number
  startColumn: number
  endRow: number
  endColumn: number
}

export interface UniverWorksheetSnapshot {
  id: string
  name: string
  tabColor?: string
  hidden?: number
  freeze?: UniverFreeze
  rowCount?: number
  columnCount?: number
  zoomRatio?: number
  scrollTop?: number
  scrollLeft?: number
  defaultColumnWidth?: number
  defaultRowHeight?: number
  mergeData?: UniverMergeRange[]
  cellData?: Record<string, Record<string, UniverCellData | null>>
  rowData?: Record<string, UniverRowData>
  columnData?: Record<string, UniverColumnData>
  rowHeader?: { width: number, hidden?: number }
  columnHeader?: { height: number, hidden?: number }
  showGridlines?: number
  gridlinesColor?: string
  rightToLeft?: number
  custom?: unknown
  [key: string]: unknown
}

export interface UniverResourceEntry {
  id?: string
  name: string
  data: string
}

export interface UniverWorkbookSnapshot {
  id: string
  name: string
  appVersion?: string
  locale?: string
  styles?: Record<string, UniverStyleData | null>
  sheetOrder?: string[]
  sheets?: Record<string, UniverWorksheetSnapshot>
  resources?: UniverResourceEntry[]
  custom?: unknown
  [key: string]: unknown
}

export interface LegacySheetExtras {
  hyperlink?: Record<string, unknown>
  dataVerification?: Record<string, unknown>
  conditionFormatting?: unknown[]
  chart?: unknown[]
  images?: unknown
  alternateFormat?: unknown[]
}

export interface LegacyWorkbookOptions {
  locale?: string
  workbookId?: string
  workbookName?: string
  defaultRowHeight?: number
  defaultColumnWidth?: number
  activeSheetId?: string
  displayValue?: (sheetId: string, row: number, column: number) => string | null | undefined
  extras?: Record<string, LegacySheetExtras>
  savedAt?: string
}

export interface LegacySheetMeta {
  legacyHash: string
  sheets: LuckysheetSheet[]
}
