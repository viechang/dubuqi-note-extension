# Dubuqi Note Extensions

Dubuqi Note 自有命名空间扩展仓库：包含 5 个由原「内置但默认禁用」迁移而来的扩展，以及 D5 安全加固（P3 强制 CSP / `webSecurity: true` / `sandbox: true`）与存量宿主 API 收敛后迁入自有 registry 的 9 个扩展适配包。全部包以 `@viechang/extension-*` 发布到 npm，并经自有 registry [viechang/dubuqi-note-registry](https://github.com/viechang/dubuqi-note-registry)（<https://registry.dubuqi.cn/>）分发，结构参照上游 [purocean/yank-note-extension](https://github.com/purocean/yank-note-extension)。

> 本仓库由 `viechang` 维护，不是 Yank Note 官方仓库；上游版权与原许可证（AGPL-3.0 / MIT）保持不变（见各包 `LICENSE` 与 `UPSTREAM.md`）。

## 包列表（共 14 个）

| 目录 | npm 包 | 版本 | 许可 | 说明 | 上游来源 |
|---|---|---|---|---|---|
| `packages/extension-background` | `@viechang/extension-background` | `1.0.4` | MIT | 自定义背景（本地图片经窄桥读为 `data:` URL，去 `file://`/`api.rpc`） | `yank-note-extension-background@1.0.3` |
| `packages/extension-drawio` | `@viechang/extension-drawio` | `2.7.1` | AGPL-3.0 | Draw.io 绘图（本地 `viewer.min.js` 预览、外链 `drawio-boot.js`、`IFrame trusted`） | `@yank-note/extension-drawio@2.7.0` |
| `packages/extension-excalidraw` | `@viechang/extension-excalidraw` | `1.7.5` | AGPL-3.0 | Excalidraw 手绘绘图（`$$t`→`t` schema 修复） | `@yank-note/extension-excalidraw@1.7.4` |
| `packages/extension-git-push` | `@viechang/extension-git-push` | `1.5.1` | AGPL-3.0 | Git 提交与推送（`$$t`→`t`，恢复 push/pull 动作注册） | `@yank-note/extension-git-push@1.5.0` |
| `packages/extension-kroki` | `@viechang/extension-kroki` | `1.2.1` | AGPL-3.0 | Kroki 图表（`$$t`→`t` 设置 schema 修复） | `@yank-note/extension-kroki@1.2.0` |
| `packages/extension-markmap` | `@viechang/extension-markmap` | `1.8.1` | AGPL-3.0 | 思维导图（过滤 CDN 资产只加载本地资产，新窗口父侧初始化） | `@yank-note/extension-markmap@1.8.0` |
| `packages/extension-milkdown` | `@viechang/extension-milkdown` | `1.2.3` | AGPL-3.0 | Milkdown 所见即所得 Markdown 编辑器（`trusted:true` + 外链脚本引导，去 `javascript:` 链接） | `@yank-note/extension-milkdown@1.2.2` |
| `packages/extension-openai` | `@viechang/extension-openai` | `1.7.3` | AGPL-3.0 | OpenAI 写作助手（`proxyRequest`→`proxyFetch` 业务头隔离、支持自定义 Base URL、默认现代模型） | `@yank-note/extension-openai@1.7.2` |
| `packages/extension-repl` | `@viechang/extension-repl` | `1.4.2` | AGPL-3.0 | Vue Repl / Vue Applet 沙箱（`$$t`→`t` 修复注册中断） | 上游 `1.4.0` + Dubuqi 沙箱补丁 |
| `packages/extension-reveal-js` | `@viechang/extension-reveal-js` | `1.10.2` | AGPL-3.0 | Reveal.js 演示（去内联 `initReveal()` 与 CDN math 插件，父窗口统一初始化） | 上游 `1.10.0` + Dubuqi 改动 |
| `packages/extension-snippet` | `@viechang/extension-snippet` | `1.0.4` | MIT | 文本片段（`$$t`→`t` 状态栏菜单修复） | `yank-note-extension-snippet@1.0.3` |
| `packages/extension-spellchecker` | `@viechang/extension-spellchecker` | `1.0.10` | AGPL-3.0 | 编辑器拼写检查（`$$t`→`t` 修复 schema 注册） | 上游 `1.0.8` + Dubuqi 补丁 |
| `packages/extension-sublime-merge` | `@viechang/extension-sublime-merge` | `1.6.2` | AGPL-3.0 | 在 Sublime Merge 中打开仓库（`$$t`→`t` 修复动作注册） | 上游 `1.6.0` + 窄桥补丁 |
| `packages/extension-univer` | `@viechang/extension-univer` | `1.0.3` | AGPL-3.0 | Univer 表格（配置改 `<script type="application/json">` 非执行数据块） | Dubuqi Note 自研 |

配套注册表仓库：[viechang/dubuqi-note-registry](https://github.com/viechang/dubuqi-note-registry)（`index.json` + GitHub Pages 静态资源，npm 包 `@viechang/dubuqi-note-registry`，CDN：<https://registry.dubuqi.cn/>）。

## 与旧扩展 ID 的关系（D5）

- 上述包均使用 `@viechang/extension-*` 新 ID 分发；宿主从 npm 镜像预设源拉取市场列表时会自动合并自有 registry 的条目，无需手动切换 registry。
- 被替代的上游旧 ID 与已损坏的 `yank-note-extension-math` 已加入宿主 `SUPERSEDED_EXTENSION_IDS`：市场隐藏、禁止安装、启动清理本地残留目录，不会与 `@viechang/*` 包重复注册。
- 实测在 P3 新宿主姿态下零异常、零 CSP 违规的上游插件（`code-runner`、`sidebar-terminal`、`review`、`cloze`、`renumber`、`code-line-highlighting`、`popup-preview`、`tldraw`、`geogebra`、`nes-emulator`、`graph-view`、`kroki` 之外的其余纯工具与主题等）继续沿用上游包，无需重复 fork。
- 高级版标记保持上游 `requirements.premium` 口径：`reveal-js`、`repl`、`openai`、`milkdown`、`excalidraw`、`kroki`、`markmap` 为 `premium: true`；`sublime-merge`、`git-push` 保留 `requirements.terminal: true`；`drawio` 无 premium 要求。

## 安装与使用

通过应用内「扩展管理」搜索安装，或从 npm 拉取包内容放入扩展目录：

```bash
npm pack @viechang/extension-univer
```

手动安装示例（隔离数据目录，避免污染真实配置）：

```bash
# 解压 tgz 到 <USER_DIR>/extensions/@viechang$extension-univer/
mkdir -p "$USER_DIR/extensions/@viechang\$extension-univer"
tar -xzf viechang-extension-univer-1.0.3.tgz -C "$USER_DIR/extensions/@viechang\$extension-univer" --strip-components=1
```

## 开发与发布

要求：Node.js ≥ 18.20.2、pnpm 12。

```bash
pnpm install
pnpm run build       # 逐包重建（vite / esbuild + 补丁脚本 + 产物校验）
pnpm run verify      # 校验包元数据、产物 ID、文档、合规与 drawio 静态资源（自动跑 prepare-assets）
pnpm run pack:all    # 逐包 npm pack --dry-run
pnpm run publish:dry # 逐包 npm publish --dry-run --access public
```

- 构建产物已提交进 git，`.github/workflows/publish.yml` 不执行本地构建，直接通过 npm OIDC Trusted Publishing（`npm publish --provenance`）发布。因此修改源码后必须先执行 `pnpm run build` 并把产物一并提交。
- `extension-drawio/drawio/`（154MB 上游静态子站）不入 git，由 `packages/extension-drawio/scripts/prepare-assets.mjs` 从上游 npm tarball 校验 sha512 后提取；CI 发布前会自动执行该脚本。
- 新包首次发布：因 npm 要求包已存在才能配置 Trusted Publisher，先用 `npm stage publish`（无需 2FA，自动建 `0.0.0-stage` 占位包壳）创建包，再用 `npm trust github` 配置 `publish.yml` 信任，随后由 CI OIDC 发布正式版本。

## 许可与来源

- 本仓库根许可证为 AGPL-3.0（见 [LICENSE](./LICENSE)）；其中 `extension-background` 与 `extension-snippet` 两个子包遵循上游 MIT 许可证（各包目录内附对应 MIT `LICENSE`），上游版权与署名保留在各包 `LICENSE` 与 `UPSTREAM.md`。
- 第三方组件声明见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
- 各包对应源码均在本仓库 `packages/extension-*/src` 中；发布到 npm 的包通过 `repository` / `homepage` 指向本仓库对应目录。
