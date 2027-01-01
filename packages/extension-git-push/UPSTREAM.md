# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-git-push` (baseline version `1.5.0`)
- Upstream tag/commit: `extension-git-push-1.5.0` (`296e58cc8042c3652ee738aaff97d9e100394a27`)
- Upstream license: AGPL-3.0 — Yank Note (purocean)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-git-push`)，npm 包 `@viechang/extension-git-push`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（本包 src/ 为上游对应版本源码 + 以下改动重建）

- 4 处设置 schema i18n.$$t 改为 i18n.t，修复 register 在 changeSchema 抛错导致后续 push/pull 动作未注册的断代问题
- addStyles 中硬编码 data-id 改为 __EXTENSION_ID__，包名与扩展 ID 改为 @viechang/extension-git-push
- 保留 requirements.terminal: true

## Build notes

- 执行 `pnpm --filter @viechang/extension-git-push build`（vite / esbuild + post-build + verify-dist），不运行 vue-tsc；产物提交进 git 供 CI OIDC 直接发布。
- License of this fork: AGPL-3.0.
