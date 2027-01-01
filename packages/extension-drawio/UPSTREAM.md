# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-drawio` (baseline version `2.7.0`)
- Upstream tag/commit: `extension-drawio-2.7.0` (`80bf3b8fe25cba6cbfa2b6fdcdacbb7b161bf181`)
- Upstream license: AGPL-3.0 — Yank Note (purocean)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-drawio`)，npm 包 `@viechang/extension-drawio`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（本包 src/ 为上游对应版本源码 + 以下改动重建）

- 预览 IFrame 显式传 trusted: true（修复 P2 默认不透明沙箱导致 contentDocument 为 null 的 resize TypeError），并加 contentDocument 判空防御
- buildSrcdoc 内联初始化/rAF 脚本外置为外链 main/drawio-boot.js（从 document.currentScript.src 推导本地 drawio webapp 根路径），满足 /embed/ script-src self
- 移除 VIEW_ON_GET_HTML_FILTER_NODE 中改写为 https://viewer.diagrams.net 的远端 iframe 死代码、openWindow 的 webSecurity:false 无效选项与 editor EXPORT_URL 的 __allow-open-window__ 绕过标记
- drawio 静态子站不入 git，由 scripts/prepare-assets.mjs 从上游 npm tarball 校验 sha512 后提取（CI publish.yml 自动调用）

## Build notes

- 执行 `pnpm --filter @viechang/extension-drawio build`（vite / esbuild + post-build + verify-dist），不运行 vue-tsc；产物提交进 git 供 CI OIDC 直接发布。
- License of this fork: AGPL-3.0.
