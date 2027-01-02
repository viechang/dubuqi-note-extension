/**
 * Draw.io 预览页外链引导脚本（替代内联 <script>，满足 /embed/ script-src 'self'）。
 * 通过 document.currentScript.src 推导本地 webapp/ 根目录（main/drawio-boot.js 的同级 ../webapp/）。
 */
(function () {
  var scriptEl = document.currentScript
  var scriptUrl = scriptEl && scriptEl.src ? scriptEl.src : location.href
  var webappRoot = new URL('../webapp/', scriptUrl).href.replace(/\/$/, '')

  window.DRAWIO_BASE_URL = webappRoot
  window.DRAWIO_VIEWER_URL = webappRoot + '/js/viewer.min.js'
  window.EXPORT_URL = null
  window.DRAW_MATH_URL = webappRoot + '/math4/es5'
  window.STYLE_PATH = webappRoot + '/styles'
  window.SHAPES_PATH = webappRoot + '/shapes'
  window.STENCIL_PATH = webappRoot + '/stencils'
  window.GRAPH_IMAGE_PATH = webappRoot + '/img'
  window.mxImageBasePath = webappRoot + '/mxgraph/images'
  window.mxBasePath = webappRoot + '/mxgraph/'
})()
