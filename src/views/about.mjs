import { site } from "../content/site.mjs";
import { escapeHtml as html, link } from "../layout.mjs";

const projectUrl = (project) => `projects.html#${project.id}`;

function projectTitle(project) {
  return `<h3>${link(project.title, projectUrl(project))}</h3>${project.status ? `<span class="status">${html(project.status)}</span>` : ""}`;
}

export function about(projects) {
  return `
    <section class="intro" aria-labelledby="intro-title">
      <div class="intro-backdrop">
        <img src="assets/portraits/joel-fbla-panorama.webp" width="1983" height="793" alt="Joel Manuel holding his FBLA trophy" fetchpriority="high">
      </div>
      <div class="intro-name">
        <h1 id="intro-title">${site.name}</h1>
      </div>
      <div class="intro-copy">
        <p class="intro-focus">${site.focus}</p>
        <p class="measure">I’m based in Raleigh, NC and open to software engineering internships and research opportunities.</p>
        <div class="actions">
          ${link("View projects", "projects.html", "button")}
          ${link("Download résumé", site.resume, "button button-secondary")}
        </div>
      </div>
    </section>
    <section class="home-section" aria-labelledby="highlights-title">
      <h2 id="highlights-title">Highlights</h2>
      <div class="highlights">
        <div><p class="meta">Education</p><h3>Enloe High School</h3><p>Class of 2028.</p></div>
        <div><p class="meta">Leadership</p><h3>Founder &amp; President, AITC</h3><p>Enloe’s AI and Technology Innovation Club helps students learn by building websites, apps, and automations.</p></div>
        <div><p class="meta">Recognition</p><h3>2nd nationally, FBLA</h3><p>Computer Problem Solving, 2025.</p></div>
        <div><p class="meta">Current build</p><h3>${link("MatterHub", "projects.html#matterhub")}</h3><p>AI smart home system and Raspberry Pi kiosk platform integrating Home Assistant APIs.</p></div>
      </div>
    </section>
    <section class="home-section" aria-labelledby="projects-title">
      <h2 id="projects-title">Selected projects</h2>
      <div class="project-index">${projects.map((project) => `
        <article class="project-index-row">
          <div class="inline-title">${projectTitle(project)}</div>
          <p>${html(project.summary)}</p>
        </article>`).join("")}
      </div>
    </section>`;
}
