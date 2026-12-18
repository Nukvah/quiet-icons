// Colour file-type icons on a 32×32 grid: a folder, a page with a coloured badge for its kind,
// a disc and an app window. Flat, no gradients; readable from 16 px up.

export type FileKind =
  | "folder" | "video" | "audio" | "image" | "archive" | "disc" | "pdf" | "text"
  | "book" | "app" | "subtitle" | "file";

/** Extension (lower case, no dot) to kind. */
export const extensions: Record<string, FileKind> = {};
const add = (kind: FileKind, exts: string) => exts.split(" ").forEach((e) => (extensions[e] = kind));
add("video", "mkv mp4 m4v avi mov wmv webm flv mpg mpeg ts m2ts vob ogv 3gp");
add("audio", "mp3 flac wav ogg opus m4a aac wma ape alac aiff dsf mka");
add("image", "png jpg jpeg gif webp bmp tif tiff heic avif svg psd raw");
add("archive", "zip rar 7z tar gz tgz bz2 xz zst cab cbz cbr");
add("disc", "iso img bin cue nrg mdf dmg");
add("pdf", "pdf");
add("text", "txt md nfo log doc docx odt rtf csv xls xlsx json xml ini sfv");
add("book", "epub mobi azw azw3 fb2 djvu");
add("app", "exe msi apk appimage deb rpm bat cmd");
add("subtitle", "srt ass ssa sub vtt idx");

/** The kind for a file name ("Show.S01E02.mkv" → video), or "folder". */
export function fileKind(name: string, folder = false): FileKind {
  if (folder) return "folder";
  const dot = name.lastIndexOf(".");
  if (dot <= 0) return "file";
  return extensions[name.slice(dot + 1).toLowerCase()] ?? "file";
}

const page = (badge: string) =>
  `<path class="pg" d="M7 2.5h12.5L26 9v20.5H7z"/><path class="fold" d="M19.5 2.5V9H26"/>${badge}`;
/** Inner SVG markup of each kind, on a 32×32 grid. Pages use the classes `pg` (sheet) and
 * `fold` (corner), so a theme can recolour them; see `fileStyle`. */
export const fileArt: Record<FileKind, string> = {
  folder: `<path fill="#E9A800" d="M2.5 7.5a2 2 0 0 1 2-2h7l3 3h13a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2h-23a2 2 0 0 1-2-2z"/><path fill="#FFCA28" d="M2.5 12a2 2 0 0 1 2-2h23a2 2 0 0 1 2 2v13.5a2 2 0 0 1-2 2h-23a2 2 0 0 1-2-2z"/>`,
  video: page(`<rect x="10" y="14" width="13" height="10" rx="2" fill="#7B4FD6"/><path d="M15 16.5v5l4-2.5z" fill="#fff"/>`),
  audio: page(`<circle cx="14" cy="22" r="2.6" fill="#E8590C"/><path d="M16.3 22V13.5l5-1.5v3l-5 1.5" fill="#E8590C" stroke="#E8590C" stroke-width="1.2" stroke-linejoin="round"/>`),
  image: page(`<rect x="10" y="13" width="13" height="11" rx="1.5" fill="#34A853"/><circle cx="14" cy="16.5" r="1.5" fill="#fff"/><path d="M10.5 23.5l4.5-4.5 3 3 2-2 3 3.5z" fill="#1E7E34"/>`),
  archive: page(`<rect x="10" y="12" width="13" height="12" rx="1.5" fill="#F2B600"/><path d="M16.5 12v5" stroke="#5F4A00" stroke-width="2" stroke-dasharray="1.2 1.2"/><rect x="15" y="17" width="3" height="3.5" rx=".6" fill="#5F4A00"/>`),
  disc: `<circle cx="16" cy="16" r="13" fill="#CFD8DC" stroke="#90A4AE"/><circle cx="16" cy="16" r="9" fill="#E3F2FD" opacity=".7"/><circle cx="16" cy="16" r="3.5" fill="#fff" stroke="#90A4AE"/>`,
  pdf: page(`<rect x="9" y="15" width="15" height="8" rx="1.5" fill="#D93025"/><path d="M11.6 21v-4h1.4a1.2 1.2 0 0 1 0 2.4h-1.4M15.6 21v-4h1a2 2 0 0 1 0 4zM20.4 21v-4h2M20.4 19h1.6" fill="none" stroke="#fff" stroke-width=".9"/>`),
  text: page(`<path d="M10.5 13.5h12M10.5 17h12M10.5 20.5h12M10.5 24h7" stroke="#5F87C7" stroke-width="1.6" stroke-linecap="round"/>`),
  book: page(`<path d="M10 13.5h9.5a2 2 0 0 1 2 2v9h-9.5a2 2 0 0 1-2-2z" fill="#0F9D8A"/><path d="M12 13.5v11" stroke="#0B6F62" stroke-width="1.2"/><path d="M14 17h5" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>`),
  app: `<rect class="pg" x="3.5" y="5.5" width="25" height="21" rx="2.5"/><path d="M3.5 8a2.5 2.5 0 0 1 2.5-2.5h20A2.5 2.5 0 0 1 28.5 8v3h-25z" fill="#1A73E8"/><rect x="9" y="15" width="14" height="2" rx="1" fill="#C5CAE9"/><rect x="9" y="19" width="9" height="2" rx="1" fill="#C5CAE9"/>`,
  subtitle: page(`<rect x="9.5" y="14" width="14" height="9" rx="2" fill="#546E7A"/><path d="M12 17.5h4M17.5 17.5h3.5M12 20h7" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>`),
  file: page(""),
};

/** Page colours for light and dark themes, as CSS for an SVG holding `fileArt` markup. */
export const filePalette = {
  light: { page: "#fff", fold: "#E8EAED", edge: "#9AA0A6" },
  dark: { page: "#E4E6EA", fold: "#C4C8CE", edge: "#6B7078" },
} as const;

/** A complete standalone SVG for a kind, in the light or dark palette. */
export function fileSvg(kind: FileKind, theme: "light" | "dark" = "light", size = 32): string {
  const p = filePalette[theme];
  const art = fileArt[kind]
    .replaceAll('class="pg"', `fill="${p.page}" stroke="${p.edge}"`)
    .replaceAll('class="fold"', `fill="${p.fold}" stroke="${p.edge}"`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="${size}" height="${size}">${art}</svg>`;
}
