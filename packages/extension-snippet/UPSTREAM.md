# Upstream

- Upstream repository: https://github.com/zhyipeng/yank-note-extension-snippet
- Upstream package: `yank-note-extension-snippet` (baseline version `1.0.3`)
- Upstream tag/commit: `commit 4c995409` (`4c995409a408278653f848d6e64a8611d4ad6102`)
- Upstream license: MIT — zhyipeng / 洋子 (Copyright (c) 2022 洋子)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-snippet`)，npm 包 `@viechang/extension-snippet`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（1.1.0 系统重构）

- 保留原有 localStorage → 用户文件迁移语义，改用 `ctx.api.existsUserFile` 探测 + 严格 `res.ok` 读取 + 串行队列写快照；写失败返回 `false`、写本地备份并提示调用方，绝不静默丢数据或覆盖损坏文件。
- 补全 `insertText` 字面转义（`\`、`$`、`}`），单行摘要 `detail`；片段内容/触发词经纯函数 `sanitizeSnippets` 校验清洗（`src/snippet-core.ts`，配 Vitest 单测）。
- 面板改为 Vue `<script setup lang="ts">` 现代响应式写法（`i18n.t` 自动随语言切换更新），增加筛选、稳定 row key、防抖+关闭冲刷保存、命令面板动作；移除 `console.debug`、`any` 断言、非空断言 DOM 与旧硬编码颜色/`backdrop-filter`。
- 移除 `@yank-note/runtime-api` 运行时依赖；升级 Vite `8.4.6`（Rolldown）、TypeScript `7.1.2`（`strict` + `noImplicitAny`）、Sass `2.3.0`。

## Build notes

- `pnpm --filter @viechang/extension-snippet build` 输出并校验 `dist/index.js`、`dist/style.css`（提交 git 供 CI OIDC 发布）。
- `pnpm --filter @viechang/extension-snippet typecheck` 运行 `tsc 7.1` 与 `vue-tsc` 双检查。
- License of this fork: MIT.
