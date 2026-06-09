// esbuild.config.js
const esbuild = require("esbuild");
const path = require("path");
const { spawn } = require("child_process");
const isDev = process.argv.includes("--watch");

let nodeProcess = null;

function startNode() {
  if (nodeProcess) {
    nodeProcess.kill();
  }
  nodeProcess = spawn("node", [path.resolve("../../build/backend/index.js")], {
    stdio: "inherit",
  });
}

const buildLogger = {
  name: "build-logger",
  setup(build) {
    build.onStart(() => {
      console.log("🔨 Начало сборки RageMP сервера...");
      console.log("📦 Трансформация синтаксиса активирована");
      console.log("🚫 TypeORM и зависимости исключены из бандла");
    });

    build.onEnd((result) => {
      if (result.errors.length === 0) {
        console.log("✅ Сборка успешна!");
        console.log(
          `📄 Выходной файл: ${path.resolve("../../build/backend/index.js")}`
        );
        // --- ВАЖНО ---
        if (isDev) startNode(); // <-- автозапуск или рестарт сервера
      } else {
        console.error("❌ Ошибки при сборке:");
        result.errors.forEach((error) => {
          console.error(`  - ${error.text}`);
        });
      }

      if (result.warnings.length > 0) {
        console.warn("⚠️ Предупреждения:");
        result.warnings.forEach((warning) => {
          console.warn(`  - ${warning.text}`);
        });
      }
    });
  },
};

// Основная конфигурация esbuild
const buildOptions = {
  entryPoints: ["./src/index.ts"],
  outfile: "../../build/backend/index.js",
  bundle: true,
  platform: "node",
  target: "es2015",
  format: "cjs",
  minify: !isDev,
  sourcemap: isDev ? "inline" : false,
  logLevel: "info",
  external: [
    "reflect-metadata",
    "typeorm",
    "mysql",
    "mysql2",
    "pg",
    "sqlite",
    "sqlite3",
    "oracle",
    "oracledb",
    "better-sqlite3",
    "mssql",
    "mongodb",
    "ioredis",
    "redis",
    "crypto",
    "fs",
    "path",
  ],
  treeShaking: false,
  plugins: [buildLogger],
};

if (isDev) {
  console.log("👀 Запуск в режиме разработки (watch mode)...\n");
  esbuild.context(buildOptions).then((ctx) => {
    ctx.watch();
    console.log("✨ Готово! Ожидание изменений файлов...\n");
    // Первый автозапуск после начальной сборки
    startNode();
  });
} else {
  console.log("🏗️ Запуск production сборки...\n");
  esbuild.build(buildOptions).catch(() => process.exit(1));
}
