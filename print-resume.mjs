// Prints resume.html to assets/joel-resume.pdf with headless Chrome. Run `node build.mjs` first.
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const page = fileURLToPath(new URL("./resume.html", import.meta.url));
const out = fileURLToPath(new URL("./assets/joel-resume.pdf", import.meta.url));
execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", `--print-to-pdf=${out}`, `file://${page}`], { stdio: "inherit" });
