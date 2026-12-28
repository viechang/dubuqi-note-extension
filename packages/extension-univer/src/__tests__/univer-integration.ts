import { describe, expect, it } from 'vitest'
import { LocaleType, LogLevel, Univer, UniverInstanceType } from '@univerjs/core'
import { UniverDocsPlugin } from '@univerjs/docs'
import { UniverFormulaEnginePlugin } from '@univerjs/engine-formula'
import { UniverSheetsPlugin } from '@univerjs/sheets'
import { UniverSheetsFormulaPlugin } from '@univerjs/sheets-formula'
import {
  legacyToUniverSnapshot,
  parseWorkbookContent,
  serializeUniverWorkbook,
  univerSnapshotToLegacySheets,
} from '../shared/converter'
import type { LuckysheetSheet } from '../shared/types'

function createHeadlessUniver () {
  const univer = new Univer({
    locale: LocaleType.EN_US,
    locales: { [LocaleType.EN_US]: {} },
    logLevel: LogLevel.ERROR,
  })
  univer.registerPlugin(UniverDocsPlugin)
  univer.registerPlugin(UniverFormulaEnginePlugin)
  univer.registerPlugin(UniverSheetsPlugin)
  univer.registerPlugin(UniverSheetsFormulaPlugin)
  return univer
}

async function waitForFormula (getValue: () => unknown, expected: unknown, timeout = 3000) {
  const start = Date.now()
  while (Date.now() - start < timeout) {
    if (getValue() === expected) {
      return
    }
    await new Promise(resolve => setTimeout(resolve, 30))
  }
  expect(getValue()).toBe(expected)
}

function createSampleWorkbook (): LuckysheetSheet[] {
  return [{
    name: 'Budget',
    color: '#00aa00',
    status: 1,
    order: 0,
    index: 'Sheet_Budget',
    zoomRatio: 1,
    config: {
      merge: { '0_0': { r: 0, c: 0, rs: 1, cs: 2 } },
      rowlen: { 0: 28 },
      columnlen: { 0: 110 },
      rowhidden: {},
      colhidden: {},
      borderInfo: [],
    },
    frozen: { type: 'row' },
    celldata: [
      { r: 0, c: 0, v: { v: 'Item', m: 'Item', ct: { fa: 'General', t: 's' }, bl: 1, bg: '#eeeeee' } },
      { r: 1, c: 0, v: { v: 10, m: '10', ct: { fa: 'General', t: 'n' } } },
      { r: 2, c: 0, v: { v: 20, m: '20', ct: { fa: 'General', t: 'n' } } },
      { r: 3, c: 0, v: { v: 30, m: '30', f: '=SUM(A2:A3)', ct: { fa: 'General', t: 'n' } } },
    ],
  }, {
    name: 'Summary',
    color: '',
    status: 0,
    order: 1,
    index: 'Sheet_Summary',
    hide: 1,
    celldata: [
      { r: 0, c: 0, v: { v: 'Done', m: 'Done', ct: { fa: 'General', t: 's' } } },
    ],
  }]
}

describe('Univer headless integration with converted workbooks', () => {
  it('loads converted snapshots into Univer, calculates formulas and round-trips back', async () => {
    const legacy = createSampleWorkbook()
    const converted = legacyToUniverSnapshot(legacy)
    const univer = createHeadlessUniver()
    const workbook = univer.createUnit(UniverInstanceType.UNIVER_SHEET, converted.snapshot)

    await waitForFormula(() => {
      const snapshot = workbook.getSnapshot()
      return snapshot.sheets.Sheet_Budget.cellData['3']['0']?.v
    }, 30)

    const snapshot = workbook.getSnapshot()
    const budget = snapshot.sheets.Sheet_Budget
    expect(budget.cellData['0']['0']?.v).toBe('Item')
    expect(budget.cellData['3']['0']?.f).toBe('=SUM(A2:A3)')
    expect(budget.cellData['3']['0']?.v).toBe(30)
    expect(budget.cellData['3']['0']?.t).toBe(2)
    expect(budget.mergeData).toEqual([{ startRow: 0, startColumn: 0, endRow: 0, endColumn: 1 }])
    expect(budget.rowData['0']?.h).toBe(28)
    expect(budget.columnData['0']?.w).toBe(110)
    expect(budget.freeze?.ySplit).toBe(1)
    expect(snapshot.sheets.Sheet_Summary.hidden).toBe(1)

    const titleStyle = snapshot.styles?.[String(budget.cellData['0']['0']?.s)] as any
    expect(titleStyle).toMatchObject({ bl: 1, bg: { rgb: '#eeeeee' } })

    // 序列化回旧格式并检查关键字段
    const serialized = serializeUniverWorkbook(snapshot, {
      activeSheetId: 'Sheet_Budget',
      displayValue: (_sheetId, row, col) => (row === 3 && col === 0 ? '30' : null),
    })
    expect(serialized.legacySheets).toHaveLength(2)
    const backBudget = serialized.legacySheets[0]
    expect(backBudget.name).toBe('Budget')
    expect(backBudget.frozen).toEqual({ type: 'row' })
    const backCells = new Map(backBudget.celldata!.map(item => [`${item.r}_${item.c}`, item.v]))
    expect(backCells.get('0_0')).toMatchObject({ v: 'Item', bl: 1, bg: '#eeeeee', mc: { r: 0, c: 0, rs: 1, cs: 2 } })
    expect(backCells.get('3_0')).toMatchObject({ v: 30, m: '30', f: '=SUM(A2:A3)', ct: { fa: 'General', t: 'n' } })

    // 带 __univer 的文件再次打开时走快照路径，并仍能正常加载到 Univer
    const parsed = parseWorkbookContent(JSON.stringify(serialized.legacySheets), { activeSheetId: 'Sheet_Budget' })
    expect(parsed.source).toBe('snapshot')
    expect(parsed.activeSheetId).toBe('Sheet_Budget')
    const univer2 = createHeadlessUniver()
    const workbook2 = univer2.createUnit(UniverInstanceType.UNIVER_SHEET, parsed.snapshot)
    await waitForFormula(() => workbook2.getSnapshot().sheets.Sheet_Budget.cellData['3']['0']?.v, 30)
    const snapshot2 = workbook2.getSnapshot()
    expect(snapshot2.sheets.Sheet_Budget.cellData['3']['0']?.v).toBe(30)
    expect(snapshot2.sheets.Sheet_Budget.mergeData).toHaveLength(1)
    expect(univerSnapshotToLegacySheets(snapshot2, { activeSheetId: 'Sheet_Budget' })[0].config?.merge).toEqual({
      '0_0': { r: 0, c: 0, rs: 1, cs: 2 },
    })
  })

  it('recalculates edited formulas in Univer and serializes the updated value', async () => {
    const converted = legacyToUniverSnapshot(createSampleWorkbook())
    const univer = createHeadlessUniver()
    const workbook = univer.createUnit(UniverInstanceType.UNIVER_SHEET, converted.snapshot)
    await waitForFormula(() => workbook.getSnapshot().sheets.Sheet_Budget.cellData['3']['0']?.v, 30)

    const worksheet = workbook.getActiveSheet()
    // 触发公式重算（通过 Univer 的单元格更新命令）
    const { ICommandService, SetRangeValuesCommand } = await import('@univerjs/core').then(async core => {
      const sheets = await import('@univerjs/sheets')
      return { ...core, SetRangeValuesCommand: sheets.SetRangeValuesCommand }
    })
    const injector = univer.__getInjector()
    const commandService = injector.get(ICommandService)
    await commandService.executeCommand(SetRangeValuesCommand.id, {
      unitId: workbook.getUnitId(),
      subUnitId: worksheet.getSheetId(),
      range: { startRow: 1, startColumn: 0, endRow: 1, endColumn: 0 },
      value: { v: 100, t: 2 },
    })

    await waitForFormula(() => workbook.getSnapshot().sheets.Sheet_Budget.cellData['3']['0']?.v, 120)
    const serialized = serializeUniverWorkbook(workbook.getSnapshot(), { activeSheetId: 'Sheet_Budget' })
    const backCells = new Map(serialized.legacySheets[0].celldata!.map(item => [`${item.r}_${item.c}`, item.v]))
    expect(backCells.get('1_0')?.v).toBe(100)
    expect(backCells.get('3_0')?.v).toBe(120)
  })
})
