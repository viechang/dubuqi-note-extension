# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-excalidraw` (baseline version `1.7.4`)
- Upstream tag/commit: `extension-excalidraw-1.7.4` (`caca9b1fe5661fa4235d207a04026e33cefa8066`)
- Upstream license: AGPL-3.0 — Yank Note (purocean)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-excalidraw`)，npm 包 `@viechang/extension-excalidraw`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（本包 src/ 为上游对应版本源码 + 以下改动重建）

- 手写体设置 schema title 由已移除的 i18n.$$t 改为 i18n.t（返回真实 string），消除 register 抛错
- main 包重新构建，editor/ 子编辑器沿用上游 1.7.4 预构建产物（实测自定义编辑器正常加载）

## Build notes

- 执行 `pnpm --filter @viechang/extension-excalidraw build`（vite / esbuild + post-build + verify-dist），不运行 vue-tsc；产物提交进 git 供 CI OIDC 直接发布。
- License of this fork: AGPL-3.0.
