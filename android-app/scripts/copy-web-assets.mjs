import { cp, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const appDirectory = resolve(scriptDirectory, "..");
const websiteDirectory = resolve(appDirectory, "..");
const webDirectory = resolve(appDirectory, "www");

await mkdir(webDirectory, { recursive: true });

for (const entry of ["index.html", "style.css", "manifest.json", "icons", "vendor"]) {
  await cp(
    resolve(websiteDirectory, entry),
    resolve(webDirectory, entry),
    { recursive: true, force: true }
  );
}
