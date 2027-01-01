# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-markmap` (baseline version `1.8.0`)
- Upstream tag/commit: `extension-markmap-1.8.0` (`beefb031b3cec21e7dc49cdc8dfd6d401ceacea3`)
- Upstream license: AGPL-3.0 — Yank Note (purocean)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-markmap`)，npm 包 `@viechang/extension-markmap`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（本包 src/ 为上游对应版本源码 + 以下改动重建）

- onLoad 过滤 transformer.getAssets() 中的远端 https CDN 资产（KaTeX/highlight CSS 与 webfontloader.js），只加载本地资产，消除 connect-src/script-src CSP 违规与 Failed to fetch 异常
- newWindow 改为父窗口轮询子窗口文档与 markmap 库就绪后初始化，onLoad 增加 __markmapBootstrapped 防重复初始化守卫
- 5 个上游 markmap/d3 静态库原样保存在 vendor/ 并在 post-build 复制进 dist/

## Build notes

- 执行 `pnpm --filter @viechang/extension-markmap build`（vite / esbuild + post-build + verify-dist），不运行 vue-tsc；产物提交进 git 供 CI OIDC 直接发布。
- License of this fork: AGPL-3.0.
