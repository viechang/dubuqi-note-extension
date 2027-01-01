# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-kroki` (baseline version `1.2.0`)
- Upstream tag/commit: `extension-kroki-1.2.0` (`86da9a4c46125c8058ff9485fe8efd94c7273ee8`)
- Upstream license: AGPL-3.0 — Yank Note (purocean)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-kroki`)，npm 包 `@viechang/extension-kroki`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（本包 src/ 为上游对应版本源码 + 以下改动重建）

- 设置 schema i18n.$$t 改为 i18n.t，修复 changeSchema 抛错；Kroki 默认 https://kroki.io 图床由宿主 img-src https: 放行
- 保留 requirements.premium: true

## Build notes

- 执行 `pnpm --filter @viechang/extension-kroki build`（vite / esbuild + post-build + verify-dist），不运行 vue-tsc；产物提交进 git 供 CI OIDC 直接发布。
- License of this fork: AGPL-3.0.
