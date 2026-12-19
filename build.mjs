import { copyFileSync } from "node:fs";
import { build } from "esbuild";
for (const file of [
  "space-grotesk-latin-400",
  "space-grotesk-latin-500",
  "space-grotesk-latin-700",
  "ibm-plex-mono-latin-400",
]) {
  const font = file.split("-latin")[0],
    name = file + "-normal.woff2";
  copyFileSync(
    "node_modules/@fontsource/" + font + "/files/" + name,
    "dist/" + name,
  );
}
await build({
  entryPoints: ["main.js"],
  bundle: true,
  format: "esm",
  splitting: true,
  minify: true,
  outdir: "dist",
  entryNames: "app",
  chunkNames: "module-[name]",
});
