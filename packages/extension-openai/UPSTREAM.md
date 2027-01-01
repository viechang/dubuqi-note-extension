# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-openai` (baseline version `1.7.2`)
- Upstream tag/commit: `extension-openai-1.7.2` (`2bbc48bef9b0b2ff866f29b213f0c39e6e0441b7`)
- Upstream license: AGPL-3.0 — Yank Note (purocean)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-openai`)，npm 包 `@viechang/extension-openai`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（本包 src/ 为上游对应版本源码 + 以下改动重建）

- requestApi 由已删除的 ctx.api.proxyRequest 迁移到 ctx.api.proxyFetch（业务 Authorization 经 x-proxy-headers 与内部凭证隔离，浏览器端只发同源请求符合 connect-src self），增加 res.ok 检查
- schema 中 2 处 i18n.$$t 改为 i18n.t；新增 settingKeyBaseUrl（plugin.editor-openai.base-url，默认 https://api.openai.com/v1）支持自定义兼容网关
- completion/edit 请求改用 /v1/completions 与 /v1/edits 并在 body 中携带 model（替换已退役的 /v1/engines/<model>/... 路径），默认模型更新为 gpt-4o-mini 等现代模型、默认类型 chat
- 新增 OpenAI: Test connection 用户动作便于验证代理与凭证转发；document.querySelector 加可选链防御；保留 requirements.premium: true

## Build notes

- 执行 `pnpm --filter @viechang/extension-openai build`（vite / esbuild + post-build + verify-dist），不运行 vue-tsc；产物提交进 git 供 CI OIDC 直接发布。
- License of this fork: AGPL-3.0.
