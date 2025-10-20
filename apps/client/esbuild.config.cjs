const esbuild = require("esbuild");
const isDev = process.argv.includes("--watch");
const glob = require("fast-glob");
const path = require("node:path");
const filesDir = path.join(__dirname, "src");
console.log(filesDir);
const tsFiles = glob.sync(`./src/**/*.ts`);
console.log(tsFiles);
esbuild.build({
  entryPoints: tsFiles,
  // outfile: "../../client_packages/index.js",
  outdir: "../../client_packages",
  bundle: true,
  platform: "browser",
  target: "es2020",
  format: "iife",
  // external: ["ragemp-client", "@ragempcommunity/*"],
  minify: !isDev,
  sourcemap: isDev ? "inline" : false,
  logLevel: "info",
});
