// /* Dubuqi Note Vue Repl sandbox patch */
(() => {
  const params = new URLSearchParams(location.search)
  const appletId = String(params.get('id') || '').slice(0, 120)
  const initialTheme = params.get('theme') === 'dark' ? 'dark' : 'light'
  const initialPalette = String(params.get('palette') || 'blue').replace(/[^a-z0-9_-]/gi, '').slice(0, 40) || 'blue'
  const doc = document.documentElement
  let currentTheme = initialTheme
  let currentPalette = initialPalette

  doc.classList.remove('dark', 'light')
  doc.classList.add(currentTheme)
  doc.setAttribute('app-theme', currentTheme)
  doc.setAttribute('data-palette', currentPalette)

  const hooks = new Map()
  const registerHook = (name, handler) => {
    if (typeof handler !== 'function') return
    if (!hooks.has(name)) hooks.set(name, new Set())
    hooks.get(name).add(handler)
  }
  const removeHook = (name, handler) => hooks.get(name)?.delete(handler)
  const callHook = (name) => {
    for (const handler of hooks.get(name) || []) {
      try { handler() } catch (error) { console.warn('[extension-repl] hook failed', error) }
    }
  }
  const debounce = (handler, wait) => {
    let timer = 0
    const wrapped = function (...args) {
      clearTimeout(timer)
      timer = setTimeout(() => handler.apply(this, args), wait)
    }
    wrapped.cancel = () => clearTimeout(timer)
    return wrapped
  }
  const toast = Object.freeze({
    show (type, content, timeout) {
      const normalizedType = type === 'warning' ? 'warning' : 'info'
      const text = String(content == null ? '' : content).slice(0, 2000)
      const safeTimeout = typeof timeout === 'number' && Number.isFinite(timeout) ? Math.min(10000, Math.max(0, timeout)) : undefined
      window.parent.postMessage({ source: 'yn-repl-applet', id: appletId, type: 'toast', toastType: normalizedType, content: text, timeout: safeTimeout }, '*')
    },
    hide () {},
  })
  const ctx = Object.freeze({
    theme: Object.freeze({ getColorScheme: () => currentTheme }),
    registerHook,
    removeHook,
    ui: Object.freeze({ useToast: () => toast }),
    lib: Object.freeze({ lodash: Object.freeze({ debounce }) }),
    utils: Object.freeze({ path: Object.freeze({ join: (...parts) => parts.filter(Boolean).join('/').replaceAll('//', '/') }) }),
  })
  Object.defineProperty(window, 'ctx', { configurable: false, enumerable: false, value: ctx, writable: false })

  let toastWindowStart = 0
  let toastWindowCount = 0
  window.resize = (height) => {
    const value = Number(height)
    if (!Number.isFinite(value)) return
    window.parent.postMessage({ source: 'yn-repl-applet', id: appletId, type: 'resize', height: Math.min(20000, Math.max(20, Math.floor(value))) }, '*')
  }

  window.addEventListener('message', event => {
    if (event.source === window.parent && event.data && event.data.source === 'yn-repl-host' && event.data.id === appletId) {
      if (event.data.type === 'theme') {
        const theme = event.data.theme === 'dark' ? 'dark' : 'light'
        const palette = String(event.data.palette || currentPalette).replace(/[^a-z0-9_-]/gi, '').slice(0, 40) || 'blue'
        currentTheme = theme
        currentPalette = palette
        doc.classList.remove('dark', 'light')
        doc.classList.add(theme)
        doc.setAttribute('app-theme', theme)
        doc.setAttribute('data-palette', palette)
        callHook('THEME_CHANGE')
        callHook('PALETTE_CHANGE')
      }
      return
    }

    const frame = document.querySelector('.iframe-container>iframe')
    if (!frame || event.source !== frame.contentWindow || event.origin !== 'null') return
    const data = event.data
    if (!data || typeof data !== 'object') return
    if (data.action === 'yn-resize') {
      window.resize(data.height)
    } else if (data.action === 'yn-toast') {
      const now = Date.now()
      if (!toastWindowStart || now - toastWindowStart >= 1000) {
        toastWindowStart = now
        toastWindowCount = 0
      }
      if (toastWindowCount >= 10) return
      toastWindowCount++
      toast.show(data.type, data.content, data.timeout)
    }
  })

  window.addEventListener('load', () => {
    window.parent.postMessage({ source: 'yn-repl-applet', id: appletId, type: 'ready' }, '*')
  }, { once: true })
})()
