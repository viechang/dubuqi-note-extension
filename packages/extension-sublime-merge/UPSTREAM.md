# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-sublime-merge`
- Upstream version: `1.6.0`
- Upstream tag/commit: `extension-sublime-merge-1.6.0` (`00262515f00d85f24b0cc32ea75b0fa115cc6716`)
- Dubuqi Note baseline: `3.93.261203`（内置版本 `1.6.0+dbq.1`）
- Dubuqi modifications:
  - 打开 Sublime Merge 的命令改由主进程窄接口 `__YN_BRIDGE__.extension.openInSublimeMerge({ repo, path, type })` 执行，移除渲染层通过 `api.rpc` 拼接并运行 Node 代码的逻辑（原 Dubuqi Note 内置补丁逻辑，等价实现保留在本包 `scripts/patch.mjs`）。
- Build notes:
  - 源码来自上游 tag，包名改为 `@viechang/extension-sublime-merge` 后由 vite 重新构建，构建后执行 `scripts/patch.mjs` 应用上述补丁。
  - `devDependencies` 按上游 lockfile 解析版本锁定（`@yank-note/runtime-api` 使用 npm 上的同版本 `3.77.1` 代替上游 workspace 链接）；构建脚本只执行 `vite build`，不包含 `vue-tsc` 类型检查。
  - `dist/` 已随仓库提交，可直接 `npm publish`；修改源码后执行 `pnpm --filter @viechang/extension-sublime-merge build` 重建。
- This package is a community/self-maintained republication by `viechang`, not an official Yank Note extension.
- License: AGPL-3.0（见 `LICENSE`）；上游版权与许可保持不变。
