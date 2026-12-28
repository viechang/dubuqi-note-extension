import { describe, expect, it } from 'vitest'
import {
  extractLegacyExtrasFromSnapshot,
  legacyToUniverSnapshot,
  parseWorkbookContent,
  serializeUniverWorkbook,
  univerSnapshotToLegacySheets,
} from '../shared/converter'
import { createDefaultLegacySheet, createDefaultLegacyWorkbook } from '../shared/default-workbook'
import { computeLegacyHash } from '../shared/hash'
import { CellValueType, HorizontalAlign, VerticalAlign, WrapStrategy } from '../shared/types'

function createRichLegacyWorkbook () {
  const sheet1 = {
    name: 'Data',
    color: '#ff0000',
    status: 1,
    order: 0,
    index: 'Sheet_Data',
    defaultRowHeight: 21,
    defaultColWidth: 80,
    zoomRatio: 1.25,
    scrollLeft: 12,
    scrollTop: 34,
    config: {
      merge: {
        '0_0': { r: 0, c: 0, rs: 2, cs: 2 },
      },
      rowlen: { 0: 30, 1: 18 },
      columnlen: { 0: 120, 2: 64 },
      rowhidden: { 5: 0 },
      colhidden: { 6: 1 },
      borderInfo: [
        {
          rangeType: 'cell',
          value: {
            row_index: 1,
            col_index: 1,
            l: { style: 1, color: 'rgb(255, 0, 0)' },
            b: { style: 8, color: '#00ff00' },
          },
        },
        {
          rangeType: 'range',
          borderType: 'border-all',
          color: '#0000ff',
          style: '1',
          range: [{ row: [2, 3], column: [2, 3] }],
        },
      ],
      customWidth: { 1: 1 },
    },
    frozen: { type: 'rangeBoth', range: { row_focus: 1, column_focus: 0 } },
    celldata: [
      { r: 0, c: 0, v: { v: 'Title', m: 'Title', ct: { fa: 'General', t: 'g' }, bl: 1, fs: 16, fc: '#112233', bg: '#ffeeaa', ht: 0, vt: 0, tb: 1 } },
      { r: 0, c: 2, v: { v: 12.5, m: '12.50', ct: { fa: '0.00', t: 'n' }, it: 1, un: 1, st: 1, ht: 1, vt: 1, tb: 0, ff: 'Arial' } },
      { r: 1, c: 2, v: { v: 3, m: '3', ct: { fa: 'General', t: 'n' }, f: '=SUM(A1:A2)' } },
      { r: 2, c: 0, v: { v: '00123', m: '00123', ct: { fa: '@', t: 's' } } },
      { r: 2, c: 1, v: { v: true, m: 'TRUE', ct: { fa: 'General', t: 'b' } } },
      { r: 3, c: 0, v: { v: 0, m: '0', ct: { fa: 'General', t: 'n' }, tr: { a: 30, v: 0 }, customKey: { a: 1 } } },
      { r: 1, c: 1, v: { mc: { r: 0, c: 0 } } },
    ],
    luckysheet_select_save: [{ row: [0, 0], column: [0, 0] }],
    luckysheet_conditionformat_save: [{ type: 'default', conditionName: 'textContains', cellrange: [{ row: [0, 3], column: [0, 2] }], conditionValue: ['Title'], format: { textColor: '#000', cellColor: '#ff0' } }],
    dataVerification: { '2_1': { type: 'dropdown', type2: null, value1: 'A,B', value2: '' } },
    hyperlink: { '0_0': { linkType: 'external', linkAddress: 'https://example.com', linkTooltip: 'Example' } },
    chart: [{ chart_id: 'chart1', width: 400, height: 250, left: 10, top: 20, chartOptions: { chartType: 'column' } }],
    customSheetField: 'keep-me',
  }
  const sheet2 = {
    name: 'Second',
    color: '',
    status: 0,
    order: 1,
    hide: 1,
    index: 'Sheet_Second',
    data: [
      [{ v: 'x', m: 'x', ct: { fa: 'General', t: 's' } }, null],
      [null, { v: 2, m: '2', ct: { fa: 'General', t: 'n' } }],
    ],
    config: { merge: {}, rowlen: {}, rowhidden: {} },
    frozen: { type: 'row' },
  }
  return [sheet1, sheet2]
}

describe('Luckysheet compatible workbook converter', () => {
  it('converts a default workbook and round-trips it losslessly', () => {
    const legacy = createDefaultLegacyWorkbook()
    const converted = legacyToUniverSnapshot(legacy)
    expect(converted.snapshot.sheetOrder).toEqual(['Sheet1'])
    expect(converted.snapshot.sheets.Sheet1.name).toBe('Sheet1')
    expect(converted.snapshot.sheets.Sheet1.rowCount).toBeGreaterThanOrEqual(1000)
    expect(converted.snapshot.sheets.Sheet1.defaultRowHeight).toBe(19)
    expect(converted.snapshot.sheets.Sheet1.defaultColumnWidth).toBe(73)

    const serialized = serializeUniverWorkbook(converted.snapshot, { savedAt: '2026-12-24T00:00:00.000Z' })
    expect(serialized.legacySheets).toHaveLength(1)
    expect(serialized.legacySheets[0].name).toBe('Sheet1')
    expect(serialized.legacySheets[0].__univer).toBeTruthy()
    expect(serialized.legacySheets[0].__univerMeta?.legacyHash).toBe(serialized.legacyHash)
    expect(computeLegacyHash(serialized.legacySheets)).toBe(serialized.legacyHash)

    const parsed = parseWorkbookContent(JSON.stringify(serialized.legacySheets))
    expect(parsed.source).toBe('snapshot')
    expect(parsed.needsHydration).toBe(false)
    expect(parsed.snapshot.sheetOrder).toEqual(['Sheet1'])
  })

  it('maps multi-sheet metadata, active sheet, freeze, rows/columns and merges', () => {
    const legacy = createRichLegacyWorkbook()
    const { snapshot, activeSheetId } = legacyToUniverSnapshot(legacy)
    expect(snapshot.sheetOrder).toEqual(['Sheet_Data', 'Sheet_Second'])
    expect(activeSheetId).toBe('Sheet_Data')

    const dataSheet = snapshot.sheets.Sheet_Data
    expect(dataSheet.name).toBe('Data')
    expect(dataSheet.tabColor).toBe('#ff0000')
    expect(dataSheet.hidden).toBe(0)
    expect(dataSheet.zoomRatio).toBe(1.25)
    expect(dataSheet.scrollLeft).toBe(12)
    expect(dataSheet.scrollTop).toBe(34)
    expect(dataSheet.defaultRowHeight).toBe(21)
    expect(dataSheet.defaultColumnWidth).toBe(80)
    expect(dataSheet.freeze).toEqual({ xSplit: 1, ySplit: 2, startRow: 2, startColumn: 1 })
    expect(dataSheet.mergeData).toEqual([{ startRow: 0, startColumn: 0, endRow: 1, endColumn: 1 }])
    expect(dataSheet.rowData['0'].h).toBe(30)
    expect(dataSheet.rowData['5'].hd).toBe(1)
    expect(dataSheet.columnData['0'].w).toBe(120)
    expect(dataSheet.columnData['6'].hd).toBe(1)

    const second = snapshot.sheets.Sheet_Second
    expect(second.hidden).toBe(1)
    expect(second.freeze).toEqual({ xSplit: 0, ySplit: 1, startRow: 1, startColumn: 0 })
    expect(second.cellData['0']['0'].v).toBe('x')
    expect(second.cellData['1']['1'].v).toBe(2)

    // 转换回旧格式
    const back = univerSnapshotToLegacySheets(snapshot, { activeSheetId })
    expect(back).toHaveLength(2)
    expect(back[0].index).toBe('Sheet_Data')
    expect(back[0].status).toBe(1)
    expect(back[1].status).toBe(0)
    expect(back[1].hide).toBe(1)
    expect(back[0].frozen).toEqual({ type: 'rangeBoth', range: { row_focus: 1, column_focus: 0 } })
    expect(back[1].frozen).toEqual({ type: 'row' })
    expect(back[0].config?.merge).toEqual({ '0_0': { r: 0, c: 0, rs: 2, cs: 2 } })
    expect(back[0].config?.rowlen).toMatchObject({ 0: 30, 1: 18 })
    expect(back[0].config?.columnlen).toMatchObject({ 0: 120, 2: 64 })
    expect(back[0].config?.rowhidden).toEqual({ 5: 0 })
    expect(back[0].config?.colhidden).toEqual({ 6: 0 })
    expect(back[0].config?.customWidth).toEqual({ 1: 1 })
    expect(back[0].customSheetField).toBe('keep-me')
    expect(back[0].luckysheet_select_save).toEqual([{ row: [0, 0], column: [0, 0] }])
    expect(back[0].chart).toEqual(legacy[0].chart)
    expect(back[0].luckysheet_conditionformat_save).toEqual(legacy[0].luckysheet_conditionformat_save)
    expect(back[0].dataVerification).toEqual(legacy[0].dataVerification)
    expect(back[0].hyperlink).toEqual(legacy[0].hyperlink)
  })

  it('maps cell values, formulas, styles, number formats and borders', () => {
    const { snapshot } = legacyToUniverSnapshot(createRichLegacyWorkbook())
    const sheet = snapshot.sheets.Sheet_Data
    const title = sheet.cellData['0']['0']
    expect(title.v).toBe('Title')
    expect(title.t).toBe(CellValueType.STRING)
    const titleStyle = snapshot.styles![String(title.s)]!
    expect(titleStyle).toMatchObject({
      bl: 1,
      fs: 16,
      cl: { rgb: '#112233' },
      bg: { rgb: '#ffeeaa' },
      ht: HorizontalAlign.CENTER,
      vt: VerticalAlign.MIDDLE,
      tb: WrapStrategy.WRAP,
    })

    const number = sheet.cellData['0']['2']
    const numberStyle = snapshot.styles![String(number.s)]!
    expect(number.v).toBe(12.5)
    expect(number.t).toBe(CellValueType.NUMBER)
    expect(numberStyle).toMatchObject({
      it: 1,
      ul: { s: 1 },
      st: { s: 1 },
      ht: HorizontalAlign.LEFT,
      vt: VerticalAlign.TOP,
      tb: WrapStrategy.OVERFLOW,
      ff: 'Arial',
      n: { pattern: '0.00' },
    })

    const formula = sheet.cellData['1']['2']
    expect(formula.f).toBe('=SUM(A1:A2)')
    expect(formula.v).toBe(3)
    expect(formula.t).toBe(CellValueType.NUMBER)

    const forcedString = sheet.cellData['2']['0']
    expect(forcedString.v).toBe('00123')
    expect(forcedString.t).toBe(CellValueType.FORCE_STRING)

    const booleanCell = sheet.cellData['2']['1']
    expect(booleanCell.v).toBe(true)
    expect(booleanCell.t).toBe(CellValueType.BOOLEAN)

    const extraCell = sheet.cellData['3']['0']
    expect(extraCell.custom?.__ynLegacy?.extra).toEqual({ customKey: { a: 1 } })
    expect(snapshot.styles![String(extraCell.s)]!.tr).toEqual({ a: 30, v: 0 })

    // 边框：单元格边框 + 区域边框
    const bordered = snapshot.styles![String(sheet.cellData['1']['1'].s)]!
    expect(bordered.bd).toMatchObject({
      l: { s: 1, cl: { rgb: 'rgb(255, 0, 0)' } },
      b: { s: 8, cl: { rgb: '#00ff00' } },
    })
    const regionBorder = snapshot.styles![String(sheet.cellData['2']['2'].s)]!
    expect(regionBorder.bd).toMatchObject({
      l: { s: 1, cl: { rgb: '#0000ff' } },
      r: { s: 1, cl: { rgb: '#0000ff' } },
      t: { s: 1, cl: { rgb: '#0000ff' } },
      b: { s: 1, cl: { rgb: '#0000ff' } },
    })

    const back = univerSnapshotToLegacySheets(snapshot, { activeSheetId: 'Sheet_Data' })
    const backCells = new Map(back[0].celldata!.map(item => [`${item.r}_${item.c}`, item.v]))
    expect(backCells.get('0_0')).toMatchObject({ v: 'Title', m: 'Title', bl: 1, fs: 16, fc: '#112233', bg: '#ffeeaa', ht: 0, vt: 0, tb: 1 })
    expect(backCells.get('0_2')).toMatchObject({ v: 12.5, ct: { fa: '0.00', t: 'n' }, it: 1, un: 1, st: 1, ht: 1, vt: 1, tb: 0, ff: 'Arial' })
    expect(backCells.get('1_2')).toMatchObject({ v: 3, f: '=SUM(A1:A2)', ct: { fa: 'General', t: 'n' } })
    expect(backCells.get('2_0')).toMatchObject({ v: '00123', ct: { fa: '@', t: 's' }, qp: 1 })
    expect(backCells.get('2_1')).toMatchObject({ v: true, ct: { fa: 'General', t: 'b' } })
    expect(backCells.get('3_0')).toMatchObject({ customKey: { a: 1 }, tr: { a: 30, v: 0 } })
    expect(backCells.get('0_0')?.mc).toEqual({ r: 0, c: 0, rs: 2, cs: 2 })
    expect(backCells.get('1_1')?.mc).toEqual({ r: 0, c: 0 })
    const borderEntries = back[0].config?.borderInfo || []
    expect(borderEntries).toEqual(expect.arrayContaining([
      expect.objectContaining({
        rangeType: 'cell',
        value: expect.objectContaining({
          row_index: 1,
          col_index: 1,
          l: { style: 1, color: 'rgb(255, 0, 0)' },
          b: { style: 8, color: '#00ff00' },
        }),
      }),
    ]))
  })

  it('uses display value resolver when saving from Univer snapshot', () => {
    const legacy = createDefaultLegacyWorkbook()
    legacy[0].celldata = [
      { r: 0, c: 0, v: { v: 0.25, m: '25%', ct: { fa: '0%', t: 'n' } } },
    ]
    const { snapshot } = legacyToUniverSnapshot(legacy)
    const back = univerSnapshotToLegacySheets(snapshot, {
      displayValue: (_sheetId, row, col) => (row === 0 && col === 0 ? '25%' : null),
    })
    expect(back[0].celldata?.[0].v.m).toBe('25%')
  })

  it('extracts hyperlinks, data validation and conditional formatting resources', () => {
    const legacy = createRichLegacyWorkbook()
    const { snapshot } = legacyToUniverSnapshot(legacy)
    // 模拟 Univer 运行后的快照：富文本超链接 + 数据验证 / 条件格式资源
    snapshot.sheets.Sheet_Data.cellData!['0']['0'].p = {
      body: {
        dataStream: 'Title\r\n',
        customRanges: [{ startIndex: 0, endIndex: 5, rangeType: 0, properties: { url: 'https://example.com', tooltip: 'Example' } }],
      },
    }
    snapshot.resources = [
      {
        name: 'SHEET_DATA_VALIDATION_PLUGIN',
        data: JSON.stringify({
          Sheet_Data: [{
            uid: 'dv1',
            type: 'list',
            formula1: '["A","B"]',
            allowInvalid: false,
            showDropDown: true,
            ranges: [{ startRow: 2, startColumn: 1, endRow: 2, endColumn: 1 }],
          }],
        }),
      },
      {
        name: 'SHEET_CONDITIONAL_FORMATTING_PLUGIN',
        data: JSON.stringify({
          Sheet_Data: [{
            cfId: 'cf1',
            stopIfTrue: false,
            ranges: [{ startRow: 0, startColumn: 0, endRow: 3, endColumn: 2 }],
            rule: {
              type: 'highlightCell',
              subType: 'text',
              operator: 'containsText',
              value: 'Title',
              style: { cl: { rgb: '#000000' }, bg: { rgb: '#ffff00' } },
            },
          }],
        }),
      },
    ]

    const extras = extractLegacyExtrasFromSnapshot(snapshot)
    expect(extras.Sheet_Data.hyperlink).toEqual({
      '0_0': { linkType: 'external', linkAddress: 'https://example.com', linkTooltip: 'Example' },
    })
    expect(extras.Sheet_Data.dataVerification).toMatchObject({
      '2_1': { type: 'dropdown', type2: null, value1: 'A,B', prohibitInput: true },
    })
    expect(extras.Sheet_Data.conditionFormatting).toEqual([
      expect.objectContaining({
        type: 'default',
        conditionName: 'textContains',
        conditionValue: ['Title'],
        format: { textColor: '#000000', cellColor: '#ffff00' },
      }),
    ])

    const back = univerSnapshotToLegacySheets(snapshot, {
      activeSheetId: 'Sheet_Data',
      extras,
    })
    expect(back[0].hyperlink).toEqual(extras.Sheet_Data.hyperlink)
    expect(back[0].dataVerification).toEqual(extras.Sheet_Data.dataVerification)
    expect(back[0].luckysheet_conditionformat_save).toEqual(extras.Sheet_Data.conditionFormatting)
  })

  it('falls back to legacy conversion when __univer snapshot hash no longer matches', () => {
    const converted = legacyToUniverSnapshot(createRichLegacyWorkbook())
    const serialized = serializeUniverWorkbook(converted.snapshot, { activeSheetId: converted.activeSheetId })
    const file = JSON.parse(JSON.stringify(serialized.legacySheets))
    expect(parseWorkbookContent(JSON.stringify(file)).source).toBe('snapshot')

    // 模拟旧版 Luckysheet 打开后修改并保存：__univer 过期但旧字段已变
    file[0].celldata[0].v.v = 'Edited by legacy editor'
    const parsed = parseWorkbookContent(JSON.stringify(file))
    expect(parsed.source).toBe('legacy')
    expect(parsed.needsHydration).toBe(true)
    expect(parsed.snapshot.sheets.Sheet_Data.cellData['0']['0'].v).toBe('Edited by legacy editor')
  })

  it('supports raw Univer snapshots, empty files and invalid JSON', () => {
    const converted = legacyToUniverSnapshot(createDefaultLegacyWorkbook())
    const raw = parseWorkbookContent(JSON.stringify(converted.snapshot))
    expect(raw.source).toBe('snapshot')
    expect(raw.snapshot.sheetOrder).toEqual(['Sheet1'])

    const empty = parseWorkbookContent('')
    expect(empty.source).toBe('legacy')
    expect(empty.snapshot.sheetOrder).toEqual(['Sheet1'])

    expect(() => parseWorkbookContent('{bad json')).toThrow(/Invalid workbook JSON/)
    expect(() => parseWorkbookContent('{"foo":1}')).toThrow(/Unsupported workbook format/)
  })

  it('handles default sheet factory and duplicate/missing sheet ids', () => {
    const sheet = createDefaultLegacySheet('Custom', 'CustomId', 2)
    expect(sheet.name).toBe('Custom')
    expect(sheet.index).toBe('CustomId')
    expect(sheet.order).toBe(2)
    expect(sheet.data).toHaveLength(20)
    expect(sheet.data?.[0]).toHaveLength(14)

    const converted = legacyToUniverSnapshot([
      { name: 'A', index: 'dup', celldata: [] },
      { name: 'B', index: 'dup', celldata: [] },
      { name: 'C', celldata: [] },
    ])
    expect(converted.snapshot.sheetOrder).toEqual(['dup', 'Sheet_2', 'Sheet_3'])
  })

  it('maps numeric font family indices, point font sizes and hidden flags with 0 value', () => {
    const sheets = [{
      name: 'FontHidden',
      status: 1,
      order: 0,
      index: 'FH',
      config: {
        rowlen: {},
        rowhidden: { 2: 0, 3: 1 },
        colhidden: { 4: 0 },
      },
      celldata: [
        { r: 0, c: 0, v: { v: 'Arial text', m: 'Arial text', ct: { fa: 'General', t: 'g' }, fs: 11, ff: 1 } },
        { r: 1, c: 0, v: { v: 'Song font', m: 'Song font', ct: { fa: 'General', t: 'g' }, fs: 10, ff: 9 } },
        { r: 2, c: 0, v: { v: 'Default font', m: 'Default font', ct: { fa: 'General', t: 'g' }, fs: 12, ff: 0 } },
      ],
    }]
    const { snapshot } = legacyToUniverSnapshot(sheets)
    const sheet = snapshot.sheets.FH
    const c0 = sheet.cellData['0']['0']
    expect(snapshot.styles![String(c0.s)]).toMatchObject({ ff: 'Arial', fs: 11 })
    expect(snapshot.styles![String(sheet.cellData['1']['0'].s)]).toMatchObject({ ff: '新宋体', fs: 10 })
    expect(snapshot.styles![String(sheet.cellData['2']['0'].s)]).toMatchObject({ ff: 'Times New Roman', fs: 12 })
    expect(sheet.rowData['2'].hd).toBe(1)
    expect(sheet.rowData['3'].hd).toBe(1)
    expect(sheet.columnData['4'].hd).toBe(1)

    const back = univerSnapshotToLegacySheets(snapshot)
    expect(back[0].config?.rowhidden).toEqual({ 2: 0, 3: 0 })
    expect(back[0].config?.colhidden).toEqual({ 4: 0 })
    const map = new Map(back[0].celldata!.map(item => [`${item.r}_${item.c}`, item.v]))
    expect(map.get('0_0')).toMatchObject({ ff: 'Arial', fs: 11, ct: { fa: 'General', t: 'g' } })
    expect(map.get('1_0')).toMatchObject({ ff: '新宋体', fs: 10 })
  })

  it('loads and round-trips inline rich text strings (inlineStr) without losing text', () => {
    const inlineCt = { fa: 'General', t: 'inlineStr', s: [{ v: 'Rich ', bl: 1 }, { v: 'Text', fc: '#ff0000' }] }
    const legacy = [{
      name: 'Inline',
      index: 'Inline',
      celldata: [{ r: 0, c: 0, v: { m: 'Rich Text', ct: inlineCt } }],
    }]
    const { snapshot } = legacyToUniverSnapshot(legacy)
    expect(snapshot.sheets.Inline.cellData['0']['0'].v).toBe('Rich Text')
    expect(snapshot.sheets.Inline.cellData['0']['0'].t).toBe(CellValueType.STRING)

    const unchanged = univerSnapshotToLegacySheets(snapshot)
    expect(unchanged[0].celldata?.[0].v.ct).toEqual(inlineCt)
    expect(unchanged[0].celldata?.[0].v.v).toBe('Rich Text')

    // 用户在 Univer 中修改了富文本单元格的值后，应保存新值而不是旧富文本。
    snapshot.sheets.Inline.cellData!['0']['0'].v = 'Changed'
    snapshot.sheets.Inline.cellData!['0']['0'].t = CellValueType.STRING
    const changed = univerSnapshotToLegacySheets(snapshot)
    expect(changed[0].celldata?.[0].v.v).toBe('Changed')
    expect(changed[0].celldata?.[0].v.ct?.t).not.toBe('inlineStr')
  })

  it('regenerates stale calcChain from formulas, keeps comments and preserves wrapper formats', () => {
    const legacy = [{
      name: 'Calc',
      index: 'CalcSheet',
      calcChain: [{ r: 99, c: 99, index: 'OldSheet' }],
      celldata: [
        { r: 0, c: 0, v: { v: 5, m: '5', ct: { fa: 'General', t: 'n' }, f: '=2+3', ps: { value: 'comment', isshow: false } } },
        { r: 1, c: 0, v: { v: 1, m: '1', ct: { fa: 'General', t: 'n' } } },
      ],
    }]
    const { snapshot } = legacyToUniverSnapshot(legacy)
    const back = univerSnapshotToLegacySheets(snapshot)
    expect(back[0].calcChain).toEqual([{
      r: 0,
      c: 0,
      index: 'CalcSheet',
      color: 'w',
      parent: null,
      chidren: {},
      times: 0,
    }])
    expect(back[0].celldata?.[0].v.ps).toEqual({ value: 'comment', isshow: false })

    // 删除公式后 calcChain 不应残留
    snapshot.sheets.CalcSheet.cellData!['0']['0'].f = undefined
    expect(univerSnapshotToLegacySheets(snapshot)[0].calcChain).toEqual([])

    const raw = JSON.stringify(legacy)
    expect(parseWorkbookContent(`{"data":${raw}}`).snapshot.sheetOrder).toEqual(['CalcSheet'])
    expect(parseWorkbookContent(`{"sheets":${raw}}`).snapshot.sheetOrder).toEqual(['CalcSheet'])
  })

  it('preserves legacy text_content/text_length data validation items through custom rules', () => {
    const legacy = [{
      name: 'DV',
      index: 'DVS',
      celldata: [],
      dataVerification: {
        '1_0': { type: 'text_content', type2: 'include', value1: 'Luckysheet', value2: '', hintText: 'must include' },
      },
    }]
    const { snapshot } = legacyToUniverSnapshot(legacy)
    snapshot.resources = [{
      name: 'SHEET_DATA_VALIDATION_PLUGIN',
      data: JSON.stringify({
        DVS: [{
          uid: 'dv-custom',
          type: 'custom',
          formula1: '=ISNUMBER(SEARCH("Luckysheet",A2))',
          allowInvalid: false,
          ranges: [{ startRow: 1, startColumn: 0, endRow: 1, endColumn: 0 }],
          legacyItem: legacy[0].dataVerification['1_0'],
        }, {
          uid: 'dv-custom2',
          type: 'custom',
          formula1: '=LEN(B2)>=3',
          ranges: [{ startRow: 1, startColumn: 1, endRow: 1, endColumn: 1 }],
          legacyItem: { type: 'text_length', type2: 'gte', value1: '3', value2: '' },
        }],
      }),
    }]
    const extras = extractLegacyExtrasFromSnapshot(snapshot)
    expect(extras.DVS.dataVerification).toEqual({
      '1_0': { type: 'text_content', type2: 'include', value1: 'Luckysheet', value2: '', hintText: 'must include' },
      '1_1': { type: 'text_length', type2: 'gte', value1: '3', value2: '' },
    })
    const back = univerSnapshotToLegacySheets(snapshot, { extras })
    expect(back[0].dataVerification).toEqual(extras.DVS.dataVerification)
  })

  it('opens the repository legacy sample file (help/test.univer) and round-trips it', () => {
    const fs = require('fs') as typeof import('fs')
    const path = require('path') as typeof import('path')
    const samplePath = path.resolve(process.cwd(), 'help/test.univer')
    const content = fs.readFileSync(samplePath, 'utf-8')
    const parsed = parseWorkbookContent(content, { locale: 'zh-CN' })
    expect(parsed.source).toBe('legacy')
    expect(parsed.snapshot.sheetOrder.length).toBeGreaterThan(0)
    const serialized = serializeUniverWorkbook(parsed.snapshot, { activeSheetId: parsed.activeSheetId })
    const reopened = parseWorkbookContent(JSON.stringify(serialized.legacySheets))
    expect(reopened.source).toBe('snapshot')
    expect(reopened.snapshot.sheetOrder).toEqual(parsed.snapshot.sheetOrder)
  })
})
