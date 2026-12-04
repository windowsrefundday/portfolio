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
        <div><p class="meta">Experience</p><h3>${link("IT Intern, Durham VA IT", "projects.html#warranty-label-printer")}</h3><p>Brought on to image computers, I went beyond the assignment and built a scan-to-label warranty tool that cut the average from about 53 to 15 seconds per computer in a small on-site test.</p></div>
        <div><p class="meta">Leadership</p><h3>Founder &amp; President, AITC</h3><p>Enloe’s AI and Technology Innovation Club. Students build websites, apps, and automations, and the club is now entering hackathons and training members to win them.</p></div>
        <div><p class="meta">Recognition</p><h3>2nd nationally, FBLA</h3><p>Computer Problem Solving, 2025. Also placed at NC FBLA, TSA, and DECA.</p></div>
        <div><p class="meta">AI development</p><h3>Building with AI since 2023</h3><p>Daily work with Claude Code and Codex, plus ${link("pi-antigravity-auth", "https://github.com/windowsrefundday/pi-antigravity-auth")}, an extension for the Pi coding agent.</p></div>
        <div><p class="meta">Community</p><h3>${link("Future Scholars Association", "https://fsa-sand.vercel.app/")}</h3><p>Helped build the website for a student-run <mark class="callout">501(c)(3)</mark> that connects donors and volunteers with Title I classrooms in Wake County.</p></div>
        <div><p class="meta">Certification</p><h3>PCEP, Python Institute</h3><p>Certified Entry-Level Python Programmer, May 2025.</p></div>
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
