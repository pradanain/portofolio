import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const BROWSER_CANDIDATES = [
  process.env.CHROME_BIN,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium-browser",
  "/usr/bin/chromium",
].filter(Boolean);

const browserPath = BROWSER_CANDIDATES.find((candidate) => existsSync(candidate));

if (!browserPath) {
  console.error("Error: Could not find a Chromium-based browser (Chrome/Edge) to render PDF.");
  process.exit(1);
}

const templatePath = resolve("scripts/cv/template.html");
const outputPath = resolve("public/cv_novanniindipradana.pdf");
const templateUrl = pathToFileURL(templatePath).href;

execFileSync(
  browserPath,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--print-to-pdf=${outputPath}`,
    templateUrl,
  ],
  { stdio: "inherit" }
);

console.log(`Generated CV PDF at: ${outputPath}`);
