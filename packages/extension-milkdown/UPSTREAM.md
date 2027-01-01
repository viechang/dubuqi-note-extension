# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-milkdown` (baseline version `1.2.2`)
- Upstream tag/commit: `extension-milkdown-1.2.2` (`cf8ab7b64ed3587c25418e00a6614ff17f40153f`)
- Upstream license: AGPL-3.0 — Yank Note (purocean)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-milkdown`)，npm 包 `@viechang/extension-milkdown`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（本包 src/ 为上游对应版本源码 + 以下改动重建）

- IFrame 改为 trusted: true 同源 /embed/，把 <link> 与外链 script（embed-boot.js + editor/index.js）直接写入 html 交给装载器顺序加载，彻底移除依赖 contentDocument 的 onLoad 注入（P2 默认不透明沙箱下 contentDocument 为 null 必崩）
- 新增 editor/embed-boot.js 外链脚本设置 iframe globalThis.ctx = window.parent.ctx（满足 editor/index.js 模块初始化时读取 globalThis.ctx 的约定）
- 禁用入口改为外层 Vue 普通按钮调用 ctx.showExtensionManager，去除被 CSP 拦截的 javascript: 链接
- editor/index.js 与 style.css 沿用上游预构建产物（字体已内联 data URI，符合 font-src data:）
- 保留 requirements.premium: true

## Build notes

- 执行 `pnpm --filter @viechang/extension-milkdown build`（vite / esbuild + post-build + verify-dist），不运行 vue-tsc；产物提交进 git 供 CI OIDC 直接发布。
- License of this fork: AGPL-3.0.
