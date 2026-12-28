import { LocaleType, mergeLocales } from '@univerjs/presets'

import CoreEnUS from '@univerjs/preset-sheets-core/locales/en-US'
import CoreZhCN from '@univerjs/preset-sheets-core/locales/zh-CN'
import CoreZhTW from '@univerjs/preset-sheets-core/locales/zh-TW'
import CoreRuRU from '@univerjs/preset-sheets-core/locales/ru-RU'

import FilterEnUS from '@univerjs/preset-sheets-filter/locales/en-US'
import FilterZhCN from '@univerjs/preset-sheets-filter/locales/zh-CN'
import FilterZhTW from '@univerjs/preset-sheets-filter/locales/zh-TW'
import FilterRuRU from '@univerjs/preset-sheets-filter/locales/ru-RU'

import SortEnUS from '@univerjs/preset-sheets-sort/locales/en-US'
import SortZhCN from '@univerjs/preset-sheets-sort/locales/zh-CN'
import SortZhTW from '@univerjs/preset-sheets-sort/locales/zh-TW'
import SortRuRU from '@univerjs/preset-sheets-sort/locales/ru-RU'

import FindReplaceEnUS from '@univerjs/preset-sheets-find-replace/locales/en-US'
import FindReplaceZhCN from '@univerjs/preset-sheets-find-replace/locales/zh-CN'
import FindReplaceZhTW from '@univerjs/preset-sheets-find-replace/locales/zh-TW'
import FindReplaceRuRU from '@univerjs/preset-sheets-find-replace/locales/ru-RU'

import HyperLinkEnUS from '@univerjs/preset-sheets-hyper-link/locales/en-US'
import HyperLinkZhCN from '@univerjs/preset-sheets-hyper-link/locales/zh-CN'
import HyperLinkZhTW from '@univerjs/preset-sheets-hyper-link/locales/zh-TW'
import HyperLinkRuRU from '@univerjs/preset-sheets-hyper-link/locales/ru-RU'

import DataValidationEnUS from '@univerjs/preset-sheets-data-validation/locales/en-US'
import DataValidationZhCN from '@univerjs/preset-sheets-data-validation/locales/zh-CN'
import DataValidationZhTW from '@univerjs/preset-sheets-data-validation/locales/zh-TW'
import DataValidationRuRU from '@univerjs/preset-sheets-data-validation/locales/ru-RU'

import ConditionalFormattingEnUS from '@univerjs/preset-sheets-conditional-formatting/locales/en-US'
import ConditionalFormattingZhCN from '@univerjs/preset-sheets-conditional-formatting/locales/zh-CN'
import ConditionalFormattingZhTW from '@univerjs/preset-sheets-conditional-formatting/locales/zh-TW'
import ConditionalFormattingRuRU from '@univerjs/preset-sheets-conditional-formatting/locales/ru-RU'

import DrawingEnUS from '@univerjs/preset-sheets-drawing/locales/en-US'
import DrawingZhCN from '@univerjs/preset-sheets-drawing/locales/zh-CN'
import DrawingZhTW from '@univerjs/preset-sheets-drawing/locales/zh-TW'
import DrawingRuRU from '@univerjs/preset-sheets-drawing/locales/ru-RU'

import NoteEnUS from '@univerjs/preset-sheets-note/locales/en-US'
import NoteZhCN from '@univerjs/preset-sheets-note/locales/zh-CN'
import NoteZhTW from '@univerjs/preset-sheets-note/locales/zh-TW'
import NoteRuRU from '@univerjs/preset-sheets-note/locales/ru-RU'

import TableEnUS from '@univerjs/preset-sheets-table/locales/en-US'
import TableZhCN from '@univerjs/preset-sheets-table/locales/zh-CN'
import TableZhTW from '@univerjs/preset-sheets-table/locales/zh-TW'
import TableRuRU from '@univerjs/preset-sheets-table/locales/ru-RU'

export const UNIVER_LOCALES = {
  [LocaleType.EN_US]: mergeLocales(
    CoreEnUS, FilterEnUS, SortEnUS, FindReplaceEnUS, HyperLinkEnUS,
    DataValidationEnUS, ConditionalFormattingEnUS, DrawingEnUS, NoteEnUS, TableEnUS,
  ),
  [LocaleType.ZH_CN]: mergeLocales(
    CoreZhCN, FilterZhCN, SortZhCN, FindReplaceZhCN, HyperLinkZhCN,
    DataValidationZhCN, ConditionalFormattingZhCN, DrawingZhCN, NoteZhCN, TableZhCN,
  ),
  [LocaleType.ZH_TW]: mergeLocales(
    CoreZhTW, FilterZhTW, SortZhTW, FindReplaceZhTW, HyperLinkZhTW,
    DataValidationZhTW, ConditionalFormattingZhTW, DrawingZhTW, NoteZhTW, TableZhTW,
  ),
  [LocaleType.RU_RU]: mergeLocales(
    CoreRuRU, FilterRuRU, SortRuRU, FindReplaceRuRU, HyperLinkRuRU,
    DataValidationRuRU, ConditionalFormattingRuRU, DrawingRuRU, NoteRuRU, TableRuRU,
  ),
}

export function getUniverLocaleType (locale: string) {
  if (locale === 'zh-CN') return LocaleType.ZH_CN
  if (locale === 'zh-TW') return LocaleType.ZH_TW
  if (locale === 'ru-RU') return LocaleType.RU_RU
  return LocaleType.EN_US
}
