import type { HostCtx } from './host'

export const messages = {
  en: {
    'kroki.image-url': 'Kroki Image URL Template',
    'kroki.image-url-desc': 'URL template with {type} and {payload} placeholders. HTTPS public servers or local http://localhost Kroki services are supported.',
    'premium-tip': 'Kroki is a premium feature.',
    'premium-action': 'Upgrade to unlock',
    'loading': 'Rendering Kroki diagram…',
    'load-failed': 'Failed to render Kroki diagram',
    'http-error': 'HTTP %s',
    'retry': 'Retry',
    'invalid-template': 'Invalid Kroki URL template (must be http(s):// and include {type} and {payload})',
    'invalid-type': 'Unsupported diagram type: %s',
    'completion-a': '/ ``` Kroki Format (```[lang] with --kroki--)',
    'completion-b': '/ ``` kroki Format (```kroki)',
  },
  'zh-CN': {
    'kroki.image-url': 'Kroki 图片地址模板',
    'kroki.image-url-desc': '包含 {type} 与 {payload} 占位符的 URL 模板；支持公共 HTTPS 服务或本地 http://localhost 自建 Kroki 服务（经宿主代理请求）。',
    'premium-tip': 'Kroki 为高级版功能。',
    'premium-action': '升级解锁',
    'loading': '正在渲染 Kroki 图表…',
    'load-failed': 'Kroki 图表渲染失败',
    'http-error': 'HTTP %s',
    'retry': '重试',
    'invalid-template': 'Kroki 地址模板无效（需为 http(s):// 且包含 {type} 与 {payload} 占位符）',
    'invalid-type': '不支持的图表类型：%s',
    'completion-a': '/ ``` Kroki 格式（```[lang] + --kroki-- 标记）',
    'completion-b': '/ ``` kroki 格式（```kroki 代码块）',
  },
  'zh-TW': {
    'kroki.image-url': 'Kroki 圖片網址範本',
    'kroki.image-url-desc': '包含 {type} 與 {payload} 預留位置的 URL 範本；支援公共 HTTPS 服務或本地 http://localhost 自建 Kroki 服務。',
    'premium-tip': 'Kroki 為進階版功能。',
    'premium-action': '升級解鎖',
    'loading': '正在渲染 Kroki 圖表…',
    'load-failed': 'Kroki 圖表渲染失敗',
    'http-error': 'HTTP %s',
    'retry': '重試',
    'invalid-template': 'Kroki 網址範本無效（需為 http(s):// 且包含 {type} 與 {payload}）',
    'invalid-type': '不支援的圖表類型：%s',
    'completion-a': '/ ``` Kroki 格式（```[lang] + --kroki-- 標記）',
    'completion-b': '/ ``` kroki 格式（```kroki 程式碼區塊）',
  },
  ru: {
    'kroki.image-url': 'Шаблон URL изображения Kroki',
    'kroki.image-url-desc': 'URL-шаблон с плейсхолдерами {type} и {payload}; поддерживаются публичные HTTPS-серверы и локальные http://localhost.',
    'premium-tip': 'Kroki доступен в расширенной версии.',
    'premium-action': 'Получить доступ',
    'loading': 'Отрисовка диаграммы Kroki…',
    'load-failed': 'Не удалось отрисовать диаграмму Kroki',
    'http-error': 'HTTP %s',
    'retry': 'Повторить',
    'invalid-template': 'Неверный шаблон URL Kroki (должен начинаться с http(s):// и содержать {type} и {payload})',
    'invalid-type': 'Неподдерживаемый тип диаграммы: %s',
    'completion-a': '/ ``` Формат Kroki (```[lang] с --kroki--)',
    'completion-b': '/ ``` Формат kroki (блок ```kroki)',
  },
} as const

export type KrokiMessages = typeof messages.en

export function createKrokiI18n (ctx: HostCtx) {
  return ctx.i18n.createI18n<Record<keyof KrokiMessages, string>>(messages, 'en')
}
