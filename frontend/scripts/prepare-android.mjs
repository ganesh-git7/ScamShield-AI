import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(root, "node_modules/@capacitor/android/capacitor");
const destination = resolve(root, "android/capacitor-android");
const settingsPath = resolve(root, "android/capacitor.settings.gradle");

mkdirSync(destination, { recursive: true });
cpSync(source, destination, { recursive: true, force: true });

const settings = readFileSync(settingsPath, "utf8").replace(
  /project\(':capacitor-android'\)\.projectDir = new File\([^\r\n]*\)/,
  "project(':capacitor-android').projectDir = new File(settingsDir, 'capacitor-android')",
);
writeFileSync(settingsPath, settings);
console.log("Prepared writable local Capacitor Android module.");
