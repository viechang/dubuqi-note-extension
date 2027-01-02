# Upstream

- Upstream repository: https://github.com/MirionQs/yank-note-extension-background
- Upstream package: `yank-note-extension-background` (baseline version `1.0.3`)
- Upstream tag/commit: `main` (`bc843baf7b22da49bd158f2adda6d77779a36a39`)
- Upstream license: MIT — Mirion (Copyright (c) 2024 Mirion)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-background`)，npm 包 `@viechang/extension-background`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（1.1.0 系统重构）

- 本地图片经宿主窄桥 `__YN_BRIDGE__.dialog.readImageDataUrl` 读为 `data:image/*;base64,...`，移除 `file://` 拼接与已删除的 `api.rpc`；远程仅放行 `https:`；非图片/非 base64 `data:` 与未知协议显式拒绝并本地化提示。
- 修复旧版 `applying` 锁丢弃并发设置变更的竞态（改为单调 `seq` 最新生效），修正不透明度滑块与实际透明度不一致的问题。
- 移除对 `@yank-note/runtime-api` 运行时与 `ctx` 的依赖，统一使用本地 `src/host.ts`（与 Dubuqi Note 3.93 真实接口对齐）与纯逻辑模块 `src/background-core.ts`（配 Vitest 单元测试）。
- 四语言 `createI18n`（仅 `t` 真字符串，绝不使用已删除的 `$$t`），`I18N_CHANGE_LANGUAGE` 后重刷 schema 与 action 描述；toggle 动作支持 `forMcp`。
- 工具链：Vite `8.4.6`（Rolldown IIFE，`vue` 外链宿主 `ctx.lib.vue`）、TypeScript `7.1.2`（`strict: true` + `noImplicitAny: true`，`tsc 7.1` + `vue-tsc (TS6 hook)` 双检查）、`@types/node@26.6.12`、`@yank-note/runtime-api@3.92.1`。

## Build notes

- `pnpm --filter @viechang/extension-background build`（`scripts/build.mjs` → `post-build.mjs` → `verify-dist.mjs`），产物 `dist/` 提交进 git 供 CI OIDC 发布。
- `pnpm --filter @viechang/extension-background typecheck` 运行双编译器类型检查。
- License of this fork: MIT.
