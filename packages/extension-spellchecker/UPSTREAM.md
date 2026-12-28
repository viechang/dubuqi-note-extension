# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-spellchecker`
- Upstream version: `1.0.8`
- Upstream tag/commit: `extension-spellchecker-1.0.8` (`35138248007b508167a46ae95e60a920cf832baf`)
- Dubuqi Note baseline: `3.93.261203`（内置版本 `1.0.8+dbq.1`）
- Dubuqi modifications:
  - 数据目录路径改由主进程窄接口 `__YN_BRIDGE__.extension.getUserDataPath()` 读取，移除渲染层 `api.rpc` 调用（原 Dubuqi Note 内置补丁逻辑，等价实现保留在本包 `scripts/patch.mjs`）。
- Build notes:
  - 源码来自上游 tag，包名改为 `@viechang/extension-spellchecker` 后由 vite 重新构建（`vite` 用 `npm_package_name` 生成 `__EXTENSION_ID__`），构建后执行 `scripts/patch.mjs` 应用上述补丁。
  - `devDependencies` 按上游 lockfile 解析版本锁定（`@yank-note/runtime-api` 使用 npm 上的同版本 `3.82.1` 代替上游 workspace 链接）；构建脚本只执行 `vite build`，不包含 `vue-tsc` 类型检查。
  - `dist/` 已随仓库提交，可直接 `npm publish`；修改源码后执行 `pnpm --filter @viechang/extension-spellchecker build` 重建。
- This package is a community/self-maintained republication by `viechang`, not an official Yank Note extension.
- License: AGPL-3.0（见 `LICENSE`）；上游版权与许可保持不变。
