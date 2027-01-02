# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-excalidraw` (baseline version `1.7.4`)
- Upstream tag/commit: `extension-excalidraw-1.7.4` (`caca9b1fe5661fa4235d207a04026e33cefa8066`)
- Upstream license: AGPL-3.0 — Yank Note (purocean)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-excalidraw`)，npm 包 `@viechang/extension-excalidraw`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（1.8.0 系统重构）

- 不再沿用上游预构建 `editor/`（旧 Excalidraw 版本，字体为旧 Virgil 目录）：`editor/` 全部由 `src/editor.ts`（`@excalidraw/excalidraw@0.18.1` + `react@19.3.1` + `react-dom@19.3.1`）经 Vite `8.4.6` ESM 模式重新构建，`editor/fonts` 与 `editor/data` 从 `node_modules/@excalidraw/excalidraw/dist/prod` 复制。
- 移除外层 runtime-api `BaseCustomEditor` 与内层 `BaseCustomEditorContent`（避免 `webSecurity:false` / `nodeRequire` 与顶层 `globalThis.ctx` 捕获），改用本地 `EditorBridge`（`contentHash` 乐观写、`getIsDirty` 脏标志 postMessage 同步给外层 Vue 组件）。
- 修复素材库 Promise 未 await 与 ENOENT 报错问题；手写字体设置改为实时 CSS 更新不再 reload 画布；语言切换通过 hook 实时更新 `langCode`；`validateEmbeddable` 只放行 `https:`；初始 `.excalidraw.svg` 模板无 unpkg 远程字体 URL。
- 全部模块 `strict` + `noImplicitAny`、零显式 `any`；四语言 i18n；保留 `requirements.premium: true` 与 AGPL-3.0。

## Build notes

- `pnpm --filter @viechang/extension-excalidraw build` 构建 `main/`（IIFE，Vue 外链 `ctx.lib.vue`）与 `editor/`（ESM 模块 + 本地字体 + 外链 asset-config.js）并执行 `verify-dist`，产物提交 git 供 CI OIDC 发布。
- `pnpm --filter @viechang/extension-excalidraw typecheck` 运行 `tsc 7.1` 与 `vue-tsc` 双检查。
- License of this fork: AGPL-3.0.
