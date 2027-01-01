import { createUniver, LocaleType } from '@univerjs/presets'
import { UniverSheetsCorePreset } from '@univerjs/preset-sheets-core'
import { UniverSheetsFilterPreset } from '@univerjs/preset-sheets-filter'
import { UniverSheetsSortPreset } from '@univerjs/preset-sheets-sort'
import { UniverSheetsFindReplacePreset } from '@univerjs/preset-sheets-find-replace'
import { UniverSheetsHyperLinkPreset } from '@univerjs/preset-sheets-hyper-link'
import { UniverSheetsDataValidationPreset } from '@univerjs/preset-sheets-data-validation'
import { UniverSheetsConditionalFormattingPreset } from '@univerjs/preset-sheets-conditional-formatting'
import { UniverSheetsDrawingPreset } from '@univerjs/preset-sheets-drawing'
import { UniverSheetsNotePreset } from '@univerjs/preset-sheets-note'
import { UniverSheetsTablePreset } from '@univerjs/preset-sheets-table'

import '@univerjs/preset-sheets-core/lib/index.css'
import '@univerjs/preset-sheets-filter/lib/index.css'
import '@univerjs/preset-sheets-sort/lib/index.css'
import '@univerjs/preset-sheets-find-replace/lib/index.css'
import '@univerjs/preset-sheets-hyper-link/lib/index.css'
import '@univerjs/preset-sheets-data-validation/lib/index.css'
import '@univerjs/preset-sheets-conditional-formatting/lib/index.css'
import '@univerjs/preset-sheets-drawing/lib/index.css'
import '@univerjs/preset-sheets-note/lib/index.css'
import '@univerjs/preset-sheets-table/lib/index.css'
import './shell.css'

import { UNIVER_LOCALES, getUniverLocaleType } from './locales'
import {
  createDefaultLabels,
  createDirtyTracker,
  createEmbedBridge,
  createSaveController,
  createStatusController,
  createThemeSync,
  resolveLocale,
  setupCloseGuard,
  setupSaveShortcut,
} from './controller'
import type { RuntimeLabels, RuntimeWindowLike, UniverEmbedConfig } from './controller'
import {
  extractLegacyExtrasFromSnapshot,
  parseWorkbookContent,
  serializeUniverWorkbook,
} from '../shared/converter'
import { readUniverEmbedConfig } from '../shared/embed-config'
import { cloneJson, hashString, stableStringify } from '../shared/hash'
import type { UniverWorkbookSnapshot } from '../shared/types'
import {
  createLegacyChartEntry,
  extractSeriesFromValues,
  normalizeChart,
  renderChartSvg,
} from '../shared/chart'
import type { ChartType } from '../shared/chart'
import { normalizeLegacyImages } from '../shared/legacy-image'

interface DataValidationItem {
  type?: string
  type2?: unknown
  value1?: unknown
  value2?: unknown
  hintText?: string
  hintShow?: boolean
}

interface LegacyConditionRule {
  type?: string
  cellrange?: unknown[]
  format?: unknown
  conditionName?: string
  conditionValue?: unknown[]
}

interface DataValidationBuilderLike {
  requireValueInRange(range: unknown, multiple?: boolean, showDropdown?: boolean): unknown
  requireValueInList(values: string[], multiple?: boolean, showDropdown?: boolean): unknown
  requireCheckbox(checkedValue: string, uncheckedValue: string): unknown
  requireNumberBetween(start: number, end: number, isInteger?: boolean): unknown
  requireNumberNotBetween(start: number, end: number, isInteger?: boolean): unknown
  requireNumberEqualTo(value: number, isInteger?: boolean): unknown
  requireNumberNotEqualTo(value: number, isInteger?: boolean): unknown
  requireNumberGreaterThan(value: number, isInteger?: boolean): unknown
  requireNumberGreaterThanOrEqualTo(value: number, isInteger?: boolean): unknown
  requireNumberLessThan(value: number, isInteger?: boolean): unknown
  requireNumberLessThanOrEqualTo(value: number, isInteger?: boolean): unknown
  requireDateBetween(start: Date, end: Date): unknown
  requireDateNotBetween(start: Date, end: Date): unknown
  requireDateEqualTo(date: Date): unknown
  requireDateAfter(date: Date): unknown
  requireDateOnOrAfter(date: Date): unknown
  requireDateBefore(date: Date): unknown
  requireDateOnOrBefore(date: Date): unknown
  requireFormulaSatisfied(formula: string): unknown
  setOptions(options: Record<string, unknown>): unknown
  build(): unknown
}

interface RangeLike {
  getDisplayValue(): string
  getRow(): number
  getColumn(): number
  getValues(): unknown[][]
  getA1Notation(): string
  setHyperLink(url: string, label?: string, tooltip?: string): Promise<unknown>
  setDataValidation(rule: unknown): unknown
  getDataValidations(): unknown[]
  getHyperLinks(): Array<{ url?: string }>
}

interface WorksheetLike {
  getSheetId(): string
  getSheetName(): string
  getRange(row: number, column: number): RangeLike
  getRange(a1Notation: string): RangeLike
  addConditionalFormattingRule(rule: Record<string, unknown>): unknown
  getConditionalFormattingRules(): unknown[]
  getDataValidations(): unknown[]
}

interface WorkbookLike {
  getSheetBySheetId(sheetId: string): WorksheetLike | null
  getSheetByName(sheetName: string): WorksheetLike | null
  getSheets(): WorksheetLike[]
  getActiveSheet(): WorksheetLike
  getActiveRange(): RangeLike | null
  save(): Record<string, unknown>
  setActiveSheet(sheetId: string): unknown
  setEditable(value: boolean): unknown
  onCommandExecuted(callback: () => void): unknown
}

interface UniverApiLike {
  newDataValidation(): DataValidationBuilderLike
  toggleDarkMode(dark: boolean): void
}

interface RuntimeGlobal extends RuntimeWindowLike {
  getStatus?: () => string
  setStatus?: (text: string) => void
  saved?: () => boolean
  save?: () => Promise<boolean>
  readFile?: () => Promise<string>
  writeFile?: (_repo: string, _path: string, content: string) => Promise<unknown>
  univerAPI?: UniverApiLike
  univerWorkbook?: WorkbookLike
  __UNIVER_ERROR__?: string
  __UNIVER_EMBED_CONFIG__?: UniverEmbedConfig
  __UNIVER_CHARTS__?: Record<string, unknown[]>
  theme?: string
}

function columnIndexToLetter (index: number): string {
  let col = Math.max(0, Math.trunc(index))
  let result = ''
  do {
    result = String.fromCharCode(65 + (col % 26)) + result
    col = Math.floor(col / 26) - 1
  } while (col >= 0)
  return result
}

function parseCellKey (key: string): { row: number, col: number } | null {
  const match = /^(\d+)_(\d+)$/.exec(key)
  if (!match) {
    return null
  }
  return { row: Number(match[1]), col: Number(match[2]) }
}

function parseInternalLinkAddress (address: string): { sheetName: string, cell: string } | null {
  const index = address.lastIndexOf('!')
  if (index <= 0) {
    return null
  }
  const sheetName = address.slice(0, index).replace(/^'|'$/g, '').replace(/''/g, "'")
  const cell = address.slice(index + 1).trim()
  return cell ? { sheetName, cell } : null
}

function parseNumber (value: unknown, fallback = 0): number {
  const num = Number(value)
  return Number.isFinite(num) ? num : fallback
}

function parseDateValue (value: unknown): Date | null {
  if (value === null || value === undefined || value === '') {
    return null
  }
  const raw = String(value)
  const date = new Date(raw)
  if (!Number.isNaN(date.getTime())) {
    return date
  }
  const numeric = Number(raw)
  if (Number.isFinite(numeric)) {
    return new Date(Math.round((numeric - 25569) * 86400000))
  }
  return null
}

function mapNumberValidation (builder: DataValidationBuilderLike, type2: string, value1: unknown, value2: unknown, isInteger: boolean): boolean {
  const a = parseNumber(value1, NaN)
  const b = parseNumber(value2, NaN)
  switch (type2) {
    case 'bw':
      if (!Number.isFinite(a) || !Number.isFinite(b)) return false
      builder.requireNumberBetween(a, b, isInteger)
      return true
    case 'nb':
      if (!Number.isFinite(a) || !Number.isFinite(b)) return false
      builder.requireNumberNotBetween(a, b, isInteger)
      return true
    case 'eq':
      if (!Number.isFinite(a)) return false
      builder.requireNumberEqualTo(a, isInteger)
      return true
    case 'ne':
      if (!Number.isFinite(a)) return false
      builder.requireNumberNotEqualTo(a, isInteger)
      return true
    case 'gt':
      if (!Number.isFinite(a)) return false
      builder.requireNumberGreaterThan(a, isInteger)
      return true
    case 'gte':
      if (!Number.isFinite(a)) return false
      builder.requireNumberGreaterThanOrEqualTo(a, isInteger)
      return true
    case 'lt':
      if (!Number.isFinite(a)) return false
      builder.requireNumberLessThan(a, isInteger)
      return true
    case 'lte':
      if (!Number.isFinite(a)) return false
      builder.requireNumberLessThanOrEqualTo(a, isInteger)
      return true
    default:
      return false
  }
}

function mapDateValidation (builder: DataValidationBuilderLike, type2: string, value1: unknown, value2: unknown): boolean {
  const a = parseDateValue(value1)
  const b = parseDateValue(value2)
  switch (type2) {
    case 'bw':
      if (!a || !b) return false
      builder.requireDateBetween(a, b)
      return true
    case 'nb':
      if (!a || !b) return false
      builder.requireDateNotBetween(a, b)
      return true
    case 'eq':
      if (!a) return false
      builder.requireDateEqualTo(a)
      return true
    case 'gt':
      if (!a) return false
      builder.requireDateAfter(a)
      return true
    case 'gte':
      if (!a) return false
      builder.requireDateOnOrAfter(a)
      return true
    case 'lt':
      if (!a) return false
      builder.requireDateBefore(a)
      return true
    case 'lte':
      if (!a) return false
      builder.requireDateOnOrBefore(a)
      return true
    default:
      return false
  }
}

function createDataValidationRule (univerAPI: UniverApiLike, fWorkbook: WorkbookLike, worksheet: WorksheetLike, row: number, col: number, item: DataValidationItem): unknown | null {
  if (!item || typeof item !== 'object') {
    return null
  }
  const type = String(item.type || '')
  const type2 = String(item.type2 || '')
  const builder = univerAPI.newDataValidation()
  let applied = false

  if (type === 'dropdown') {
    const value1 = String(item.value1 || '').trim()
    if (!value1) {
      return null
    }
    if (value1.includes('!') || /^[A-Za-z]+\d+:[A-Za-z]+\d+$/.test(value1)) {
      const bang = value1.lastIndexOf('!')
      let targetSheet: WorksheetLike | null = worksheet
      let rangeText = value1
      if (bang > 0) {
        const sheetName = value1.slice(0, bang).replace(/^'|'$/g, '').replace(/''/g, "'")
        targetSheet = fWorkbook.getSheetByName(sheetName)
        rangeText = value1.slice(bang + 1)
      }
      if (targetSheet && rangeText) {
        try {
          builder.requireValueInRange(targetSheet.getRange(rangeText), !!item.type2, true)
          applied = true
        } catch {
          applied = false
        }
      }
    } else {
      const list = value1.split(',').map((value: string) => value.trim()).filter(Boolean)
      if (list.length > 0) {
        builder.requireValueInList(list, !!item.type2, true)
        applied = true
      }
    }
  } else if (type === 'checkbox') {
    builder.requireCheckbox(String(item.value1 ?? 'TRUE'), String(item.value2 ?? 'FALSE'))
    applied = true
  } else if (type === 'number' || type === 'number_integer' || type === 'number_decimal') {
    applied = mapNumberValidation(builder, type2, item.value1, item.value2, type === 'number_integer')
  } else if (type === 'date') {
    applied = mapDateValidation(builder, type2, item.value1, item.value2)
  } else if (type === 'text_content') {
    const text = String(item.value1 ?? '').replace(/"/g, '""')
    const cellRef = `${columnIndexToLetter(col)}${row + 1}`
    if (text && (type2 === 'include' || type2 === 'exclude' || type2 === 'equal')) {
      let formula = ''
      if (type2 === 'include') formula = `=ISNUMBER(SEARCH("${text}",${cellRef}))`
      else if (type2 === 'exclude') formula = `=NOT(ISNUMBER(SEARCH("${text}",${cellRef})))`
      else formula = `=${cellRef}="${text}"`
      builder.requireFormulaSatisfied(formula)
      applied = true
    }
  } else if (type === 'text_length') {
    const cellRef = `${columnIndexToLetter(col)}${row + 1}`
    const a = parseNumber(item.value1, NaN)
    const b = parseNumber(item.value2, NaN)
    let formula = ''
    if (type2 === 'bw' && Number.isFinite(a) && Number.isFinite(b)) formula = `=AND(LEN(${cellRef})>=${a},LEN(${cellRef})<=${b})`
    else if (type2 === 'nb' && Number.isFinite(a) && Number.isFinite(b)) formula = `=NOT(AND(LEN(${cellRef})>=${a},LEN(${cellRef})<=${b}))`
    else if (Number.isFinite(a)) {
      if (type2 === 'eq') formula = `=LEN(${cellRef})=${a}`
      else if (type2 === 'ne') formula = `=LEN(${cellRef})<>${a}`
      else if (type2 === 'gt') formula = `=LEN(${cellRef})>${a}`
      else if (type2 === 'gte') formula = `=LEN(${cellRef})>=${a}`
      else if (type2 === 'lt') formula = `=LEN(${cellRef})<${a}`
      else if (type2 === 'lte') formula = `=LEN(${cellRef})<=${a}`
    }
    if (formula) {
      builder.requireFormulaSatisfied(formula)
      applied = true
    }
  }

  if (!applied) {
    return null
  }

  const hintText = typeof item.hintText === 'string' ? item.hintText : ''
  builder.setOptions({
    allowBlank: true,
    showErrorMessage: true,
    error: hintText || undefined,
    showInputMessage: !!item.hintShow,
    prompt: hintText || undefined,
    // 保留原始旧格式验证项，保存时可无损还原 text_content/text_length 等规则。
    legacyItem: cloneJson(item),
  })
  return builder.build()
}

function legacyConditionToUniverRule (legacyRule: LegacyConditionRule, cfId: string, sheetId: string): Record<string, unknown> | null {
  if (!legacyRule || typeof legacyRule !== 'object') {
    return null
  }
  const ranges = (Array.isArray(legacyRule.cellrange) ? legacyRule.cellrange : [])
    .filter((item: unknown) => {
      const rec = item as Record<string, unknown> | null
      return !!rec && Array.isArray(rec.row) && Array.isArray(rec.column)
    })
    .map((item: unknown) => {
      const rec = item as { row: unknown[], column: unknown[] }
      return {
        startRow: parseNumber(rec.row[0], 0),
        startColumn: parseNumber(rec.column[0], 0),
        endRow: parseNumber(rec.row[1], parseNumber(rec.row[0], 0)),
        endColumn: parseNumber(rec.column[1], parseNumber(rec.column[0], 0)),
      }
    })
  if (!ranges.length) {
    return null
  }

  const rawFormat = legacyRule.format
  const format = rawFormat && typeof rawFormat === 'object' && !Array.isArray(rawFormat)
    ? rawFormat as Record<string, unknown>
    : {}
  const style: Record<string, unknown> = {}
  if (format.cellColor) style.bg = { rgb: String(format.cellColor) }
  if (format.textColor) style.cl = { rgb: String(format.textColor) }

  let rule: unknown = null
  const type = String(legacyRule.type || 'default')
  if (type === 'colorGradation') {
    const colors = Array.isArray(rawFormat) ? rawFormat : []
    if (colors.length >= 2) {
      rule = {
        type: 'colorScale',
        config: colors.map((color: unknown, index: number) => ({
          index,
          color: String(color),
          value: index === 0
            ? { type: 'min' }
            : (index === colors.length - 1 ? { type: 'max' } : { type: 'percentile', value: Math.round((index / (colors.length - 1)) * 100) }),
        })),
      }
    }
  } else if (type === 'dataBar') {
    const colors = Array.isArray(rawFormat) ? rawFormat : []
    rule = {
      type: 'dataBar',
      isShowValue: true,
      config: {
        min: { type: 'min' },
        max: { type: 'max' },
        isGradient: true,
        positiveColor: String(colors[0] || '#638ec6'),
        nativeColor: String(colors[1] || '#ffffff'),
      },
    }
  } else if (type === 'default') {
    const name = String(legacyRule.conditionName || '')
    const values = Array.isArray(legacyRule.conditionValue) ? legacyRule.conditionValue : []
    const numberOps: Record<string, string> = {
      greaterThan: 'greaterThan',
      greaterThanOrEqual: 'greaterThanOrEqual',
      lessThan: 'lessThan',
      lessThanOrEqual: 'lessThanOrEqual',
      equal: 'equal',
      notEqual: 'notEqual',
    }
    const textOps: Record<string, string> = {
      textContains: 'containsText',
      textNotContains: 'notContainsText',
      textStartsWith: 'beginsWith',
      textEndsWith: 'endsWith',
      textIs: 'equal',
      textNotIs: 'notEqual',
    }
    if (name === 'betweenness') {
      const a = parseNumber(values[0], 0)
      const b = parseNumber(values[1], 0)
      rule = { type: 'highlightCell', subType: 'number', operator: 'between', value: [Math.min(a, b), Math.max(a, b)], style }
    } else if (numberOps[name]) {
      rule = { type: 'highlightCell', subType: 'number', operator: numberOps[name], value: parseNumber(values[0], 0), style }
    } else if (textOps[name]) {
      rule = { type: 'highlightCell', subType: 'text', operator: textOps[name], value: String(values[0] ?? ''), style }
    } else if (name === 'duplicateValue') {
      rule = { type: 'highlightCell', subType: 'duplicateValues', style }
    } else if (name === 'uniqueValue') {
      rule = { type: 'highlightCell', subType: 'uniqueValues', style }
    } else if (name === 'formula') {
      const formula = String(values[0] ?? '')
      rule = { type: 'highlightCell', subType: 'formula', value: formula.startsWith('=') ? formula : `=${formula}`, style }
    } else if (name === 'AboveAverage' || name === 'BelowAverage') {
      rule = {
        type: 'highlightCell',
        subType: 'average',
        operator: name === 'BelowAverage' ? 'lessThan' : 'greaterThan',
        style,
      }
    } else if (name === 'top10' || name === 'top10%') {
      rule = {
        type: 'highlightCell',
        subType: 'rank',
        isBottom: false,
        isPercent: name === 'top10%',
        value: parseNumber(values[0], 10),
        style,
      }
    }
  }

  if (!rule) {
    return null
  }

  return {
    cfId: cfId || `yn-cf-${sheetId}-${Math.random().toString(36).slice(2, 10)}`,
    ranges,
    stopIfTrue: false,
    rule,
  }
}

async function hydrateLegacyExtras (
  univerAPI: UniverApiLike,
  fWorkbook: WorkbookLike,
  parsed: ReturnType<typeof parseWorkbookContent>,
): Promise<Record<string, unknown[]>> {
  const unsupportedCf: Record<string, unknown[]> = {}
  if (!parsed.needsHydration) {
    return unsupportedCf
  }
  const sheetOrder = parsed.snapshot.sheetOrder || []
  for (let index = 0; index < parsed.legacySheets.length; index++) {
    const legacySheet = parsed.legacySheets[index]
    const sheetId = sheetOrder[index] || legacySheet.index?.toString()
    if (!sheetId) continue
    const worksheet = fWorkbook.getSheetBySheetId(sheetId)
    if (!worksheet) continue

    // 超链接
    if (legacySheet.hyperlink && typeof legacySheet.hyperlink === 'object') {
      for (const [key, item] of Object.entries(legacySheet.hyperlink)) {
        const pos = parseCellKey(key)
        if (!pos || !item || typeof item !== 'object') continue
        const record = item as Record<string, unknown>
        let url = String(record.linkAddress || '')
        if (!url) continue
        if (record.linkType === 'internal') {
          const internal = parseInternalLinkAddress(url)
          if (internal) {
            const targetSheet = fWorkbook.getSheets().find(sheet => sheet.getSheetName() === internal.sheetName)
            if (targetSheet) {
              url = `#gid=${encodeURIComponent(targetSheet.getSheetId())}&range=${internal.cell}`
            }
          }
        }
        try {
          const range = worksheet.getRange(pos.row, pos.col)
          const label = range.getDisplayValue() || url
          await range.setHyperLink(url, label, String(record.linkTooltip || ''))
        } catch {
          // 单个超链接恢复失败不影响整表加载。
        }
      }
    }

    // 数据验证
    if (legacySheet.dataVerification && typeof legacySheet.dataVerification === 'object') {
      for (const [key, rawItem] of Object.entries(legacySheet.dataVerification)) {
        const pos = parseCellKey(key)
        if (!pos) continue
        try {
          const rule = createDataValidationRule(univerAPI, fWorkbook, worksheet, pos.row, pos.col, rawItem as DataValidationItem)
          if (rule) {
            worksheet.getRange(pos.row, pos.col).setDataValidation(rule)
          }
        } catch {
          // 忽略不支持的验证规则。
        }
      }
    }

    // 条件格式
    if (Array.isArray(legacySheet.luckysheet_conditionformat_save)) {
      const remaining: unknown[] = [];
      (legacySheet.luckysheet_conditionformat_save as unknown[]).forEach((legacyRule, ruleIndex) => {
        const rule = legacyConditionToUniverRule(legacyRule as LegacyConditionRule, `yn-cf-${sheetId}-${ruleIndex}`, sheetId)
        if (!rule) {
          remaining.push(legacyRule)
          return
        }
        try {
          worksheet.addConditionalFormattingRule(rule)
        } catch {
          remaining.push(legacyRule)
        }
      })
      if (remaining.length > 0) {
        unsupportedCf[sheetId] = remaining
      }
    }
  }
  return unsupportedCf
}

function showRuntimeError (root: HTMLElement | null, message: string) {
  if (!root) return
  root.textContent = ''
  const panel = document.createElement('div')
  panel.className = 'univer-error'
  panel.textContent = message
  root.appendChild(panel)
}

function createDisplayValueResolver (fWorkbook: WorkbookLike) {
  const cache = new Map<string, string>()
  return (sheetId: string, row: number, column: number): string | null | undefined => {
    const key = `${sheetId}_${row}_${column}`
    if (cache.has(key)) {
      return cache.get(key)
    }
    try {
      const worksheet = fWorkbook.getSheetBySheetId(sheetId)
      const value = worksheet ? worksheet.getRange(row, column).getDisplayValue() : undefined
      if (value !== undefined && value !== null) {
        cache.set(key, String(value))
      }
      return value
    } catch {
      return undefined
    }
  }
}

// 同步宿主窗口的 --g-* / --m-* 主题变量到当前文档（iframe 取 parent，独立窗口取 opener）。
// 用于主题实时切换后同步工具栏配色，跨源或无宿主时静默回退到 HTML 内联 token。
function syncHostThemeTokens (doc: Document): void {
  try {
    const view = doc.defaultView
    if (!view || !doc.documentElement) {
      return
    }
    const hostWin = view.parent && view.parent !== view ? view.parent : (view.opener as Window | null)
    const hostRoot = hostWin?.document?.documentElement
    if (!hostWin || !hostRoot) {
      return
    }
    const computed = hostWin.getComputedStyle(hostRoot)
    const target = doc.documentElement.style
    for (let i = 0; i < computed.length; i++) {
      const name = typeof computed.item === 'function' ? computed.item(i) : computed[i]
      if (name && (name.startsWith('--g-') || name.startsWith('--m-'))) {
        const value = computed.getPropertyValue(name).trim()
        if (value) {
          target.setProperty(name, value)
        }
      }
    }
  } catch {
    // 跨源或宿主已销毁时忽略。
  }
}

export async function bootUniverRuntime (config: UniverEmbedConfig & { isElectron?: boolean }) {
  const win = window as unknown as RuntimeGlobal
  const doc = window.document
  syncHostThemeTokens(doc)
  const root = doc.getElementById('univer-root') as HTMLElement | null
  const shell = doc.getElementById('univer-shell') as HTMLElement | null
  const statusElement = doc.querySelector('.univer-status') as HTMLElement | null
  const titleElement = doc.querySelector('.univer-info-title') as HTMLElement | null
  const saveSlot = doc.querySelector('.univer-save-slot') as HTMLElement | null
  const labels: RuntimeLabels = { ...createDefaultLabels(), ...(config.labels || {}) }

  const status = createStatusController(statusElement, labels)
  const bridge = createEmbedBridge(win, config.repo, config.path)

  win.getStatus = status.getStatus
  win.setStatus = status.setStatus
  win.saved = status.saved
  win.readFile = () => bridge.readFile()
  win.writeFile = (_repo: string, _path: string, content: string) => bridge.writeFile(content)

  if (titleElement) {
    titleElement.textContent = config.path
  }

  let disposeTheme: (() => void) | null = null
  let disposeShortcut: (() => void) | null = null
  let disposeCloseGuard: (() => void) | null = null
  let tracker: ReturnType<typeof createDirtyTracker> | null = null
  let sessionReady = false

  try {
    const locale = resolveLocale(config.locale)
    const univerLocale = getUniverLocaleType(locale)
    const editable = !!config.editable
    const { univerAPI } = createUniver({
      locale: univerLocale,
      locales: UNIVER_LOCALES,
      presets: [
        UniverSheetsCorePreset({
          container: 'univer-root',
          header: editable,
          toolbar: editable,
          contextMenu: editable,
          formulaBar: editable,
          footer: editable
            ? { sheetBar: true, statisticBar: true, menus: true, zoomSlider: true }
            : { sheetBar: true, statisticBar: false, menus: false, zoomSlider: false, addSheetButtonConfig: { show: false } },
        }),
        UniverSheetsFilterPreset(),
        UniverSheetsSortPreset(),
        UniverSheetsFindReplacePreset(),
        UniverSheetsHyperLinkPreset(),
        UniverSheetsDataValidationPreset(),
        UniverSheetsConditionalFormattingPreset(),
        UniverSheetsDrawingPreset(),
        UniverSheetsNotePreset(),
        UniverSheetsTablePreset(),
      ],
    })

    if (!doc.documentElement.getAttribute('app-theme') && config.theme) {
      doc.documentElement.setAttribute('app-theme', config.theme)
    }
    disposeTheme = createThemeSync({
      doc,
      win,
      applyDark: (dark) => {
        try {
          univerAPI.toggleDarkMode(dark)
        } catch {
          // 主题切换失败不影响表格功能。
        }
        if (shell) {
          shell.dataset.theme = dark ? 'dark' : 'light'
        }
        syncHostThemeTokens(doc)
        setTimeout(() => syncHostThemeTokens(doc), 60)
      },
    })

    const content = await bridge.readFile()
    const parsed = parseWorkbookContent(content, { locale })
    const api = univerAPI as unknown as UniverApiLike
    const fWorkbook = univerAPI.createWorkbook(parsed.snapshot as never) as unknown as WorkbookLike
    win.univerAPI = api
    win.univerWorkbook = fWorkbook

    const unsupportedCf = await hydrateLegacyExtras(api, fWorkbook, parsed)

    if (parsed.activeSheetId && fWorkbook.getSheetBySheetId(parsed.activeSheetId)) {
      fWorkbook.setActiveSheet(parsed.activeSheetId)
    }

    if (!editable) {
      fWorkbook.setEditable(false)
    }

    const sheetOrder = Array.isArray(parsed.snapshot.sheetOrder) ? parsed.snapshot.sheetOrder : []
    const chartsBySheetId: Record<string, unknown[]> = {}
    parsed.legacySheets.forEach((legacySheet, index) => {
      const sheetId = sheetOrder[index] || (legacySheet.index !== undefined ? String(legacySheet.index) : '')
      if (sheetId && Array.isArray(legacySheet.chart)) {
        chartsBySheetId[sheetId] = [...legacySheet.chart]
      }
    })
    win.__UNIVER_CHARTS__ = chartsBySheetId

    const imagesBySheetId: Record<string, unknown> = {}
    parsed.legacySheets.forEach((legacySheet, index) => {
      const sheetId = sheetOrder[index] || (legacySheet.index !== undefined ? String(legacySheet.index) : '')
      if (sheetId && legacySheet.images !== undefined) {
        imagesBySheetId[sheetId] = legacySheet.images
      }
    })
    const imageLayer = doc.createElement('div')
    imageLayer.className = 'univer-image-layer'
    const chartLayer = doc.createElement('div')
    chartLayer.className = 'univer-chart-layer'
    if (shell || root) {
      ;(shell || root)!.appendChild(imageLayer)
      ;(shell || root)!.appendChild(chartLayer)
    }
    const getActiveSheetId = () => {
      try {
        return fWorkbook.getActiveSheet()?.getSheetId?.() || ''
      } catch {
        return ''
      }
    }
    let lastActiveSheetId = getActiveSheetId()
    const markChartsDirty = () => {
      if (editable && status.saved()) {
        status.markUnsaved()
      }
    }
    const renderImages = () => {
      imageLayer.textContent = ''
      const sheetId = getActiveSheetId()
      const images = normalizeLegacyImages(imagesBySheetId[sheetId])
      images.forEach(image => {
        const img = doc.createElement('img')
        img.src = image.src
        img.alt = ''
        img.draggable = false
        img.dataset.imageId = image.id
        img.style.left = `${image.left}px`
        img.style.top = `${image.top + (editable ? 34 : 0)}px`
        img.style.width = `${image.width}px`
        img.style.height = `${image.height}px`
        imageLayer.appendChild(img)
      })
    }
    const renderCharts = () => {
      chartLayer.textContent = ''
      const sheetId = getActiveSheetId()
      const rawCharts = chartsBySheetId[sheetId] || []
      let rendered = 0
      rawCharts.forEach((raw, index) => {
        if (rendered >= 20) return
        const model = normalizeChart(raw, index)
        if (!model) return
        rendered++
        const card = doc.createElement('div')
        card.className = 'univer-chart-card'
        card.dataset.chartId = model.id
        card.style.left = `${Math.max(0, model.left)}px`
        card.style.top = `${Math.max(0, model.top) + (editable ? 34 : 0)}px`
        card.style.width = `${model.width}px`
        card.style.height = `${model.height}px`
        const header = doc.createElement('div')
        header.className = 'univer-chart-header'
        const title = doc.createElement('span')
        title.className = 'univer-chart-title'
        title.textContent = model.title
        header.appendChild(title)
        if (editable) {
          const remove = doc.createElement('button')
          remove.type = 'button'
          remove.className = 'univer-chart-delete'
          remove.textContent = '×'
          const deleteLabel = locale.startsWith('zh') ? '删除图表' : 'Delete chart'
          remove.title = deleteLabel
          remove.setAttribute('aria-label', deleteLabel)
          remove.addEventListener('click', event => {
            event.stopPropagation()
            rawCharts.splice(index, 1)
            chartsBySheetId[sheetId] = rawCharts
            renderCharts()
            markChartsDirty()
          })
          header.appendChild(remove)
        }
        const body = doc.createElement('div')
        body.className = 'univer-chart-body'
        body.innerHTML = renderChartSvg(model)
        card.appendChild(header)
        card.appendChild(body)
        chartLayer.appendChild(card)
      })
    }
    renderImages()
    renderCharts()

    const closeChartDialog = () => {
      doc.querySelectorAll('.univer-chart-dialog').forEach(element => element.remove())
    }
    const openChartDialog = () => {
      closeChartDialog()
      const isZh = locale.startsWith('zh')
      const dialogText = isZh
        ? { title: '插入图表', type: '图表类型', name: '标题', insert: '插入', cancel: '取消', error: '请先选择包含数据的单元格区域' }
        : { title: 'Insert Chart', type: 'Chart Type', name: 'Title', insert: 'Insert', cancel: 'Cancel', error: 'Select a range containing data first' }
      const dialog = doc.createElement('div')
      dialog.className = 'univer-chart-dialog'
      dialog.innerHTML = `<div class="univer-chart-dialog-title"></div>
        <label><span class="univer-chart-dialog-type-label"></span><select class="univer-chart-type"><option value="column">Column</option><option value="bar">Bar</option><option value="line">Line</option><option value="area">Area</option><option value="pie">Pie</option><option value="scatter">Scatter</option></select></label>
        <label><span class="univer-chart-dialog-name-label"></span><input class="univer-chart-title-input" type="text" /></label>
        <div class="univer-chart-dialog-error"></div>
        <div class="univer-chart-dialog-actions"><button type="button" class="univer-chart-cancel"></button><button type="button" class="primary univer-chart-confirm"></button></div>`
      const titleElement = dialog.querySelector('.univer-chart-dialog-title') as HTMLElement | null
      const typeLabel = dialog.querySelector('.univer-chart-dialog-type-label') as HTMLElement | null
      const nameLabel = dialog.querySelector('.univer-chart-dialog-name-label') as HTMLElement | null
      const errorElement = dialog.querySelector('.univer-chart-dialog-error') as HTMLElement | null
      const cancelButton = dialog.querySelector('.univer-chart-cancel') as HTMLButtonElement | null
      const confirmButton = dialog.querySelector('.univer-chart-confirm') as HTMLButtonElement | null
      const select = dialog.querySelector('.univer-chart-type') as HTMLSelectElement | null
      const input = dialog.querySelector('.univer-chart-title-input') as HTMLInputElement | null
      if (titleElement) titleElement.textContent = dialogText.title
      if (typeLabel) typeLabel.textContent = dialogText.type
      if (nameLabel) nameLabel.textContent = dialogText.name
      if (cancelButton) cancelButton.textContent = dialogText.cancel
      if (confirmButton) confirmButton.textContent = dialogText.insert
      cancelButton?.addEventListener('click', closeChartDialog)
      confirmButton?.addEventListener('click', () => {
        const range = fWorkbook.getActiveRange?.()
        if (!range) {
          if (errorElement) errorElement.textContent = dialogText.error
          return
        }
        let values: unknown[][] = []
        try {
          values = range.getValues().map(row => row.map(cell => {
            if (cell && typeof cell === 'object') {
              const record = cell as Record<string, unknown>
              return record.v ?? record.m ?? ''
            }
            return cell
          }))
        } catch {
          values = []
        }
        const extracted = extractSeriesFromValues(values)
        if (!extracted.series.length || !extracted.series.some(item => item.values.length > 0)) {
          if (errorElement) errorElement.textContent = dialogText.error
          return
        }
        const type = (select?.value || 'column') as ChartType
        const title = (input?.value || '').trim() || `${type} chart`
        const id = `chart_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
        const sheetId = getActiveSheetId()
        const list = chartsBySheetId[sheetId] || []
        const raw = createLegacyChartEntry({
          id,
          type,
          title,
          categories: extracted.categories,
          series: extracted.series,
          left: 40 + (range.getColumn?.() || 0) * 16 + list.length * 16,
          top: 60 + (range.getRow?.() || 0) * 12 + list.length * 16,
          width: 400,
          height: 260,
          sheetId,
        })
        list.push(raw)
        chartsBySheetId[sheetId] = list
        renderCharts()
        markChartsDirty()
        closeChartDialog()
      })
      ;(shell || root)?.appendChild(dialog)
    }

    const getSnapshotHash = () => {
      try {
        return hashString(stableStringify(fWorkbook.save()))
      } catch {
        return ''
      }
    }

    const getContent = async () => {
      const snapshot = fWorkbook.save()
      const activeSheetId = fWorkbook.getActiveSheet()?.getSheetId?.()
      const extras = extractLegacyExtrasFromSnapshot(snapshot as unknown as UniverWorkbookSnapshot)
      Object.keys(chartsBySheetId).forEach(sheetId => {
        extras[sheetId] = {
          ...(extras[sheetId] || {}),
          chart: chartsBySheetId[sheetId],
        }
      })
      Object.keys(imagesBySheetId).forEach(sheetId => {
        extras[sheetId] = {
          ...(extras[sheetId] || {}),
          images: imagesBySheetId[sheetId] as unknown[],
        }
      })
      Object.keys(unsupportedCf).forEach(sheetId => {
        const base = Array.isArray(extras[sheetId]?.conditionFormatting) ? extras[sheetId].conditionFormatting : []
        extras[sheetId] = {
          ...(extras[sheetId] || {}),
          conditionFormatting: [...base, ...unsupportedCf[sheetId]],
        }
      })
      const serialized = serializeUniverWorkbook(snapshot as unknown as UniverWorkbookSnapshot, {
        activeSheetId,
        locale,
        displayValue: createDisplayValueResolver(fWorkbook),
        extras,
      })
      return JSON.stringify(serialized.legacySheets)
    }

    const saveController = createSaveController({
      bridge,
      status,
      labels,
      getContent,
      onSaved: () => {
        tracker?.reset()
      },
    })

    win.save = saveController.save

    tracker = createDirtyTracker({
      getSnapshotHash,
      onDirty: () => status.markUnsaved(),
      debounceMs: 120,
    })

    try {
      fWorkbook.onCommandExecuted(() => {
        const activeSheetId = getActiveSheetId()
        if (activeSheetId !== lastActiveSheetId) {
          lastActiveSheetId = activeSheetId
          renderImages()
          renderCharts()
        }
        if (!sessionReady) return
        tracker?.schedule()
      })
    } catch {
      // 某些无界面环境不触发命令事件，保存按钮仍可用。
    }

    if (editable) {
      if (saveSlot) {
        saveSlot.textContent = ''
        const saveButton = doc.createElement('button')
        saveButton.type = 'button'
        saveButton.className = 'btn small primary univer-save-btn'
        saveButton.textContent = labels.save
        saveButton.addEventListener('click', () => {
          saveController.save()
        })
        saveSlot.appendChild(saveButton)

        const chartButton = doc.createElement('button')
        chartButton.type = 'button'
        chartButton.className = 'btn small univer-chart-btn'
        chartButton.textContent = labels.chart
        chartButton.addEventListener('click', openChartDialog)
        saveSlot.appendChild(chartButton)
      }

      disposeShortcut = setupSaveShortcut(win, () => {
        saveController.save()
      })
      disposeCloseGuard = setupCloseGuard({
        win,
        saved: status.saved,
        isElectron: !!config.isElectron,
        labels,
      })
    }

    status.markLoaded()

    // 公式引擎会在创建后异步回填计算结果；等待稳定后再建立未保存基线。
    setTimeout(() => {
      tracker?.reset()
      sessionReady = true
    }, 300)
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    win.__UNIVER_ERROR__ = message
    showRuntimeError(root, message)
    status.setStatus(`${labels.saveFailed}: ${message}`)
    throw error
  }

  return {
    dispose: () => {
      disposeTheme?.()
      disposeShortcut?.()
      disposeCloseGuard?.()
      tracker?.dispose()
    },
  }
}

function autoBoot () {
  const win = window as unknown as RuntimeGlobal
  // P3 CSP 适配：优先读取非执行的 application/json 配置块（不依赖内联 script）。
  const config = readUniverEmbedConfig(document)
  if (!config) {
    return
  }
  // 保留全局只读引用供诊断脚本读取（不参与启动判定）。
  win.__UNIVER_EMBED_CONFIG__ = config
  bootUniverRuntime(config).catch(() => {
    // 错误已显示在页面上，此处避免未处理的 Promise 拒绝。
  })
}

if (typeof window !== 'undefined') {
  if (window.document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', autoBoot, { once: true })
  } else {
    autoBoot()
  }
}

export { LocaleType }
