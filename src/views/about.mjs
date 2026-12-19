import { opportunities, site } from "../content/site.mjs";
import { endorsement, escapeHtml as html, link, primaryNav } from "../layout.mjs";

const projectUrl = (project) => `projects.html#${project.id}`;

function recognition() {
  return [
    ["2nd nationally, FBLA", "Computer Problem Solving, 2025. Also placed at NC FBLA, TSA, and DECA."],
    ["Founder & President, AITC", "Enloe’s AI and Technology Innovation Club. Students build websites, apps, and automations, and the club is now entering hackathons and training members to win them."],
    ["Future Scholars Association", `Helped build the website for a student-run 501(c)(3) that connects donors and volunteers with Title I classrooms in Wake County. ${link("fsa-sand.vercel.app", "https://fsa-sand.vercel.app/")}`, true],
    ["Building with AI since 2023", `Daily work with Claude Code and Codex, plus ${link("pi-antigravity-auth", "https://github.com/windowsrefundday/pi-antigravity-auth")}, an extension for the Pi coding agent.`, true],
    ["PCEP, Python Institute", "Certified Entry-Level Python Programmer, May 2025."],
    ["Enloe High School", "Class of 2028."],
  ].map(([title, detail, raw]) => `
        <div class="credit"><h3>${html(title)}</h3><p>${raw ? detail : html(detail)}</p></div>`).join("");
}

export function about(projects) {
  const byId = Object.fromEntries(projects.map((project) => [project.id, project]));
  const { opencat } = byId;
  const peel = byId["warranty-label-printer"];
  return `
    <section class="ts-edition" aria-labelledby="intro-title">
      <h1 class="title" id="intro-title">${site.name}</h1>
      <p class="context">${html(site.focus)} I’m based in Raleigh, NC and open to software engineering internships and research opportunities.</p>
      ${primaryNav("about", "menu")}
      <div class="work">
        <img class="portrait" src="assets/portraits/joel-fbla-panorama.webp" width="1983" height="793" alt="Joel Manuel smiling and holding his FBLA trophy at night" fetchpriority="high">
      </div>
      <div class="other">
        <a href="#warranty-title"><img src="assets/peel-label.webp" width="1000" height="650" alt="A sample Peel label: HP warranty active, serial number, model, and expiration date" loading="lazy"><span>Peel</span></a>
        <a href="${projectUrl(opencat)}"><img src="assets/opencat-hero.webp" width="1200" height="780" alt="OpenCat logo next to a menu where every link carries a short keyboard hint" loading="lazy"><span>OpenCat</span></a>
      </div>
    </section>

    <div class="ts-flow">
      <section class="piece-2" aria-labelledby="warranty-title">
        <img class="mark" src="assets/peel-wordmark.svg" width="308" height="104" alt="Peel" loading="lazy">
        <h2 class="heading" id="warranty-title">From service-tag scan to printed warranty label in about 15 seconds.</h2>
        <div class="work">
          <div class="result">
            <p><span class="number">52.6</span><span class="unit">seconds by hand</span></p>
            <p><span class="number now">14.9</span><span class="unit">seconds with Peel</span></p>
          </div>
          <p class="note">Average per computer for the warranty-labeling step, about 72% less time. The automated average comes from two runs totaling 10 computers. This was a small on-site timing test at Durham VA IT, not a department-wide study.</p>
          <div class="peel-demo">
            <figure class="peel-photo">
              <img src="assets/peel-scan.webp" width="800" height="1008" alt="A hand holding a barcode scanner with its green light on, resting on a stack of desktop computers, with the label printer on a shelf behind it" loading="lazy">
              <figcaption>Scanning a computer’s service tag at Durham VA IT. I blurred the asset labels.</figcaption>
            </figure>
            <figure class="peel-output">
              <pre aria-label="Example Peel terminal output for a computer with an active warranty">MODEL    : HP SAMPLE MODEL 001
TAG / SN : MXLSAMPLE01
STATUS   : [ACTIVE WARRANTY]
START    : June 14, 2025
EXPIRES  : June 14, 2028
SOURCE   : VERIFIED LIVE (Vendor Portal)
--------------------------------------
ENTITLEMENTS:
 * Onsite hardware service
 * Defective Media Retention
--------------------------------------
[LABEL PRINTED] sent to: TSC MB341
[TSC MB341 (300 dpi)] Scan Barcode &gt;</pre>
              <figcaption>The screen after a scan, then the label prints. This example’s serial number, model and dates are made up.</figcaption>
            </figure>
          </div>
          ${endorsement(peel.quote)}
        </div>
      </section>

      <section class="piece-3" aria-labelledby="assignment-title">
        <h2 class="heading" id="assignment-title">My assignment at Durham VA IT was imaging computers.</h2>
        <p class="context">While doing that, I kept repeating the same warranty lookup and handwritten label for every machine, so I went beyond the assignment and built a tool that checks the manufacturer’s site and prints the label from one scan. I used AI to generate the code, then tested and tuned the workflow on real computers and the physical printer. ${link("Public GitHub repo", "https://github.com/windowsrefundday/warranty-label-printer")}</p>
      </section>

      <section class="piece-4" aria-label="OpenCat">
        <div class="work"><a href="${projectUrl(opencat)}"><img src="assets/opencat-hero.webp" width="1200" height="780" alt="OpenCat logo next to a menu where every link carries a short keyboard hint" loading="lazy"></a></div>
        <p class="context"><strong>OpenCat</strong> reads the focused window’s accessibility hierarchy and labels clickable controls with short keyboard hints. Its overlay keeps focus in the app you’re using. It is still in user testing. ${link("Email me to apply for early access", `mailto:${site.email}?subject=OpenCat%20early%20access`)}</p>
      </section>

      <section class="piece-5" aria-label="MatterHub">
        <div class="work"><video controls playsinline preload="metadata" poster="assets/matterhub-demo.webp" src="assets/matterhub-demo.mp4" aria-label="The MatterHub kiosk controlling rooms and devices from its touchscreen."></video></div>
        <p class="context"><strong>MatterHub</strong> is an AI smart home system and Raspberry Pi kiosk platform for TiE Young Entrepreneurs NC, built since July 2025. <strong>I built an entire Linux-based operating system for it.</strong> Core smart-home interactions stay close to the home network, and Home Assistant APIs handle devices, states, services, and automations. ${link("See how it fits together", "projects.html#matterhub")}</p>
      </section>

      <section class="piece-6" aria-label="All projects">
        <div class="records">
          <h2 class="range-title">All projects</h2>
          <ol class="range">${projects.map((project) => `
            <li><a href="${projectUrl(project)}"><span class="range-name">${html(project.title)}</span><span class="range-date">${html(project.date)}</span><span class="range-summary">${html(project.summary)}</span></a></li>`).join("")}
          </ol>
        </div>
        <figure class="work">
          <img src="assets/edge-remover.png" width="521" height="197" alt="The Edge Remover window with buttons to remove Edge Chromium, Edge UWP, or both, and to create a system restore point" loading="lazy">
          <figcaption>The original Edge Remover screenshot, from the Windows utility I started at age 11.</figcaption>
        </figure>
      </section>

      <section class="piece-7" aria-labelledby="credits-title">
        <h2 class="heading" id="credits-title">Recognition and leadership</h2>
        <div class="records credits">${recognition()}
        </div>
      </section>

      <section class="piece-8" aria-labelledby="contact-title">
        <h2 class="heading" id="contact-title">Open to internships and research.</h2>
        <p class="context">${html(opportunities.join(", "))}. I usually reply within about 24 hours.</p>
        <div class="action">
          ${link(site.email, `mailto:${site.email}?subject=Portfolio%20contact`, "ts-button")}
          <p class="more">${link("Write a message", "contact.html")} · ${link("Download résumé", site.resume)}</p>
        </div>
      </section>
    </div>`;
}
