/**
 * 让内置的 Vue Repl 扩展适配 Dubuqi Note 的 Applet 沙箱。
 *
 * 上游扩展的 `vue --applet--` 入口会创建同源 iframe，并从父窗口直接读取完整 ctx。
 * 本脚本把 Markdown 小工具改为在受限的不透明源沙箱中自动运行，同时让 Vue SFC 的
 * 编译预览位于独立的不透明源 iframe。扩展编辑 `.vueapp.zip` 的可信编辑器入口仍在
 * 原窗口内工作，只把预览代码限制在一个不再持有宿主 ctx 的沙箱里。
 *
 * 脚本对上游打包产物做确定性替换，重复执行不会继续改写文件。
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const EXTENSION_DIR = ROOT
const EDITOR_JS = path.join(EXTENSION_DIR, 'editor/index.js')
const EDITOR_HTML = path.join(EXTENSION_DIR, 'editor/index.html')
const APPLET_BOOTSTRAP = path.join(EXTENSION_DIR, 'editor/applet-bootstrap.js')
const APPLET_HTML = path.join(EXTENSION_DIR, 'editor/applet.html')
const RUNTIME_DATA_URL = path.join(EXTENSION_DIR, 'editor/runtime-data-url.js')
const VUE_RUNTIME = path.join(EXTENSION_DIR, 'editor/vue.runtime.esm-browser.js')
const MAIN_JS = path.join(EXTENSION_DIR, 'main/index.js')
const REPL_PATCH_MARKER = '/* Dubuqi Note Vue Repl sandbox patch */'
const EMBED_POST_TO_FRAME = '__YN_EMBED_POST_TO_FRAME__'

function read (file) {
  return fs.readFileSync(file, 'utf8')
}

function writeIfChanged (file, before, after, label) {
  if (before === after) {
    process.stdout.write(`${label}: already applied\n`)
    return
  }
  fs.writeFileSync(file, after)
  process.stdout.write(`${label}: applied\n`)
}

function replaceRequired (source, from, to, label) {
  if (source.includes(to)) {
    return source
  }
  if (!source.includes(from)) {
    throw new Error(`Vue Repl patch pattern not found: ${label}`)
  }
  return source.replace(from, to)
}

function patchEditorBundle () {
  const source = read(EDITOR_JS)
  if (source.includes(REPL_PATCH_MARKER)) {
    for (const forbidden of [
      '["allow-forms","allow-modals","allow-pointer-lock","allow-popups","allow-same-origin"',
      'window.parent.ctx',
      'window.parent.parent',
      'ev.origin)',
    ]) {
      if (source.includes(forbidden)) {
        throw new Error(`Vue Repl patch marker exists but unpatched content remains: ${forbidden}`)
      }
    }
    writeIfChanged(EDITOR_JS, source, source, 'Vue Repl editor bundle patch')
    return
  }

  let next = source
  next = replaceRequired(
    next,
    '["allow-forms","allow-modals","allow-pointer-lock","allow-popups","allow-same-origin","allow-scripts","allow-top-navigation-by-user-activation"].join(" ")',
    '["allow-forms","allow-modals","allow-scripts"].join(" ")',
    'preview sandbox flags',
  )
  const replyPattern = 'parent.postMessage({ ...payload }, ev.origin)'
  next = replaceRequired(next, replyPattern, "parent.postMessage({ ...payload }, '*')", 'preview reply target')
  next = replaceRequired(
    next,
    'let { action, cmd_id } = ev.data',
    "if (ev.source !== parent) return\\n          let { action, cmd_id } = ev.data",
    'preview message source check',
  )
  next = replaceRequired(
    next,
    "if (action === 'eval') {",
    "if (action === 'set_theme') {\\n              document.documentElement.className = String(ev.data.args && ev.data.args.theme || '')\\n              return send_ok()\\n            }\\n            if (action === 'reload') {\\n              location.reload()\\n              return\\n            }\\n            if (action === 'eval') {",
    'preview theme and reload messages',
  )
  next = replaceRequired(
    next,
    '<head>\\n    <style>\\n      html.dark',
    '<head>\\n    <meta http-equiv=\\"Content-Security-Policy\\" content=\\"default-src &#39;none&#39;; script-src &#39;unsafe-inline&#39; data: blob:; style-src &#39;unsafe-inline&#39;; img-src data: blob:; font-src data:; media-src data: blob:; connect-src &#39;none&#39;; frame-src &#39;none&#39;; object-src &#39;none&#39;; base-uri &#39;none&#39;; form-action &#39;none&#39;; worker-src &#39;none&#39;\\">\\n    <style>\\n      html.dark',
    'preview document CSP',
  )
  next = replaceRequired(
    next,
    'lr((()=>a.value),(e=>{var t;const r=null==(t=u.contentDocument)?void 0:t.documentElement;r&&(r.className=e)}))',
    'lr((()=>a.value),(e=>{d&&d.iframe_command("set_theme",{theme:e})}))',
    'preview theme bridge',
  )
  next = replaceRequired(
    next,
    't({reload:function(){var e;null==(e=u.contentWindow)||e.location.reload()}})',
    't({reload:function(){d&&d.iframe_command("reload",{})}})',
    'preview reload bridge',
  )
  next = replaceRequired(
    next,
    't.trim()&&n&&setTimeout((()=>{window.document.body.scrollHeight<200&&n.resize(200),n._console.error(t)}),500)',
    'false&&t.trim()&&n&&setTimeout((()=>{window.document.body.scrollHeight<200&&n.resize(200),n._console.error(t)}),500)',
    'remove cross-origin preview DOM access',
  )

  const useCodeStart = 'const wU="window.useYnCtx = (opts) => {'
  const useCodeEnd = '";function NU(){'
  const start = next.indexOf(useCodeStart)
  const end = next.indexOf(useCodeEnd, start)
  if (start < 0 || end < 0) {
    throw new Error(`Vue Repl patch pattern not found: useYnCtx bridge (${start}, ${end})`)
  }
  const restrictedUseCode = `window.useYnCtx = (opts) => {
  document.documentElement.setAttribute('app-theme', document.documentElement.className)

  if (!window._themeObserve) {
    window._themeObserve = new MutationObserver(() => {
      if (document.documentElement.className !== document.documentElement.getAttribute('app-theme')) {
        document.documentElement.setAttribute('app-theme', document.documentElement.className)
      }
    })
    window._themeObserve.observe(document.documentElement, { attributes: true })
  }

  return Object.freeze({
    ui: Object.freeze({
      useToast: () => Object.freeze({
        show (type, content, timeout) {
          window.parent.postMessage({
            action: 'yn-toast',
            type: typeof type === 'string' ? type.slice(0, 20) : 'info',
            content: String(content == null ? '' : content).slice(0, 2000),
            timeout: typeof timeout === 'number' && Number.isFinite(timeout) ? timeout : undefined,
          }, '*')
        },
        hide () {},
      }),
    }),
    resize (height) {
      if (typeof window.resize === 'function') window.resize(height)
    },
  })
}`
  next = next.slice(0, start) + `const wU=${JSON.stringify(restrictedUseCode)}` + next.slice(end + 1)

  const importCode = `
          window._console = console;
          window.resize = (h) => {
            const height = h || window.document.body.scrollHeight
            window.parent.postMessage({ action: 'yn-resize', height }, '*')
          }
        `
  next = replaceRequired(
    next,
    '        window._console = console;\\n          window.resize = (h) => {\\n            const height = h || window.document.body.scrollHeight\\n            window.parent.resize(height)\\n          }\\n        ',
    JSON.stringify(importCode).slice(1, -1),
    'preview resize bridge',
  )

  const runtimeUrlFrom = 'defaultVueRuntimeURL:(e="/vue.runtime.esm-browser.js",nU.utils.path.join("/extensions/"+"@viechang/extension-repl".replace(/\\//g,"$"),"editor",e||""))'
  const runtimeUrlTo = 'defaultVueRuntimeURL:window.__REPL_VUE_RUNTIME_URL__||nU.utils.path.join("/extensions/"+"@viechang/extension-repl".replace(/\\//g,"$"),"editor","vue.runtime.esm-browser.js"),defaultVueServerRendererURL:window.__REPL_VUE_RUNTIME_URL__||nU.utils.path.join("/extensions/"+"@viechang/extension-repl".replace(/\\//g,"$"),"editor","vue.runtime.esm-browser.js")'
  next = replaceRequired(next, runtimeUrlFrom, runtimeUrlTo, 'Vue runtime URL')

  next = `${REPL_PATCH_MARKER}\n${next}`
  writeIfChanged(EDITOR_JS, source, next, 'Vue Repl editor bundle patch')
}

function patchTrustedEditorHtml () {
  const source = read(EDITOR_HTML)
  let next = source
  if (!next.includes(REPL_PATCH_MARKER)) {
    const bridge = `    <script>
      // ${REPL_PATCH_MARKER}
      // The SFC preview is cross-origin to this trusted editor page. Only the
      // two presentation messages below are accepted from that child frame.
      (() => {
        const getPreviewFrame = () => document.querySelector('.iframe-container>iframe')
        window.addEventListener('message', event => {
          const frame = getPreviewFrame()
          if (!frame || event.source !== frame.contentWindow || event.origin !== 'null') return
          const data = event.data
          if (!data || data.action !== 'yn-toast') return
          const type = data.type === 'warning' ? 'warning' : 'info'
          const content = String(data.content == null ? '' : data.content).slice(0, 2000)
          const timeout = typeof data.timeout === 'number' && Number.isFinite(data.timeout) ? Math.min(10000, Math.max(0, data.timeout)) : undefined
          window.ctx.ui.useToast().show(type, content, timeout)
        })
      })()
    </script>
`
    const withBridge = next.replace('  </body>', `${bridge}  </body>`)
    if (withBridge === next) {
      throw new Error('Vue Repl trusted editor HTML has no closing body tag')
    }
    next = withBridge
  }

  // 可信编辑器里的预览同样是受限 iframe。复用不含宿主能力的离线 Vue
  // 运行时，避免内层 CSP 为加载宿主路径而放开 script-src 'self'。
  if (!next.includes('src="./runtime-data-url.js"')) {
    const indexScript = '<script type="text/javascript" src="./index.js"></script>'
    if (!next.includes(indexScript)) {
      throw new Error('Vue Repl trusted editor HTML has no index script')
    }
    next = next.replace(indexScript, `<script src="./runtime-data-url.js"></script>\n    ${indexScript}`)
  }

  writeIfChanged(EDITOR_HTML, source, next, 'Vue Repl trusted editor bridge')
}

function patchEditorImportMap () {
  const source = read(EDITOR_JS)
  if (source.includes('m.vue=d')) {
    writeIfChanged(EDITOR_JS, source, source, 'Vue Repl offline import map')
    return
  }
  const from = 'setImportMap(e){this.state.files[Dj].code=JSON.stringify(e,null,2)}'
  const to = 'setImportMap(e){const i=e&&typeof e==="object"&&!Array.isArray(e)?{...e}:{},m=i.imports&&typeof i.imports==="object"&&!Array.isArray(i.imports)?{...i.imports}:{},d=window.__REPL_VUE_RUNTIME_URL__;if(d){m.vue=d;m["vue/server-renderer"]=d}i.imports=m;this.state.files[Dj].code=JSON.stringify(i,null,2)}'
  const next = replaceRequired(source, from, to, 'editor import map')
  writeIfChanged(EDITOR_JS, source, next, 'Vue Repl offline import map')
}

function generateRuntimeDataUrl () {
  const runtimeBase64 = fs.readFileSync(VUE_RUNTIME).toString('base64')
  const source = `// ${REPL_PATCH_MARKER}
window.__REPL_VUE_RUNTIME_URL__ = 'data:text/javascript;base64,${runtimeBase64}'
`
  const before = fs.existsSync(RUNTIME_DATA_URL) ? read(RUNTIME_DATA_URL) : ''
  writeIfChanged(RUNTIME_DATA_URL, before, source, 'Vue Repl offline runtime URL')
}

function generateAppletBootstrap () {
  const source = `// ${REPL_PATCH_MARKER}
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
`
  const before = fs.existsSync(APPLET_BOOTSTRAP) ? read(APPLET_BOOTSTRAP) : ''
  writeIfChanged(APPLET_BOOTSTRAP, before, source, 'Vue Repl applet bootstrap')
}

function generateAppletHtml () {
  const source = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self' 'unsafe-inline' 'unsafe-eval' data:; style-src 'self' 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:; connect-src 'none'; frame-src 'self' data: blob:; object-src 'none'; base-uri 'none'; form-action 'none'; worker-src 'none'">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Vue Repl Applet</title>
    <style>
      html, body { padding: 0; margin: 0; overflow: hidden; }
      #app { height: 100vh; }
    </style>
    <link rel="stylesheet" href="./style.css">
  </head>
  <body>
    <div id="app"></div>
    <script src="./runtime-data-url.js"></script>
    <script src="./applet-bootstrap.js"></script>
    <script src="./index.js"></script>
  </body>
</html>
`
  const before = fs.existsSync(APPLET_HTML) ? read(APPLET_HTML) : ''
  writeIfChanged(APPLET_HTML, before, source, 'Vue Repl applet document')
}

function patchMainBundle () {
  const source = read(MAIN_JS)
  let next = source

  // 标签从旧补丁（run-applet / applet-paused）与上游原文统一收敛到 applet-error，
  // 这样已经在旧补丁上的产物也能重新生成。
  next = next.replace(
    /"vue-file":"Vue Repl Application File"(?:,"run-applet":"[^"]*")?(?:,"applet-paused":"[^"]*")?(?:,"applet-error":"[^"]*")?/,
    '"vue-file":"Vue Repl Application File","applet-error":"Vue applet failed to load."',
  )
  next = next.replace(
    /"file-type":"文件类型: "(?:,"run-applet":"[^"]*")?(?:,"applet-paused":"[^"]*")?(?:,"applet-error":"[^"]*")?/,
    '"file-type":"文件类型: ","applet-error":"Vue 小工具加载失败。"',
  )
  if (!next.includes('"applet-error":"Vue applet failed to load."') || !next.includes('"applet-error":"Vue 小工具加载失败。"')) {
    throw new Error('Vue Repl patch pattern not found: applet labels')
  }

  const titleExpr = 'firstLine.replace("<!--","").replace("-->","").replace("--applet--","").trim()'
  const replacement = `/* yn-repl-applet:start */const l=md=>{const fallback=md.renderer.rules.fence.bind(md.renderer.rules),{defineComponent,h,ref,watch,onBeforeUnmount}=i.lib.vue;const attrNames=new Set(["title","aria-label","aria-describedby","role","tabindex"]);const safeAttrs=attrs=>{const out={};if(!attrs||typeof attrs!=="object"||Array.isArray(attrs))return out;for(const [name,value] of Object.entries(attrs)){const key=name.trim().toLowerCase();if(attrNames.has(key)&&typeof value==="string"&&value.trim())out[key]=value.trim().slice(0,500)}return out};const hash=code=>{let value=2166136261;for(let index=0;index<code.length;index++){value^=code.charCodeAt(index);value=Math.imul(value,16777619)}return (value>>>0).toString(36)};const Applet=defineComponent({name:"ExtensionReplApplet",props:{appletId:String,code:String,attrs:Object},setup(props){const iframe=ref(),visible=ref(false);let toastWindowStart=0,toastWindowCount=0,resizeWindowStart=0,resizeWindowCount=0,messageWindow=null;const show=()=>{visible.value=true},hide=()=>{visible.value=false};const presentation=()=>({theme:i.theme.getColorScheme()==="dark"?"dark":"light",palette:document.documentElement.getAttribute("data-palette")||"blue"});const sendTheme=()=>{iframe.value&&iframe.value.contentWindow&&iframe.value.contentWindow.postMessage({source:"yn-repl-host",id:props.appletId,type:"theme",...presentation()},"*")};const allowToast=()=>{const now=Date.now();if(!toastWindowStart||now-toastWindowStart>=1000){toastWindowStart=now;toastWindowCount=0}if(toastWindowCount>=10)return false;toastWindowCount++;return true};const allowResize=()=>{const now=Date.now();if(!resizeWindowStart||now-resizeWindowStart>=1000){resizeWindowStart=now;resizeWindowCount=0}if(resizeWindowCount>=60)return false;resizeWindowCount++;return true};const onMessage=event=>{if(!iframe.value||event.source!==iframe.value.contentWindow||event.origin!=="null")return;const data=event.data;if(!data||data.source!=="yn-repl-applet"||data.id!==props.appletId)return;if(data.type==="resize"){const height=Number(data.height);if(Number.isFinite(height)&&allowResize()&&iframe.value)iframe.value.height=String(Math.min(20000,Math.max(20,Math.floor(height))))}else if(data.type==="toast"&&allowToast()){const type=data.toastType==="warning"?"warning":"info",content=String(data.content||"").slice(0,2000),timeout=Number(data.timeout);i.ui.useToast().show(type,content,Number.isFinite(timeout)?Math.min(10000,Math.max(0,timeout)):undefined)}};const unbindMessageWindow=()=>{if(messageWindow){messageWindow.removeEventListener("message",onMessage);messageWindow=null}};i.registerHook("DOC_SWITCHED",hide);i.registerHook("VIEW_BEFORE_REFRESH",hide);i.registerHook("VIEW_RENDERED",show);i.registerHook("THEME_CHANGE",sendTheme);i.registerHook("PALETTE_CHANGE",sendTheme);watch(iframe,element=>{unbindMessageWindow();if(!element)return;messageWindow=(element.ownerDocument&&element.ownerDocument.defaultView)||window;messageWindow.addEventListener("message",onMessage)},{flush:"post"});onBeforeUnmount(()=>{unbindMessageWindow();i.removeHook("DOC_SWITCHED",hide);i.removeHook("VIEW_BEFORE_REFRESH",hide);i.removeHook("VIEW_RENDERED",show);i.removeHook("THEME_CHANGE",sendTheme);i.removeHook("PALETTE_CHANGE",sendTheme);if(iframe.value)iframe.value.removeAttribute("src")});return()=>{if(!visible.value)return null;const view=presentation(),src=r("applet.html")+"?"+new URLSearchParams({id:props.appletId,theme:view.theme,palette:view.palette}).toString()+"#vue-sfc-code="+encodeURIComponent(props.code);return h("iframe",{...props.attrs,ref:iframe,title:props.attrs&&props.attrs.title||"Vue Repl Applet",style:"width: 100%; border: none; display: block;",frameBorder:"0",height:"120",sandbox:"allow-scripts allow-forms allow-modals",src,onload:sendTheme,onerror:()=>{i.ui.useToast().show("warning",n.t("applet-error"))}})}}});md.renderer.rules.fence=(tokens,idx,options,env,slf)=>{const token=tokens[idx],code=token.content.trim(),firstLine=code.split(String.fromCharCode(10))[0].trim();if(token.info!=="vue"||!firstLine.includes("--applet--")||env.safeMode)return fallback(tokens,idx,options,env,slf);const title=${titleExpr};const node=h(Applet,{appletId:"repl-"+idx+"-"+hash(code),code,attrs:safeAttrs(token.meta&&token.meta.attrs)});return title?h("fieldset",{class:"extension-repl-applet-wrapper"},[h("legend",{},"Applet: "+title),h("div",{class:"extension-repl-applet"},node)]):node}}/* yn-repl-applet:end */`
  const blockStart = '/* yn-repl-applet:start */'
  const blockEnd = '/* yn-repl-applet:end */'
  const relayedReplacement = replacement.replace(
    'const sendTheme=()=>{iframe.value&&iframe.value.contentWindow&&iframe.value.contentWindow.postMessage({source:"yn-repl-host",id:props.appletId,type:"theme",...presentation()},"*")}',
    `const postToFrame=message=>{const element=iframe.value,target=element&&element.contentWindow;if(!element||!target)return;const ownerWindow=element.ownerDocument&&element.ownerDocument.defaultView;const relay=ownerWindow&&ownerWindow[${JSON.stringify(EMBED_POST_TO_FRAME)}];if(ownerWindow&&ownerWindow!==window&&typeof relay==="function")relay(target,message,[]);else target.postMessage(message,"*")};const sendTheme=()=>{postToFrame({source:"yn-repl-host",id:props.appletId,type:"theme",...presentation()})};`,
  )
  if (relayedReplacement === replacement) {
    throw new Error('Vue Repl patch pattern not found: applet theme relay')
  }
  const endMarker = '}},s="<script setup>'

  const markedStart = next.indexOf(blockStart)
  if (markedStart >= 0) {
    const markedEnd = next.indexOf(blockEnd, markedStart)
    if (markedEnd < 0) {
      throw new Error('Vue Repl patch block start found without block end')
    }
    next = next.slice(0, markedStart) + relayedReplacement + next.slice(markedEnd + blockEnd.length)
  } else {
    const end = next.indexOf(endMarker)
    if (end < 0) {
      throw new Error('Vue Repl patch pattern not found: markdown fence handler end')
    }
    const legacyStart = next.indexOf('const l=md=>{const fallback=md.renderer.rules.fence.bind(md.renderer.rules),')
    const originalStart = next.indexOf('const l=e=>{const t=e.renderer.rules.fence.bind(e.renderer.rules);')
    const start = legacyStart >= 0 ? legacyStart : originalStart
    if (start < 0 || start > end) {
      throw new Error(`Vue Repl patch pattern not found: markdown fence handler (${start}, ${end})`)
    }
    next = next.slice(0, start) + relayedReplacement + next.slice(end + 2)
  }

  if (!next.includes(REPL_PATCH_MARKER)) {
    next = `${REPL_PATCH_MARKER}\n${next}`
  }
  if (next.includes('const l=e=>') || next.includes('window.addEventListener("message",onMessage)')) {
    throw new Error('Vue Repl main fence patch was not replaced')
  }
  if (next.indexOf(blockStart) !== next.lastIndexOf(blockStart) || next.indexOf(blockEnd) !== next.lastIndexOf(blockEnd)) {
    throw new Error('Vue Repl main fence patch block duplicated')
  }
  writeIfChanged(MAIN_JS, source, next, 'Vue Repl main bundle patch')
}

patchEditorBundle()
patchEditorImportMap()
patchTrustedEditorHtml()
generateRuntimeDataUrl()
generateAppletBootstrap()
generateAppletHtml()
patchMainBundle()

// Keep the generated bootstrap and replacement script self-describing when
// downstream distribution checks print content hashes.
for (const file of [RUNTIME_DATA_URL, APPLET_BOOTSTRAP, APPLET_HTML]) {
  const digest = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0, 12)
  process.stdout.write(`  ${path.relative(ROOT, file)} sha256:${digest}\n`)
}
