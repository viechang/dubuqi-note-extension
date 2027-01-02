/**
 * Draw.io 自定义编辑器内嵌页入口（运行于 /extensions/.../editor/index.html 外部脚本，无内联脚本）。
 * 与外层 Vue 组件通过同源 postMessage（channel=dubuqi-drawio-editor）通信，
 * 与内部 draw.io iframe 使用官方 embed JSON 协议（load / autosave / save / export），
 * 不再依赖 App.prototype 补丁或 nodeRequire/@electron/remote。
 */
import { errorMessage, getExtensionBasePath, type HostCtx, type HostDoc } from './host'
import { decodeSvgExportPayload, DRAWIO_CHANNEL, getDrawioFileKind, normalizePngBase64Payload, resolveDrawioViewerSource } from './drawio-core'
import { createDrawioI18n } from './i18n'

function getHostCtxForFrame (): HostCtx {
  const w = window as unknown as { opener?: Window | null, parent?: Window }
  const openerCtx = w.opener ? (w.opener as unknown as { ctx?: HostCtx }).ctx : undefined
  const parentCtx = w.parent ? (w.parent as unknown as { ctx?: HostCtx }).ctx : undefined
  const ctx = openerCtx || parentCtx
  if (!ctx) throw new Error('Host window.ctx is unavailable for Draw.io editor')
  return ctx
}

interface DrawioMessage {
  event?: string
  format?: string
  xml?: string
  data?: string
}

function isRecord (v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === 'object' && !Array.isArray(v)
}

function showFatal (message: string) {
  document.body.innerHTML = ''
  const pre = document.createElement('pre')
  pre.style.padding = '16px'
  pre.style.whiteSpace = 'pre-wrap'
  pre.textContent = message
  document.body.appendChild(pre)
}

function main () {
  const hostCtx = getHostCtxForFrame()
  const i18n = createDrawioI18n(hostCtx)
  const logger = hostCtx.utils.getLogger(`${__EXTENSION_ID__}.editor`)

  const params = new URLSearchParams(window.location.search)
  const repo = params.get('repo') || ''
  const filePath = params.get('path') || ''
  const name = params.get('name') || (filePath ? hostCtx.utils.path.basename(filePath) : '')

  if (!repo || !filePath) {
    showFatal(i18n.t('open-file-only'))
    return
  }

  const kind = getDrawioFileKind(filePath)
  const isPng = kind === 'png'
  const isSvg = kind === 'svg'
  const doc: HostDoc = { repo, path: filePath, name, type: 'file' }

  document.title = `${name} - Draw.io`
  document.body.innerHTML = ''

  const innerIframe = document.createElement('iframe')
  innerIframe.style.cssText = 'display:block;width:100vw;height:100vh;border:none;margin:0;padding:0;box-sizing:border-box;'
  innerIframe.setAttribute('title', 'Draw.io Editor')
  document.body.appendChild(innerIframe)

  const webappIndex = `${location.origin}${getExtensionBasePath(__EXTENSION_ID__)}/webapp/index.html`
  const drawioUrl = `${webappIndex}?embed=1&proto=json&noExitBtn=1`

  let contentHash: string | undefined
  let baselineXml = ''
  let lastXml = ''
  let skipInitialAutosave = false
  let dirty = false
  let ready = false
  let pendingExportSave = false
  let exportSaveTimer: ReturnType<typeof setTimeout> | null = null
  let saveInFlight: Promise<boolean> | null = null
  let saveWaiters: Array<(ok: boolean) => void> = []

  const notifyOuter = (payload: Record<string, unknown>) => {
    const target = window.opener || window.parent
    target?.postMessage({ channel: DRAWIO_CHANNEL, direction: 'to-host', ...payload }, location.origin)
  }

  const setDirty = (next: boolean) => {
    if (dirty === next) return
    dirty = next
    notifyOuter({ type: 'dirty', dirty })
    const fileInStore = hostCtx.store.state.currentFile
    if (fileInStore && fileInStore.repo === repo && fileInStore.path === filePath) {
      // 原地修改响应式 status，避免替换 currentFile 引用触发宿主隐藏 Monaco 的 changeFile 重置
      fileInStore.status = dirty ? 'unsaved' : 'saved'
    }
  }

  const writeToFile = async (content: string, asBase64: boolean): Promise<boolean> => {
    try {
      const res = await hostCtx.api.writeFile({ repo, path: filePath, contentHash }, content, asBase64)
      contentHash = res.hash
      if (!isPng) baselineXml = content
      setDirty(false)
      notifyOuter({ type: 'save-result', ok: true })
      return true
    } catch (error) {
      logger.error('write drawio file failed', error)
      notifyOuter({ type: 'save-result', ok: false, error: errorMessage(error) })
      hostCtx.ui.useToast().show('warning', i18n.t('save-failed', errorMessage(error)), 5000)
      return false
    }
  }

  const requestExportForSave = () => {
    pendingExportSave = true
    if (exportSaveTimer !== null) clearTimeout(exportSaveTimer)
    exportSaveTimer = setTimeout(() => {
      exportSaveTimer = null
      if (pendingExportSave) {
        pendingExportSave = false
        settleWaiters(false)
      }
    }, 15000)
    const payload: Record<string, unknown> = {
      action: 'export',
      format: isPng ? 'xmlpng' : 'xmlsvg',
      xml: lastXml,
      border: 5,
    }
    innerIframe.contentWindow?.postMessage(JSON.stringify(payload), location.origin)
  }

  const save = (): Promise<boolean> => {
    if (saveInFlight) return saveInFlight
    saveInFlight = (async () => {
      try {
        if (!ready) return false
        if (isPng || isSvg) {
          return await new Promise<boolean>((resolve) => {
            saveWaiters.push(resolve)
            requestExportForSave()
          })
        }
        const xml = lastXml || baselineXml
        return await writeToFile(xml, false)
      } finally {
        saveInFlight = null
      }
    })()
    return saveInFlight
  }

  const settleWaiters = (ok: boolean) => {
    if (exportSaveTimer !== null) {
      clearTimeout(exportSaveTimer)
      exportSaveTimer = null
    }
    pendingExportSave = false
    const waiters = saveWaiters
    saveWaiters = []
    for (const resolve of waiters) resolve(ok)
  }

  const receive = (evt: MessageEvent) => {
    try {
      // 外部主窗口（或 opener）控制指令：同源 + 来源窗口双重校验
      if (evt.origin === location.origin && (evt.source === window.parent || evt.source === window.opener)) {
        if (isRecord(evt.data) && evt.data.channel === DRAWIO_CHANNEL && evt.data.direction === 'to-frame' && evt.data.action === 'save') {
          void save().then(ok => settleWaiters(ok))
          return
        }
      }

      // 内部 draw.io 子框架消息：严格验证来源窗口与同源 origin
      if (evt.source !== innerIframe.contentWindow) return
      if (evt.origin !== location.origin && evt.origin !== 'null') return
      if (typeof evt.data !== 'string' || !evt.data.length) return

      const msg = JSON.parse(evt.data) as DrawioMessage
      if (!msg || typeof msg !== 'object') return

      if (msg.event === 'init') {
        void (async () => {
          try {
            const readRes = await hostCtx.api.readFile({ repo, path: filePath }, isPng)
            contentHash = readRes.hash
            const content = readRes.content || ''
            baselineXml = content
            lastXml = content
            skipInitialAutosave = true

            const payload: Record<string, unknown> = {
              action: 'load',
              autosave: 1,
              noExitBtn: 1,
            }
            if (isPng) {
              payload.xmlpng = content.startsWith('data:') ? content : `data:image/png;base64,${content}`
            } else {
              // `.drawio.svg` 内含 `content="<mxfile ...>"` 属性，draw.io embed `load.xml` 只接受 mxfile/diagram XML，
              // 因此先提取内嵌模型（裸 SVG 原样回退）。
              payload.xml = resolveDrawioViewerSource(content).value
            }

            ready = true
            innerIframe.contentWindow?.postMessage(JSON.stringify(payload), location.origin)
            setDirty(false)
          } catch (error) {
            logger.error('read drawio file failed', error)
            hostCtx.ui.useToast().show('warning', i18n.t('load-failed', errorMessage(error)), 6000)
          }
        })()
      } else if (msg.event === 'autosave') {
        if (typeof msg.xml === 'string' && msg.xml) {
          lastXml = msg.xml
          if (skipInitialAutosave) {
            // load 后首次 autosave 作为基线快照（包含 draw.io 内部规范化后的 XML）
            baselineXml = msg.xml
            skipInitialAutosave = false
            setDirty(false)
          } else {
            setDirty(lastXml !== baselineXml)
          }
        }
      } else if (msg.event === 'save') {
        if (typeof msg.xml === 'string' && msg.xml) lastXml = msg.xml
        if (isPng || isSvg) {
          requestExportForSave()
        } else {
          void writeToFile(lastXml || baselineXml, false)
        }
      } else if (msg.event === 'export') {
        if (!pendingExportSave) return
        pendingExportSave = false
        void (async () => {
          let ok = false
          if ((isPng && msg.format === 'xmlpng') && typeof msg.data === 'string') {
            ok = await writeToFile(normalizePngBase64Payload(msg.data), true)
          } else if (isSvg && msg.format === 'xmlsvg' && typeof msg.data === 'string') {
            ok = await writeToFile(decodeSvgExportPayload(msg.data), false)
          } else if (typeof msg.data === 'string') {
            ok = await writeToFile(decodeSvgExportPayload(msg.data), false)
          } else if (typeof msg.xml === 'string') {
            ok = await writeToFile(msg.xml, false)
          }
          settleWaiters(ok)
        })()
      } else if (msg.event === 'exit') {
        window.close()
      }
    } catch (error) {
      logger.debug('ignore non-drawio message', error)
    }
  }

  window.addEventListener('message', receive)

  window.addEventListener('keydown', (evt) => {
    if ((evt.ctrlKey || evt.metaKey) && (evt.key === 's' || evt.key === 'S')) {
      evt.preventDefault()
      void save()
    }
  }, true)

  window.addEventListener('beforeunload', (evt) => {
    if (dirty) {
      evt.preventDefault()
      evt.returnValue = ''
    }
  })

  innerIframe.src = drawioUrl
}

try {
  main()
} catch (error) {
  showFatal(errorMessage(error))
}
