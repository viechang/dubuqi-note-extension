# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-openai` (baseline version `1.7.2`)
- Upstream tag/commit: `extension-openai-1.7.2` (`2bbc48bef9b0b2ff866f29b213f0c39e6e0441b7`)
- Upstream license: AGPL-3.0 — Yank Note (purocean)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-openai`)，npm 包 `@viechang/extension-openai`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（1.8.0 系统重构）

- 基于宿主新版 `proxyFetch`（`jsonBody` + `sse: true` + `idleTimeout` + `proxy` 参数）重写 `OpenAIService`（`src/openai.ts`），Token 存 `ctx.utils.storage`（`tokenStorageKey` 不变），不在 schema 中放 `-token` 键；支持空 token 免鉴权本地服务与任意长度 token（去掉旧 `<40` 限制）；401/403 自动引导填 Token。
- Edit 弃用已下线的 `/v1/edits` 改走 `/chat/completions`；Completion 默认 Chat FIM（可选 Legacy `/completions`）；模型名支持任意自定义（不再强制重置到写死列表）并提供 `/models` 拉取下拉候选。
- 面板改为 Chat / Edit / Completion 三模式实时流式输出结果区 + 停止/插入/替换选区/复制；内联补全仅显式触发，取消静默处理，建议纯文本 `insertText`。
- 纯请求与流解码逻辑拆到 `src/openai-core.ts` 并配 Vitest 单测；四语言 i18n（`createI18n` 的 `t`）；移除 `$$t`、`proxyRequest`、runtime-api 运行时 `ctx` 与所有显式 `any`；UI 全面采用语义 token、原生 `title`/`aria-label` 与基线对齐行布局。
- 工具链：Vite `8.4.6`（Rolldown，`vue` → `ctx.lib.vue`）、TypeScript `7.1.2`（`strict` + `noImplicitAny` + `tsc`/`vue-tsc` 双检查）、Sass `2.3.0` 显式声明、`markdown-it@15.3.0` 类型、`@types/node@26.6.12`。

## Build notes

- `pnpm --filter @viechang/extension-openai build` 生成并校验 `dist/index.js`、`dist/style.css`（提交 git 供 CI OIDC 发布）。
- `pnpm --filter @viechang/extension-openai typecheck` 运行 `tsc 7.1` 与 `vue-tsc` 双检查。
- License of this fork: AGPL-3.0.
