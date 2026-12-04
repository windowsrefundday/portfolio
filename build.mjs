import { readFile, writeFile } from "node:fs/promises";
import { pages } from "./src/content/site.mjs";
import { layout } from "./src/layout.mjs";
import { about } from "./src/views/about.mjs";
import { contactPage } from "./src/views/contact.mjs";
import { projectPage } from "./src/views/projects.mjs";
import { resumePage } from "./src/views/resume.mjs";

const [projects, resume] = await Promise.all(
  ["projects", "resume"].map(async (name) => JSON.parse(
    await readFile(new URL(`./src/content/${name}.json`, import.meta.url), "utf8"),
  )),
);

const content = {
  about: ["Joel Manuel’s portfolio. AI, software systems, and smart home technology.", about(projects)],
  projects: ["Selected engineering and software projects.", projectPage(projects)],
  resume: ["Joel Manuel’s résumé, experience, education, and awards.", resumePage(resume)],
  contact: ["Contact Joel Manuel about internships, research, and software projects.", contactPage(), "src/contact.mjs"],
};

await Promise.all(pages.map((page) => writeFile(
  new URL(page.path, import.meta.url),
  layout(page, ...content[page.id]).replace(/[ \t]+$/gm, ""),
)));
