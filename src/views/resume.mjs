import { site } from "../content/site.mjs";
import { escapeHtml as html, jumpLinks, link, list, pageHeader } from "../layout.mjs";

function resumeContent(section) {
  if (section.linkedList) {
    const intro = (section.paragraphs ?? []).map((line) => `<p>${html(line)}</p>`).join("");
    return intro + list(section.linkedList, ({ label, href, detail }) => `${link(label, href)}. ${html(detail)}`);
  }
  if (section.list) return list(section.list);
  if (section.skills) return list(section.skills, html, "skill-list");
  if (section.paragraphs) return section.paragraphs.map((line) => `<p>${html(line)}</p>`).join("");
  return section.entries.map(({ title, date, detail }) => `
    <div class="resume-entry">
      <h3>${html(title)}</h3>
      ${date ? `<p class="meta">${html(date)}</p>` : ""}
      <p>${html(detail)}</p>
    </div>`).join("");
}

export function resumePage(sections) {
  return `${pageHeader("Résumé", "Education, experience, leadership, awards, and technical projects.")}
    <div class="actions resume-actions">${link("Download résumé PDF", site.resume, "button")}</div>
    ${jumpLinks(sections, "Jump to résumé section")}
    <div class="detail-list">${sections.map((section) => `
      <section class="detail-row" id="${section.id}">
        <div><h2>${html(section.title)}</h2>${section.subtitle ? `<p class="meta">${html(section.subtitle)}</p>` : ""}</div>
        <div class="detail-copy">${resumeContent(section)}</div>
      </section>`).join("")}</div>`;
}
