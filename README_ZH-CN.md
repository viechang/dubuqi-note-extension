# Dubuqi Note Extensions

Dubuqi Note 内置但默认禁用的 5 个扩展的独立维护仓库：以自有 npm scope `@viechang` 发布，结构参照上游 [purocean/yank-note-extension](https://github.com/purocean/yank-note-extension)。

> 本仓库由 `viechang` 维护，不是 Yank Note 官方仓库；上游版权与 AGPL-3.0 许可保持不变（见 [LICENSE](./LICENSE)）。

## 包列表

| 目录 | npm 包 | 版本 | 对应内置版本 | 说明 | 源码 |
|---|---|---|---|---|---|
| `packages/extension-reveal-js` | `@viechang/extension-reveal-js` | `1.10.1` | `1.10.0+dbq.1` | Reveal.js 演示（自动分页、字号适配、左/顶对齐、reveal.js 6.0.2） | 上游 `1.10.0` 源码 + Dubuqi 改动 |
| `packages/extension-sublime-merge` | `@viechang/extension-sublime-merge` | `1.6.1` | `1.6.0+dbq.1` | 在 Sublime Merge 中打开仓库 / 查看文件历史 | 上游 `1.6.0` 源码 + 补丁脚本 |
| `packages/extension-spellchecker` | `@viechang/extension-spellchecker` | `1.0.9` | `1.0.8+dbq.1` | 编辑器拼写检查 | 上游 `1.0.8` 源码 + 补丁脚本 |
| `packages/extension-univer` | `@viechang/extension-univer` | `1.0.1` | `1.0.0+dbq.1` | 基于 Univer 1.7.0 的表格扩展（替代 Luckysheet） | Dubuqi Note 自研源码 |
| `packages/extension-repl` | `@viechang/extension-repl` | `1.4.1` | `1.4.0+dbq.1` | Vue Repl / Vue Applet 沙箱 | 上游 `1.4.0` 源码 + 补丁脚本 |

配套注册表仓库：[viechang/dubuqi-note-registry](https://github.com/viechang/dubuqi-note-registry)（`index.json` + GitHub Pages 静态资源，npm 包 `@viechang/dubuqi-note-registry`，CDN：<https://registry.dubuqi.cn/>）。

## 与 Dubuqi Note 内置扩展的关系

- 每个包的扩展 ID 已改为 `@viechang/extension-*`，与内置 ID（`@yank-note/extension-*`）不同，因此不会被 Dubuqi Note 当作内置扩展屏蔽。
- 已内置这些扩展的 Dubuqi Note 用户请优先使用应用内「扩展管理」里的开关；本仓库的包用于其它发行版、手动分发或独立备份。
- 同一台机器上不要同时启用内置项与对应的 `@viechang` 包：两者会注册同一套命令/预览器，可能重复注册或互相抢占。
- `reveal-js` 与 `repl` 保留 `requirements.premium: true`（与内置行为一致）；`sublime-merge` 保留 `requirements.terminal: true`。

## 安装与使用

从 npm 安装（包内容即扩展目录，可直接放入扩展目录或按扩展管理的方式安装）：

```bash
npm pack @viechang/extension-spellchecker
```

手动安装示例（隔离数据目录，避免污染真实配置）：

```bash
# 解压 tgz 到 <USER_DIR>/extensions/@viechang$extension-spellchecker/
mkdir -p "$USER_DIR/extensions/@viechang\$extension-spellchecker"
tar -xzf viechang-extension-spellchecker-1.0.8.tgz -C "$USER_DIR/extensions/@viechang\$extension-spellchecker" --strip-components=1
```

## 开发

要求：Node.js ≥ 18.20.2、pnpm 12。

```bash
pnpm install
pnpm run build       # 逐包重建（vite / esbuild + 补丁脚本 + 产物校验）
pnpm run verify      # 校验包元数据、产物 ID、文档与合规文件
pnpm run pack:all    # 逐包 npm pack --dry-run
pnpm run publish:dry # 逐包 npm publish --dry-run --access public
```

每个包的 `UPSTREAM.md` 记录上游基线版本、commit 与 Dubuqi 改动；`CHANGELOG.md` 记录每次发布。

## 许可与来源

- 本仓库及各扩展包以 AGPL-3.0 发布，见 [LICENSE](./LICENSE)；上游版权与许可保持不变。
- 第三方组件声明见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
- 各包对应源码均在本仓库 `packages/extension-*/src` 中；发布到 npm 的包通过 `repository` / `homepage` 指向本仓库，以满足 AGPL-3.0 对应源码要求。
