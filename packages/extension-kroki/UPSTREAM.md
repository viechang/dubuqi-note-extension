# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-kroki` (baseline version `1.2.0`)
- Upstream tag/commit: `extension-kroki-1.2.0` (`86da9a4c46125c8058ff9485fe8efd94c7273ee8`)
- Upstream license: AGPL-3.0 — Yank Note (purocean)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-kroki`)，npm 包 `@viechang/extension-kroki`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（1.3.0 系统重构）

- 由直接 `<img src="https://...">` 改为经 `ctx.api.proxyFetch` 获取 SVG 再转为 `data:image/svg+xml;base64,...` 渲染（满足 CSP `img-src` 且支持本地 HTTP 自建 Kroki），增加 LRU 缓存、AbortController 取消、序号竞态保护与错误重试 UI。
- 非会员提示改用 `<button @click="ctx.showPremium()">` 替代被 CSP 拦截的 `javascript:` 链接；监听 `PREMIUM_STATUS_CHANGED`。
- 修复大 payload `String.fromCharCode.apply` 调用栈溢出与无换行单行代码块重复拼接类型名的 bug。
- 纯逻辑拆至 `src/kroki-core.ts` 并配 Vitest 单测；移除 runtime-api 运行时依赖；四语言 i18n；Vite `8.4.6` + TypeScript `7.1.2` 严格无 `any` 重构。

## Build notes

- `pnpm --filter @viechang/extension-kroki build` 输出 `dist/index.js` 与 `dist/style.css`（提交 git 供 CI OIDC 发布）。
- `pnpm --filter @viechang/extension-kroki typecheck` 运行 `tsc 7.1` 与 `vue-tsc` 双检查。
- License of this fork: AGPL-3.0.
