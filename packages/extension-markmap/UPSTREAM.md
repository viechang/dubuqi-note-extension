# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-markmap` (baseline version `1.8.0`)
- Upstream tag/commit: `extension-markmap-1.8.0` (`beefb031b3cec21e7dc49cdc8dfd6d401ceacea3`)
- Upstream license: AGPL-3.0 — Yank Note (purocean)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-markmap`)，npm 包 `@viechang/extension-markmap`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（1.9.0 系统重构）

- 依赖内嵌库由 `node_modules` 精确声明并在 `scripts/post-build.mjs` 复制官方 dist 产物：`markmap-lib@0.18.13`、`markmap-view@0.18.13`、`markmap-toolbar@0.18.13`、`d3@7.9.2`、`katex@0.19.8`、`highlight.js@11.13.0`；删除仓库手拷的 `vendor/` 目录。
- 本地预置 `katex.min.js`（在 `markmap-lib.iife.js` 前加载，提供 `window.katex`）、`katex.min.css` + woff2 字体、本地合并的 `highlight-markmap.css`（`html[app-theme="dark"]` 作用域暗色规则），完全不调用 `getAssets()`/`loadJS`（去除 CDN 与 `iife` WebFontLoader 内联脚本），并移除 `md.validateLink = () => true`。
- 新增外链 `dist/markmap-ready.js` 就绪信号与 `waitForMarkmapReady` 轮询（`src/helper.ts`），解决 `/embed/` `iframe.onload` 早于外链脚本装载完的竞态；新窗口轮询定时器在组件卸载/窗口关闭/超时后均清理，且新窗口传 `alwaysOnTop: false`。
- PNG 导出由已移除的 `ctx.lib.domtoimage` 改为原生 Blob URL + `<canvas>` 光栅化（`MarkmapPreview.vue`）；SVG 导出使用 `XMLSerializer` 并内联 `markmap.globalCSS`。
- 纯函数 `extractMarkmapListSource` / `scopeCssRules`（`src/markmap-core.ts`）与 `waitForMarkmapReady` 配 Vitest 单测；移除 runtime-api 运行时依赖；四语言 i18n；Vite `8.4.6` + TypeScript `7.1.2` 严格无 `any`。

## Build notes

- `pnpm --filter @viechang/extension-markmap build` 生成 `dist/`（含主入口、样式与全部本地 vendor 资源）并执行 `verify-dist`；产物提交 git 供 CI OIDC 发布。
- `pnpm --filter @viechang/extension-markmap typecheck` 运行 `tsc 7.1` 与 `vue-tsc` 双检查。
- License of this fork: AGPL-3.0.
