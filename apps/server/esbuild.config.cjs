const esbuild = require("esbuild");
const isDev = process.argv.includes("--watch");

esbuild.build({
  entryPoints: ["./src/index.ts"],
  outfile: "../../packages/server/index.js",
  bundle: true,
  platform: "node",
  target: "es2020",
  format: "cjs",
  minify: !isDev,
  sourcemap: isDev ? "inline" : false,
  logLevel: "info",
});
