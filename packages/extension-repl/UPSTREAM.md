# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-repl`
- Upstream version: `1.4.0`
- Upstream tag/commit: `extension-repl-1.4.0` (`9e2bd8709d838024db9949f9035617d5e88fb74e`)
- Dubuqi Note baseline: `3.93.261203`（内置版本 `1.4.0+dbq.1`）
- Dubuqi modifications:
  - `vue --applet--` Markdown 小工具改为在两层不透明源沙箱中自动运行：移除 `window.parent.ctx` / `window.parent.parent` 等宿主访问链，仅保留离线 Vue 编译、受控 Toast 与高度同步，并新增 `editor/applet.html` / `editor/applet-bootstrap.js`。
  - SFC 预览 iframe 收紧 sandbox 标志与 CSP，消息监听校验 `event.source` 与 `event.origin === 'null'`；新增离线 Vue 运行时 `editor/runtime-data-url.js` 与受限 import map。
  - `.vueapp.zip` 可信编辑器入口保留完整功能，仅预览受限（`editor/index.html` 新增预览 Toast 桥）。
  - 以上补丁作用于上游 vite 构建产物，等价实现保留在本包 `scripts/patch.mjs`（幂等、可重复执行）。
- Build notes:
  - 源码来自上游 tag，包名改为 `@viechang/extension-repl` 后执行 `build:main` / `build:editor` 重新构建，随后执行 `scripts/patch.mjs` 生成 Applet 沙箱文件并改写产物。
  - `devDependencies` 按上游 lockfile 解析版本锁定（`@yank-note/runtime-api` 使用 npm 上的同版本 `3.82.1` 代替上游 workspace 链接）；构建脚本只执行 `vite build`，不包含 `vue-tsc` 类型检查。
  - `main/` 与 `editor/` 已随仓库提交，可直接 `npm publish`；修改源码后执行 `pnpm --filter @viechang/extension-repl build` 重建。
- This package is a community/self-maintained republication by `viechang`, not an official Yank Note extension.
- License: AGPL-3.0（见 `LICENSE`）；上游版权与许可保持不变。
