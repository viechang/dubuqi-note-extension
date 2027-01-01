/**
 * Milkdown /embed/ 外部引导脚本（经典外链脚本，在严格 CSP script-src 'self' 下可加载执行）。
 * 在 editor/index.js 之前由 /embed/ 装载器顺序加载，确保 editor bundle 初始化时能读到 globalThis.ctx。
 */
(function () {
  var parentCtx = window.parent && window.parent.ctx
  if (parentCtx) {
    window.ctx = parentCtx
  }
})()
