# Upstream

- Upstream repository: https://github.com/MirionQs/yank-note-extension-background
- Upstream package: `yank-note-extension-background` (baseline version `1.0.3`)
- Upstream tag/commit: `main` (`bc843baf7b22da49bd158f2adda6d77779a36a39`)
- Upstream license: MIT — Mirion (Copyright (c) 2024 Mirion)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-background`)，npm 包 `@viechang/extension-background`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（本包 src/ 为上游对应版本源码 + 以下改动重建）

- 适配 P3：本地图片改用主进程窄桥 __YN_BRIDGE__.dialog.readImageDataUrl 读为 data: URL，不再拼 file://，彻底删除非 Electron 分支 api.rpc
- 远程背景仅允许 https:（符合 img-src https: 基线），所有样式写入单一内联 style 元素（style-src unsafe-inline 合规），增加异步竞态序号保护
- 包名与扩展 ID 改为 @viechang/extension-background，保留 setting key（extension-background.path/opacity）与 toggle action/快捷键

## Build notes

- 执行 `pnpm --filter @viechang/extension-background build`（vite / esbuild + post-build + verify-dist），不运行 vue-tsc；产物提交进 git 供 CI OIDC 直接发布。
- License of this fork: MIT.
