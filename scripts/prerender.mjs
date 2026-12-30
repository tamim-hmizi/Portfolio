// Writes the rendered page into dist/index.html, so crawlers and link previews get real content without JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";
import { build } from "vite";

const root = new URL("../", import.meta.url);
const page = new URL("dist/index.html", root);
const bundle = new URL("dist-ssr/", root);
const EMPTY_ROOT = '<div id="root"></div>';

try {
  await build({
    logLevel: "warn",
    build: { ssr: "src/entry-server.ts", outDir: "dist-ssr", copyPublicDir: false, rollupOptions: { output: { entryFileNames: "entry.mjs" } } },
  });
  const { render } = await import(new URL("entry.mjs", bundle).href);
  const html = await readFile(page, "utf8");
  if (html.split(EMPTY_ROOT).length !== 2) throw new Error("dist/index.html must contain one empty root element");
  await writeFile(page, html.replace(EMPTY_ROOT, () => `<div id="root">${render()}</div>`));
  console.log("prerendered dist/index.html");
} finally {
  await rm(bundle, { recursive: true, force: true });
}
