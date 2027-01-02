# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-git-push` (baseline version `1.5.0`)
- Upstream tag/commit: `extension-git-push-1.5.0` (`296e58cc8042c3652ee738aaff97d9e100394a27`)
- Upstream license: AGPL-3.0 — Yank Note (purocean)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-git-push`)，npm 包 `@viechang/extension-git-push`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（1.6.0 系统重构）

- 移除 `pushd "${path}" && ${xcmd}` 拼接，改用宿主 `xterm.run({ start, code, exit })` 对象协议与 `CD_COMMAND_PREFIX` 主进程跨 Shell `cd` 转换（`src/commands.ts`）。
- 默认 push 命令改为跨 Shell 多行命令；新增 `plugin.git-push.auto-close`（默认 `false`）替代硬编码 `&& exit`。
- 状态栏入口改为 `<button>` + `title`/`aria-label`，样式改用 `--g-surface-hover` 等语义 token；无仓库/空命令给出本地化提示并返回结构化结果。
- 移除 `@yank-note/runtime-api` 运行时依赖，仅保留 `YN_LIBS` 构建外链；`src/host.ts` 对齐 Dubuqi Note 3.93 接口（无 `$$t`、无 `any`）；四语言 i18n + `I18N_CHANGE_LANGUAGE` 即时刷新。
- 工具链：Vite `8.4.6`、TypeScript `7.1.2`（`strict` + `noImplicitAny` + 零 `any` 静态门禁）、`vue@3.5.49`、`@types/node@26.6.12`。

## Build notes

- `pnpm --filter @viechang/extension-git-push build` 生成并校验 `dist/index.js`（产物提交 git 供 CI OIDC 发布）。
- `pnpm --filter @viechang/extension-git-push typecheck` 运行 `tsc 7.1` 与 `vue-tsc` 双检查。
- License of this fork: AGPL-3.0.
