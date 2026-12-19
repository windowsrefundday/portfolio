import { projectSlugs } from "../content/site.mjs";
import { endorsement, escapeHtml as html, jumpLinks, link, list, pageHeader } from "../layout.mjs";
import { architecture } from "./architecture.mjs";

export function projectPage(projects) {
  return `${pageHeader("Projects", "Software I’ve built, from smart home systems to native apps and browser tooling.")}
    ${jumpLinks(projects, "Jump to project")}
    <div class="detail-list">${projects.map((project) => `
      <article class="detail-row project-detail" id="${project.id}">
        <div>
          <p class="meta">${html(project.date)}</p>
          <div class="inline-title"><h2>${projectSlugs[project.id] ? link(project.title, `${projectSlugs[project.id]}/`) : html(project.title)}</h2>${project.status ? `<span class="status">${html(project.status)}</span>` : ""}</div>
        </div>
        <div class="detail-copy">
          <p class="project-summary">${html(project.summary)}</p>
          ${project.image ? `<figure class="project-video"><img src="${html(project.image.src)}" alt="${html(project.image.alt)}" width="${project.image.width}" height="${project.image.height}" loading="lazy"><figcaption>${html(project.image.caption)}</figcaption></figure>` : ""}
          ${project.video ? `<figure class="project-video"><video controls playsinline preload="metadata" poster="${html(project.video.poster)}" src="${html(project.video.src)}" aria-label="${html(project.video.caption)}"></video><figcaption>${html(project.video.caption)}</figcaption></figure>` : ""}
          ${project.details.map((detail) => `<p>${html(detail)}</p>`).join("")}
          ${project.quote ? endorsement(project.quote) : ""}
          ${project.points.length ? list(project.points, ({ label, detail }) => `<strong>${html(label)}.</strong> ${html(detail)}`) : ""}
        </div>
        <div class="project-resources">
          <p class="technology"><strong>Technology</strong> ${html(project.technologies.join(", "))}</p>
          ${project.links.length || projectSlugs[project.id] ? list([
            ...(projectSlugs[project.id] ? [{ label: `Full ${project.title} page`, href: `${projectSlugs[project.id]}/` }] : []),
            ...project.links,
          ], ({ label, href }) => link(label, href), "link-list") : ""}
        </div>${project.id === "matterhub" ? `
        <div class="project-figure">${architecture()}</div>` : ""}
      </article>`).join("")}</div>`;
}
