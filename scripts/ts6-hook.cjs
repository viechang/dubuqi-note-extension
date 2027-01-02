/**
 * TypeScript 6.0 兼容解析钩子（CJS 预加载，与宿主仓库 scripts/ts6-hook.cjs 同一机制）。
 *
 * 背景：本仓库 9 个重构包的 `typescript` 已升级到 7.1（native 编译器），而 vue-tsc 3.4.x
 * 与 @vue/compiler-sfc 仍需 TypeScript 6.0 的 JS API（ts.sys / typescript/lib/tsc）。
 * 此钩子在显式 `node -r ./scripts/ts6-hook.cjs` 启动的进程里把裸模块 `typescript` / `typescript/*`
 * 重定向到官方兼容包 `@typescript/typescript6`（re-export TypeScript 6.0.x 完整 JS 实现）。
 *
 * 用法：
 *   node -r ./scripts/ts6-hook.cjs <script> [args...]
 * Vitest fork 子进程通过 vitest.config.mts 的 test.execArgv 自动携带。
 */
'use strict'

const Module = require('node:module')
const path = require('node:path')

const COMPAT_PKG = '@typescript/typescript6'
const DEBUG = process.env.TS6_HOOK_DEBUG === '1'

const originalResolveFilename = Module._resolveFilename
let logged = false

function rewrite (request) {
  if (request === 'typescript') return COMPAT_PKG
  if (request.startsWith('typescript/')) return COMPAT_PKG + request.slice('typescript'.length)
  return null
}

Module._resolveFilename = function (request, parent, isMain, options) {
  if (typeof request === 'string') {
    const mapped = rewrite(request)
    if (mapped) {
      const resolved = originalResolveFilename.call(this, mapped, parent, isMain, options)
      if (DEBUG && !logged) {
        logged = true
        console.log(`[ts6-hook] "${request}" -> ${path.relative(process.cwd(), resolved)}`)
      }
      return resolved
    }
  }
  return originalResolveFilename.call(this, request, parent, isMain, options)
}
