# Dubuqi Note Extensions

Standalone repository for the five built-in, default-disabled extensions shipped with Dubuqi Note. They are published under the `@viechang` npm scope and follow the layout of the upstream [purocean/yank-note-extension](https://github.com/purocean/yank-note-extension) monorepo.

> Maintained by `viechang`. This is not an official Yank Note repository. Upstream copyright and the AGPL-3.0 license are preserved (see [LICENSE](./LICENSE)).

## Packages

| Directory | npm package | Version | Built-in baseline | Description | Source |
|---|---|---|---|---|---|
| `packages/extension-reveal-js` | `@viechang/extension-reveal-js` | `1.10.0` | `1.10.0+dbq.1` | Reveal.js presentations (auto split, auto fit, left/top alignment, reveal.js 6.0.2) | Upstream `1.10.0` source + Dubuqi changes |
| `packages/extension-sublime-merge` | `@viechang/extension-sublime-merge` | `1.6.0` | `1.6.0+dbq.1` | Open repository / file history in Sublime Merge | Upstream `1.6.0` source + patch script |
| `packages/extension-spellchecker` | `@viechang/extension-spellchecker` | `1.0.8` | `1.0.8+dbq.1` | Spell checking in the editor | Upstream `1.0.8` source + patch script |
| `packages/extension-univer` | `@viechang/extension-univer` | `1.0.0` | `1.0.0+dbq.1` | Spreadsheet extension built on Univer 1.7.0 (replaces Luckysheet) | Dubuqi Note original source |
| `packages/extension-repl` | `@viechang/extension-repl` | `1.4.0` | `1.4.0+dbq.1` | Vue Repl / sandboxed Vue applets | Upstream `1.4.0` source + patch script |

Companion registry repository: [viechang/dubuqi-note-registry](https://github.com/viechang/dubuqi-note-registry) (`index.json` + GitHub Pages assets, npm package `@viechang/dubuqi-note-registry`, CDN: <https://registry.dubuqi.cn/>).

## Relationship to Dubuqi Note built-in extensions

- Every package uses a new extension ID (`@viechang/extension-*`) instead of the built-in ID (`@yank-note/extension-*`), so Dubuqi Note does not filter it out as a bundled extension.
- If you already use Dubuqi Note with these extensions built in, prefer the toggle in the in-app Extension Manager. Packages here are intended for other distributions, manual distribution, or standalone backups.
- Do not enable both the built-in extension and the matching `@viechang` package on the same machine: they register the same commands/previewers and may conflict.
- `reveal-js` and `repl` keep `requirements.premium: true` (same as the built-in versions); `sublime-merge` keeps `requirements.terminal: true`.

## Install and use

```bash
npm pack @viechang/extension-spellchecker
```

Manual installation into an isolated data directory:

```bash
mkdir -p "$USER_DIR/extensions/@viechang\$extension-spellchecker"
tar -xzf viechang-extension-spellchecker-1.0.8.tgz -C "$USER_DIR/extensions/@viechang\$extension-spellchecker" --strip-components=1
```

## Development

Requires Node.js >= 18.20.2 and pnpm 12.

```bash
pnpm install
pnpm run build       # rebuild every package (vite / esbuild + patch script + artifact verification)
pnpm run verify      # verify metadata, embedded IDs, docs and compliance files
pnpm run pack:all    # npm pack --dry-run for every package
pnpm run publish:dry # npm publish --dry-run --access public for every package
```

Each package's `UPSTREAM.md` records the upstream baseline, commit and Dubuqi changes; `CHANGELOG.md` records releases.

## License and provenance

- Repository and packages are licensed under AGPL-3.0, see [LICENSE](./LICENSE); upstream copyright and license are preserved.
- Third-party notices: [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
- Corresponding source for every package lives in `packages/extension-*/src`; published npm packages point `repository` / `homepage` back to this repository to satisfy the AGPL-3.0 source requirement.
