const glob = require("fast-glob");
const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");
const isDev = process.argv.includes("--watch");

const tsFiles = glob
  .sync("./src/**/*.ts")
  .filter((f) => !f.endsWith("main.ts"));
const importLines = tsFiles.map((f) => {
  const relPath = "./" + path.relative("./src", f).replace(/\\/g, "/");
  return `import "${relPath}";`;
});
fs.writeFileSync("./src/main.ts", importLines.join("\n"));

esbuild.build({
  entryPoints: ["./src/main.ts"],
  outfile: "../../client_packages/gamemode/index.js",
  bundle: true,
  platform: "browser",
  target: "es2020",
  format: "iife",
  minify: !isDev,
  sourcemap: isDev ? "inline" : false,
  logLevel: "info",
  tsconfig: "tsconfig.json",
});
