# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-milkdown` (baseline version `1.2.2`)
- Upstream tag/commit: `extension-milkdown-1.2.2` (`cf8ab7b64ed3587c25418e00a6614ff17f40153f`)
- Upstream license: AGPL-3.0 — Yank Note (purocean)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-milkdown`)，npm 包 `@viechang/extension-milkdown`，**非 Yank Note 官方扩展**。

## Dubuqi modifications（2.0.0 大版本重构）

- 编辑器引擎由上游 1.2.2 预构建产物改为基于 `@milkdown/kit@8.0.0` + `@milkdown/theme-nord@8.0.0` 源码重建（Vite `8.4.6` IIFE 单文件 `external: []`，组件所需的 Vue 随编辑器打包在独立 `/embed/` 文档内自洽运行）。
- Milkdown v8 移除了 v7 的 emotion theme manager、`plugin-menu`（6.5.4 停在 v6）、`switchTheme` 等旧 API；改用 v8 `commonmark`/`gfm`/`frontmatter`/`clipboard`/`codeBlockComponent`/`linkTooltipPlugin` 及 `.config(ctx => ctx.update(...))` 配置方式，样式通过 `editor-styles.css` + 宿主主题 CSS 变量控制。
- `@milkdown/plugin-math` 停留在 v7（peer `^7.2.0`），在 `src/math-plugin.ts` 用 v8 `$remark`/`$nodeSchema` 移植到 `remark-math@6.0.0` + `katex@0.19.8`（叶子节点 + `throwOnError: false` + 双击编辑 + 工具栏插入）。
- 自定义图片 NodeView（`src/image-node-view.ts`）在展示层解析相对路径到宿主附件 URL 而不改写文档内相对路径。
- 修复 `getIsDirty` 缺失导致切文档静默丢稿、`currentFile` 引用监听导致每次保存都重建编辑器丢光标的问题（`shouldReloadEditor` 判定外部变更才重建，配单测）。
- 不再使用 `embed-boot.js` 或 `@yank-note/runtime-api` 的 `ctx` 导出；在入口函数内延迟读取 `window.parent.ctx`；`CustomEditor.vue` 中关闭脚本标签写为 `<\/script>` 避免 SFC 字符串截断。

## 2.1.0 增补

- 保留上游「作为 Markdown 自定义编辑器 + 标签栏切换编辑器菜单入口」的核心交互设计，额外补齐标签右键菜单、命令面板动作与 Ctrl/Cmd+Shift+M 默认快捷键，并增加内置「插件简介」说明弹窗与带入口标注的介绍图（`docs/images/`）。
- 使用宿主 `hiddenPreview` 能力在 WYSIWYG 模式自动隐藏重复的内置预览；修复编辑器容器与 iframe 高度塌陷；切回源码时同步隐藏 Monaco 模型内容防止覆盖丢字。

## Build notes

- `pnpm --filter @viechang/extension-milkdown build` 生成 `main/` 与 `editor/`（含 `editor/assets/` 本地 KaTeX woff2 字体与 `editor/style.css`）并执行 `verify-dist`，产物提交 git 供 CI OIDC 直接发布。
- `pnpm --filter @viechang/extension-milkdown typecheck` 运行 `tsc 7.1` 与 `vue-tsc` 双检查。
- License of this fork: AGPL-3.0.
