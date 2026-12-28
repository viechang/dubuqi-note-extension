import type { LuckysheetSheet } from './types'
import {
  LEGACY_DEFAULT_COLUMNS,
  LEGACY_DEFAULT_ROWS,
  LEGACY_DEFAULT_ROW_HEIGHT,
  LEGACY_DEFAULT_COLUMN_WIDTH,
} from './types'

/** 生成一页空的旧格式工作表（默认 20 行 x 14 列，与历史文件保持一致）。 */
export function createDefaultLegacySheet (name = 'Sheet1', index = 'Sheet1', order = 0): LuckysheetSheet {
  const data = Array.from({ length: LEGACY_DEFAULT_ROWS }, () => Array.from({ length: LEGACY_DEFAULT_COLUMNS }, () => null))
  return {
    name,
    color: '',
    status: 1,
    order,
    index,
    data,
    config: {
      merge: {},
      rowlen: {},
      columnlen: {},
      rowhidden: {},
      colhidden: {},
      borderInfo: [],
    },
    luckysheet_select_save: [{
      row: [0, 0],
      column: [0, 0],
      row_focus: 0,
      column_focus: 0,
      left: 0,
      width: LEGACY_DEFAULT_COLUMN_WIDTH,
      top: 0,
      height: LEGACY_DEFAULT_ROW_HEIGHT,
      left_move: 0,
      width_move: LEGACY_DEFAULT_COLUMN_WIDTH,
      top_move: 0,
      height_move: LEGACY_DEFAULT_ROW_HEIGHT,
    }],
    luckysheet_selection_range: [],
    zoomRatio: 1,
    scrollLeft: 0,
    scrollTop: 0,
    defaultRowHeight: LEGACY_DEFAULT_ROW_HEIGHT,
    defaultColWidth: LEGACY_DEFAULT_COLUMN_WIDTH,
    calcChain: [],
    filter_select: null,
    filter: null,
    luckysheet_conditionformat_save: [],
    luckysheet_alternateformat_save: [],
    dataVerification: {},
    hyperlink: {},
    celldata: [],
  }
}

/** 生成新建 .univer 文件时使用的默认工作簿内容。 */
export function createDefaultLegacyWorkbook (): LuckysheetSheet[] {
  return [createDefaultLegacySheet()]
}

export function createDefaultWorkbookContent (): string {
  return JSON.stringify(createDefaultLegacyWorkbook())
}
