# Upstream

- 本包不是上游 `purocean/yank-note-extension` 的派生包，而是 Dubuqi Note 基于 [Univer](https://github.com/dream-num/univer) `1.7.0` 自研实现的表格扩展（替代原 `@yank-note/extension-luckysheet`）。
- Dubuqi Note baseline: `3.93.261203`（内置版本 `1.0.0+dbq.1`）
- Third-party components: `@univerjs/*` 1.7.0（Apache-2.0）、React / ReactDOM 18.3.1（MIT）、RxJS 7.8.2（Apache-2.0），详见 `THIRD_PARTY_NOTICES.md`。
- Source:
  - `src/` 为扩展完整源码（入口 `src/index.ts`、iframe 运行时 `src/runtime/`、共享转换 `src/shared/`）。
  - 扩展 ID 常量为 `src/shared/types.ts#UNIVER_EXTENSION_ID`，本包已改为 `@viechang/extension-univer`。
- Build notes:
  - `build.mjs` 使用 esbuild `0.28.2` 构建 `dist/index.js`、`dist/style.css`、`univer/runtime.js`、`univer/runtime.css`。
  - 依赖版本与 Dubuqi Note 主仓一致并精确锁定；构建脚本不包含 `vue-tsc` 类型检查。
  - 构建期把 `@univerjs/ui` 关闭服务的 `unload` 监听迁移为 `pagehide`，适配 Electron 46 默认停用 http(s) 页面 `unload` 的行为。
  - 构建产物已随仓库提交，可直接 `npm publish`；修改源码后执行 `pnpm --filter @viechang/extension-univer build` 重建。
  - P3 适配（`1.0.3`）：`src/shared/embed-config.ts` 统一 JSON 配置块 ID 与读取逻辑，消除 `/embed/` 内联 `<script>` 依赖。
- This package is a community/self-maintained republication by `viechang`, not an official Yank Note extension.
- License: AGPL-3.0（见 `LICENSE`）。
