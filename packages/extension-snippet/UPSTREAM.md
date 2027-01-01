# Upstream

- Upstream repository: https://github.com/zhyipeng/yank-note-extension-snippet
- Upstream package: `yank-note-extension-snippet` (baseline version `1.0.3`)
- Upstream tag/commit: `commit 4c995409` (`4c995409a408278653f848d6e64a8611d4ad6102`)
- Upstream license: MIT — zhyipeng / 洋子 (Copyright (c) 2022 洋子)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-snippet`)，npm 包 `@viechang/extension-snippet`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（本包 src/ 为上游对应版本源码 + 以下改动重建）

- 状态栏菜单 title 由已移除的 i18n.$$t 改为 i18n.t（修复 tapMenus 回调中 $$t is not a function 异常）
- 包名与扩展 ID 改为 @viechang/extension-snippet，保留 MIT LICENSE 与原版权署名

## Build notes

- 执行 `pnpm --filter @viechang/extension-snippet build`（vite / esbuild + post-build + verify-dist），不运行 vue-tsc；产物提交进 git 供 CI OIDC 直接发布。
- License of this fork: MIT.
