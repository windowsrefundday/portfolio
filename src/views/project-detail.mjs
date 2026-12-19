import { projectSlugs } from "../content/site.mjs";
import { endorsement, escapeHtml as html, link, list, pageHeader } from "../layout.mjs";
import { architecture } from "./architecture.mjs";

export function projectDetailPage(project, projects) {
  const others = projects.filter((p) => p.id !== project.id && projectSlugs[p.id]);
  const peelExtra = project.id === "warranty-label-printer" ? `
          <figure class="project-video">
            <img src="../assets/peel-scan.webp" width="800" height="1008" alt="A hand holding a barcode scanner with its green light on, resting on a stack of desktop computers, with the label printer on a shelf behind it" loading="lazy">
            <figcaption>Scanning a computer’s service tag at Durham VA IT. I blurred the asset labels.</figcaption>
          </figure>` : "";
  return `${pageHeader(project.title, project.summary)}
    <nav class="jump-links" aria-label="Project navigation">
      ${link("All projects", "../projects.html")}
      ${others.map((other) => link(other.title, `../${projectSlugs[other.id]}/`)).join("")}
    </nav>
    <div class="detail-list">
      <article class="detail-row project-detail">
        <div>
          <p class="meta">${html(project.date)}</p>
          <div class="inline-title"><h2>Overview</h2>${project.status ? `<span class="status">${html(project.status)}</span>` : ""}</div>
        </div>
        <div class="detail-copy">
          ${project.image ? `<figure class="project-video"><img src="../${html(project.image.src)}" alt="${html(project.image.alt)}" width="${project.image.width}" height="${project.image.height}" fetchpriority="high"><figcaption>${html(project.image.caption)}</figcaption></figure>` : ""}
          ${project.video ? `<figure class="project-video"><video controls playsinline preload="metadata" poster="../${html(project.video.poster)}" src="../${html(project.video.src)}" aria-label="${html(project.video.caption)}"></video><figcaption>${html(project.video.caption)}</figcaption></figure>` : ""}
          ${peelExtra}
          ${project.details.map((detail) => `<p>${html(detail)}</p>`).join("")}
          ${project.quote ? endorsement(project.quote) : ""}
          ${project.points.length ? list(project.points, ({ label, detail }) => `<strong>${html(label)}.</strong> ${html(detail)}`) : ""}
        </div>
        <div class="project-resources">
          <p class="technology"><strong>Technology</strong> ${html(project.technologies.join(", "))}</p>
          ${project.links.length ? list(project.links, ({ label, href }) => link(label, href), "link-list") : ""}
          <p>${link("← Back to all projects", "../projects.html")}</p>
        </div>${project.id === "matterhub" ? `
        <div class="project-figure">${architecture()}</div>` : ""}
      </article>
    </div>`;
}
