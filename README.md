# Dubuqi Note Extensions

Extensions published under the `@viechang` npm scope and distributed through Dubuqi Note's own registry (`https://registry.dubuqi.cn/`). This monorepo hosts the five extensions formerly shipped as built-in-but-disabled packages plus nine forks migrated or adapted for D5 security hardening (enforced CSP, `webSecurity: true`, `sandbox: true`) and legacy host API removals. Layout follows [purocean/yank-note-extension](https://github.com/purocean/yank-note-extension).

> Maintained by `viechang`. This is **not an official Yank Note repository**. Upstream copyright and original licenses (`AGPL-3.0` / `MIT`) are preserved in each package's `LICENSE` and `UPSTREAM.md`. Chinese documentation: [README_ZH-CN.md](./README_ZH-CN.md).

## Packages (14)

| Directory | npm package | Version | License | Notes | Upstream baseline |
|---|---|---|---|---|---|
| `packages/extension-background` | `@viechang/extension-background` | `1.0.4` | MIT | Custom background via `data:` image bridge (no `file://` or `api.rpc`) | `yank-note-extension-background@1.0.3` |
| `packages/extension-drawio` | `@viechang/extension-drawio` | `2.7.1` | AGPL-3.0 | Local `viewer.min.js` preview + external `drawio-boot.js` + `IFrame trusted` | `@yank-note/extension-drawio@2.7.0` |
| `packages/extension-excalidraw` | `@viechang/extension-excalidraw` | `1.7.5` | AGPL-3.0 | Schema `$$t`→`t` fix | `@yank-note/extension-excalidraw@1.7.4` |
| `packages/extension-git-push` | `@viechang/extension-git-push` | `1.5.1` | AGPL-3.0 | Schema `$$t`→`t` fix restoring push/pull actions | `@yank-note/extension-git-push@1.5.0` |
| `packages/extension-kroki` | `@viechang/extension-kroki` | `1.2.1` | AGPL-3.0 | Schema `$$t`→`t` fix | `@yank-note/extension-kroki@1.2.0` |
| `packages/extension-markmap` | `@viechang/extension-markmap` | `1.8.1` | AGPL-3.0 | Local-only assets (no CDN CSP violations), parent-driven popup init | `@yank-note/extension-markmap@1.8.0` |
| `packages/extension-milkdown` | `@viechang/extension-milkdown` | `1.2.3` | AGPL-3.0 | `IFrame trusted:true` + external boot scripts, no `javascript:` href | `@yank-note/extension-milkdown@1.2.2` |
| `packages/extension-openai` | `@viechang/extension-openai` | `1.7.3` | AGPL-3.0 | `proxyFetch` with isolated business `Authorization`, configurable Base URL | `@yank-note/extension-openai@1.7.2` |
| `packages/extension-repl` | `@viechang/extension-repl` | `1.4.2` | AGPL-3.0 | Sandbox-patched Vue Repl (`$$t`→`t` fix) | Upstream `1.4.0` + Dubuqi patches |
| `packages/extension-reveal-js` | `@viechang/extension-reveal-js` | `1.10.2` | AGPL-3.0 | No inline `initReveal()` or CDN math plugin; parent-driven init | Upstream `1.10.0` + Dubuqi changes |
| `packages/extension-snippet` | `@viechang/extension-snippet` | `1.0.4` | MIT | Text snippets (`$$t`→`t` status bar fix) | `yank-note-extension-snippet@1.0.3` |
| `packages/extension-spellchecker` | `@viechang/extension-spellchecker` | `1.0.10` | AGPL-3.0 | Spell checker (`$$t`→`t` schema fix) | Upstream `1.0.8` + Dubuqi patches |
| `packages/extension-sublime-merge` | `@viechang/extension-sublime-merge` | `1.6.2` | AGPL-3.0 | Sublime Merge bridge (`$$t`→`t` action registration fix) | Upstream `1.6.0` + bridge patch |
| `packages/extension-univer` | `@viechang/extension-univer` | `1.0.3` | AGPL-3.0 | Univer sheets (JSON `<script type="application/json">` config block) | Dubuqi Note original source |

Companion registry repository: [viechang/dubuqi-note-registry](https://github.com/viechang/dubuqi-note-registry) (`index.json` + GitHub Pages assets, npm package `@viechang/dubuqi-note-registry`, CDN: <https://registry.dubuqi.cn/>).

## Relationship to legacy extension IDs

- Every package here uses an `@viechang/extension-*` ID. Dubuqi Note automatically merges `registry.dubuqi.cn/index.json` into the npm-mirror market sources, so users install these without switching registries.
- The replaced upstream IDs and the broken `yank-note-extension-math` are listed in host `SUPERSEDED_EXTENSION_IDS` (hidden from market, blocked from install, local directories cleaned at startup), preventing duplicate registration.
- Compatible upstream plugins that passed real-machine P3 smoke tests with zero errors and zero CSP violations remain on the upstream index (merged into the same market list).

## Development and publishing

Requires Node.js >= 18.20.2 and pnpm 12.

```bash
pnpm install
pnpm run build       # rebuild every package (vite / esbuild + patch script + artifact verification)
pnpm run verify      # verify metadata, embedded IDs, docs, compliance and drawio static assets
pnpm run pack:all    # npm pack --dry-run for every package
pnpm run publish:dry # npm publish --dry-run --access public for every package
```

- Built artifacts are committed to git. `.github/workflows/publish.yml` does not rebuild locally; it runs `npm publish --provenance` via npm OIDC Trusted Publishing. Always run `pnpm run build` and commit artifacts alongside source changes.
- `packages/extension-drawio/drawio/` (154MB upstream static webapp) is gitignored and populated by `packages/extension-drawio/scripts/prepare-assets.mjs` with pinned sha512 verification. CI runs it automatically before publishing `extension-drawio`.

## License and provenance

- Root repository license: `AGPL-3.0` ([LICENSE](./LICENSE)). Subpackages `extension-background` and `extension-snippet` retain their upstream `MIT` license and copyright (`LICENSE` inside their directories).
- Corresponding source for every package lives in `packages/extension-*/src`, and published manifests point `repository` / `homepage` back to this repository.
