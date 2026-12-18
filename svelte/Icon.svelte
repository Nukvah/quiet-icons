<!-- A stroke icon from src/ui.ts, drawn in the text colour (`currentColor`). -->
<script lang="ts">
  import { icons, type IconName } from "../src/ui.ts";

  let {
    name,
    size = 17,
    // Stroke width on the 24-unit grid, so it scales with the icon.
    weight = 2.2,
    filled = false,
  }: { name: IconName; size?: number; weight?: number; filled?: boolean } = $props();
</script>

<svg
  width={size}
  height={size}
  viewBox="0 0 24 24"
  fill={filled ? "currentColor" : "none"}
  stroke="currentColor"
  stroke-width={weight}
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"><path d={icons[name]} /></svg>

<style>
  svg { display: block; flex: none; }
</style>
