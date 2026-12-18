<!-- A colour file-type icon from src/files.ts, picked by file name. The page goes soft grey
     under [data-theme="dark"] on any ancestor, so it doesn't glare on a dark background. -->
<script lang="ts">
  import { fileArt, fileKind, filePalette as P, type FileKind } from "../src/files.ts";

  let { name = "", folder = false, kind, size = 32 }: {
    name?: string;
    folder?: boolean;
    /** Skip the lookup by name. */
    kind?: FileKind;
    size?: number;
  } = $props();
  const k = $derived(kind ?? fileKind(name, folder));
</script>

<svg
  class="file-icon"
  viewBox="0 0 32 32"
  width={size}
  height={size}
  aria-hidden="true"
  style:--qi-page={P.light.page}
  style:--qi-fold={P.light.fold}
  style:--qi-edge={P.light.edge}
  style:--qi-page-dark={P.dark.page}
  style:--qi-fold-dark={P.dark.fold}
  style:--qi-edge-dark={P.dark.edge}>{@html fileArt[k]}</svg>

<style>
  .file-icon { display: block; flex: none; }
  .file-icon :global(.pg) { fill: var(--qi-page); stroke: var(--qi-edge); }
  .file-icon :global(.fold) { fill: var(--qi-fold); stroke: var(--qi-edge); }
  :global([data-theme="dark"]) .file-icon :global(.pg) { fill: var(--qi-page-dark); stroke: var(--qi-edge-dark); }
  :global([data-theme="dark"]) .file-icon :global(.fold) { fill: var(--qi-fold-dark); stroke: var(--qi-edge-dark); }
</style>
