# Upstream

- Upstream repository: https://github.com/purocean/yank-note-extension
- Upstream package: `@yank-note/extension-drawio` (baseline version `2.7.0`)
- Upstream tag/commit: `extension-drawio-2.7.0` (`80bf3b8fe25cba6cbfa2b6fdcdacbb7b161bf181`)
- Upstream license: AGPL-3.0 — Yank Note (purocean)（原始 LICENSE 完整保留在本目录）
- Maintainer fork: `viechang/dubuqi-note-extension` (`packages/extension-drawio`)，npm 包 `@viechang/extension-drawio`，**非 Yank Note 官方扩展**。

## Embedded Draw.io Webapp

- Webapp 来源改为 `jgraph/drawio` 官方 Release `v33.0.2` 的 `draw.war`（sha512: `Q5dRiMwbGYBNjQGbJMltTwmJ8j1uoeBbf68UWhUlDvFTI1jAj9l0gzP1Ck3TkyJGLlLnR9OgKqAL4MKpbC+Jew==`）。
- `scripts/prepare-assets.mjs` 使用纯 Node 解析 ZIP Central Directory + `zlib.inflateRawSync` 解压到 `webapp/`（不入 git，跳过 `WEB-INF/`、`META-INF/`），带幂等标记缓存。
- 不再从 `@yank-note/extension-drawio@2.7.0` tarball 提取旧版 31.4.5 webapp。

## Dubuqi modifications（2.8.0 系统重构）

- 自定义编辑器外层 `DrawioCustomEditor.vue` 直接使用 Vue `<iframe src="/extensions/.../editor/index.html">` + 同源 `postMessage` 控制保存与同步 dirty 状态；`CustomEditor.getIsDirty` 返回真实脏标志供宿主原生保存检查消费。
- 内页 `editor.ts` 用官方 draw.io embed 协议（`load`/`autosave`/`save`/`export`）读写 `ctx.api.readFile`/`writeFile`（带 `contentHash`），不再使用 runtime-api 的 `BaseCustomEditor`/`BaseCustomEditorContent`（后者含 `webSecurity:false`、`nodeRequire('@electron/remote')`）；`editor/index.html` 零内联脚本。
- 移除 `App.prototype.updateActionStates` 原型补丁与 `EXPORT_URL = 'https://convert.diagrams.net/node/export'` 覆盖；`drawio-boot.js` 全部指向本地 `webapp/` 路径（含 `DRAW_MATH_URL = webappRoot + '/math4/es5'`）。
- 通过 `ctx.doc.registerDocCategory` 注册 `.drawio`/`.drawio.svg`/`.drawio.png` 新建类型；纯函数 `drawio-core.ts` 配 Vitest 单测；四语言 i18n；Vite `8.4.6` + TypeScript `7.1.2` 严格无 `any` 重构。

## Build notes

- `pnpm --filter @viechang/extension-drawio build` 构建 `main/` 与 `editor/` 并执行 `verify-dist`（校验 `webapp/` 就绪与无内联脚本）。发布前 CI `publish.yml` 自动调用 `prepare-assets.mjs` 拉取 `webapp/` 后 `npm publish`。
- `pnpm --filter @viechang/extension-drawio typecheck` 运行 `tsc 7.1` 与 `vue-tsc` 双检查。
- License of this fork: AGPL-3.0.
