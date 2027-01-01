/**
 * Draw.io 预览页外链引导脚本（替代原 buildSrcdoc 的内联 <script>，满足 /embed/ script-src 'self'）。
 *
 * 由 /embed/ 装载器在 <script src=".../main/drawio-boot.js"> 解析执行期间同步运行：
 * 通过 document.currentScript.src 推导扩展内 drawio 静态子站根路径（不依赖宿主参数拼接），
 * 并恢复 viewer.min.js 需要的窗口全局配置与原 rAF 节流逻辑。
 */
(function () {
  var scriptEl = document.currentScript
  var scriptUrl = scriptEl && scriptEl.src ? scriptEl.src : location.href
  var webappRoot = new URL('../drawio/src/main/webapp/', scriptUrl).href.replace(/\/$/, '')

  window._requestAnimationFrameCount = 0
  window._requestAnimationFrame = window.requestAnimationFrame
  window._requestAnimationFrameTask = null

  window.addEventListener('mousemove', function () {
    window._requestAnimationFrameCount = 0
    if (window._requestAnimationFrameTask) {
      window._requestAnimationFrameTask()
      window._requestAnimationFrameTask = null
    }
  })

  window.requestAnimationFrame = function (fn) {
    if (window._requestAnimationFrameCount < 200) {
      window._requestAnimationFrameCount++
      window._requestAnimationFrameTask = null
      return window._requestAnimationFrame(fn)
    }
    window._requestAnimationFrameTask = fn
    return 0
  }

  window.DRAWIO_BASE_URL = webappRoot
  window.DRAW_MATH_URL = webappRoot + '/math4/es5'
  window.STYLE_PATH = webappRoot + '/styles'
  window.SHAPES_PATH = webappRoot + '/shapes'
  window.STENCIL_PATH = webappRoot + '/stencils'
  window.GRAPH_IMAGE_PATH = webappRoot + '/img'
  window.mxImageBasePath = webappRoot + '/mxgraph/images'
  window.mxBasePath = webappRoot + '/mxgraph/'
})()
