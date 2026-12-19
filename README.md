# quiet-icons

Icons in the "Quiet native" style, shared across projects.

- **UI icons**: 51 stroke icons on a 24×24 grid, drawn in the text colour (`currentColor`) with round caps and joins. Stroke width 2.2 at 15–17 px.
- **File types**: 12 flat colour icons on a 32×32 grid (folder, video, audio, image, archive, disc, PDF, text, book, app, subtitle, plain file), picked by file extension. Pages have a light and a dark palette.

![Every icon, light and dark](preview.png)

## Layout

| Path | What |
| --- | --- |
| `src/ui.ts` | UI icons: name → SVG path data. The source of truth. |
| `src/files.ts` | File types: `fileKind(name, folder)`, the extension map, each kind's SVG markup, `fileSvg(kind, theme)`. |
| `svelte/Icon.svelte` | `<Icon name="pause" size={17} />` |
| `svelte/FileIcon.svelte` | `<FileIcon name="Starfall.S01E02.mkv" />`, `<FileIcon folder />`. Goes dark under `[data-theme="dark"]`. |
| `svg/` | Every icon as a standalone `.svg` (`ui/`, `files/`, `files-dark/`), for anything that isn't Svelte. Generated. |
| `preview.html`, `preview.png` | The sheet above. Generated. |

## Using it

As a git dependency:

```sh
npm install github:Nukvah/quiet-icons
```

```ts
import { icons, fileKind, fileSvg } from "quiet-icons";
```

The sources are TypeScript with `.ts` import paths; Vite and Svelte handle them as they are. A TypeScript project needs `"allowImportingTsExtensions": true`.

## Changing icons

Edit `src/ui.ts` or `src/files.ts`, then regenerate `svg/` and the preview (Node 22.18 or later):

```sh
npm run build
```

Refresh `preview.png` by opening `preview.html` and taking a 2× screenshot at 1100 px wide.

## License

MIT, see [LICENSE](LICENSE).
