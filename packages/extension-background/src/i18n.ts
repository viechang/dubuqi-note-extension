import type { HostCtx } from './host'

export const messages = {
  en: {
    'group-title': 'Background',
    'path-title': 'Background: image path or HTTPS URL',
    'path-desc': 'Local image file path (via desktop image bridge) or https:// image URL',
    'opacity-title': 'Background: opacity',
    'opacity-desc': 'Overlay opacity from 0 to 1 (higher values may reduce text readability)',
    'toggle-title': 'Background: Toggle Background Image',
    'toggle-https-only': 'Remote background images must use HTTPS (CSP img-src policy)',
    'toggle-invalid-data': 'Unsupported data: image format (only base64 raster/SVG images allowed)',
    'toggle-invalid-scheme': 'Unsupported URL scheme for background image',
    'toggle-bridge-missing': 'Local background images require the desktop image bridge (dialog.readImageDataUrl)',
    'toggle-load-failed': 'Failed to load background image: %s',
  },
  'zh-CN': {
    'group-title': '背景图片',
    'path-title': '背景：图片路径或 HTTPS 地址',
    'path-desc': '本地图片文件路径（经桌面端图片桥读取）或 https:// 图片地址',
    'opacity-title': '背景：不透明度',
    'opacity-desc': '背景图不透明度（0~1，过高可能影响文字阅读）',
    'toggle-title': '背景：切换背景图',
    'toggle-https-only': '远程背景图请使用 HTTPS 地址（CSP img-src 策略限制）',
    'toggle-invalid-data': '不支持的 data: 图片格式（仅允许 base64 编码的图片）',
    'toggle-invalid-scheme': '背景图不支持该 URL 协议（支持本地路径、https: 与图片 data:）',
    'toggle-bridge-missing': '本地背景图需要桌面端图片读取桥（dialog.readImageDataUrl）',
    'toggle-load-failed': '背景图加载失败：%s',
  },
  'zh-TW': {
    'group-title': '背景圖片',
    'path-title': '背景：圖片路徑或 HTTPS 網址',
    'path-desc': '本機圖片檔案路徑（經桌面端圖片橋讀取）或 https:// 圖片網址',
    'opacity-title': '背景：不透明度',
    'opacity-desc': '背景圖不透明度（0~1，過高可能影響文字閱讀）',
    'toggle-title': '背景：切換背景圖',
    'toggle-https-only': '遠端背景圖請使用 HTTPS 網址（CSP img-src 策略限制）',
    'toggle-invalid-data': '不支援的 data: 圖片格式（僅允許 base64 編碼的圖片）',
    'toggle-invalid-scheme': '背景圖不支援該 URL 通訊協定（支援本地路徑、https: 與圖片 data:）',
    'toggle-bridge-missing': '本地背景圖需要桌面端圖片讀取橋（dialog.readImageDataUrl）',
    'toggle-load-failed': '背景圖載入失敗：%s',
  },
  ru: {
    'group-title': 'Фоновое изображение',
    'path-title': 'Фон: путь к изображению или HTTPS URL',
    'path-desc': 'Путь к локальному файлу изображения или URL https://',
    'opacity-title': 'Фон: непрозрачность',
    'opacity-desc': 'Непрозрачность фона от 0 до 1 (слишком высокое значение снижает читаемость текста)',
    'toggle-title': 'Фон: переключить фоновое изображение',
    'toggle-https-only': 'Удалённые фоновые изображения должны использовать HTTPS (политика CSP img-src)',
    'toggle-invalid-data': 'Неподдерживаемый формат data: (разрешены только base64-изображения)',
    'toggle-invalid-scheme': 'Неподдерживаемая схема URL для фонового изображения',
    'toggle-bridge-missing': 'Для локальных фоновых изображений требуется мост чтения изображений (dialog.readImageDataUrl)',
    'toggle-load-failed': 'Не удалось загрузить фоновое изображение: %s',
  },
} as const

export type BackgroundMessages = typeof messages.en

export function createBackgroundI18n (ctx: HostCtx) {
  return ctx.i18n.createI18n<Record<keyof BackgroundMessages, string>>(messages, 'en')
}
