// Capture a 1440×900 screenshot of a live site into public/work/<name>.png
// Usage: npm run shot -- https://example.com example
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const [url, name] = process.argv.slice(2);
if (!url || !name) {
  console.error("Usage: npm run shot -- <url> <file-name-without-extension>");
  process.exit(1);
}

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error("No Chrome/Edge found. Set CHROME_PATH to your browser executable.");
  process.exit(1);
}

const outDir = resolve("public/work");
mkdirSync(outDir, { recursive: true });
const out = resolve(outDir, `${name}.png`);

execFileSync(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1440,900",
    "--virtual-time-budget=8000",
    `--screenshot=${out}`,
    url,
  ],
  { stdio: "inherit", timeout: 60_000 }
);
// Shrink to WebP (~60 KB instead of ~900 KB) when Python + Pillow are available.
let file = `${name}.png`;
try {
  execFileSync(
    "python",
    [
      "-I",
      "-c",
      "import sys,os;from PIL import Image;s=sys.argv[1];Image.open(s).convert('RGB').save(s[:-4]+'.webp','WEBP',quality=82,method=6);os.remove(s)",
      out,
    ],
    { stdio: "ignore" }
  );
  file = `${name}.webp`;
} catch {
  /* keep the PNG */
}
console.log(`Saved public/work/${file}\nAdd  image: "work/${file}"  to the entry in src/content.ts`);
