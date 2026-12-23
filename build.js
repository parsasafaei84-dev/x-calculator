const fs = require("node:fs");
const path = require("node:path");
const esbuild = require("esbuild");

async function build() {
  const out = path.join(__dirname, "dist");
  fs.mkdirSync(out, { recursive: true });
  fs.copyFileSync(path.join(__dirname, "src", "index.html"), path.join(out, "index.html"));
  await esbuild.build({
    entryPoints: [path.join(__dirname, "src", "renderer.js")],
    bundle: true,
    platform: "browser",
    format: "iife",
    target: ["chrome120"],
    outfile: path.join(out, "renderer.js"),
    minify: true
  });
}
build().catch(err => { console.error(err); process.exit(1); });