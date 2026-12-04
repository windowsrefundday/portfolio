import { site, opportunities } from "../content/site.mjs";
import { link, list, pageHeader } from "../layout.mjs";

export function contactPage() {
  const contacts = [
    ["Email", site.email, `mailto:${site.email}`],
    ["Phone", site.phone.label, site.phone.href],
    ["LinkedIn", "Joel Manuel", site.linkedin],
    ["GitHub", "WindowsRefundDay", site.github],
    ["X", "@WindowsRefundDay", site.social],
  ];
  return `${pageHeader("Contact", "I’m open to internships, research roles, and engineering opportunities.")}
    <div class="contact-grid">
      <div>
        <section class="contact-section">
          <h2>Get in touch</h2>
          <dl class="contact-list">
            ${contacts.map(([label, value, href]) => `<div><dt>${label}</dt><dd>${link(value, href)}</dd></div>`).join("")}
            <div><dt>Location</dt><dd>${site.location}</dd></div>
          </dl>
        </section>
        <section class="contact-section">
          <h2>What I’m looking for</h2>
          ${list(opportunities)}
        </section>
      </div>
      <section class="contact-section">
        <h2>Write a message</h2>
        <p id="email-instructions">This opens a draft in your email app. I usually reply within about 24 hours.</p>
        <form id="contact-form" data-recipient="${site.email}" aria-describedby="email-instructions">
          <div class="field-row">
            <label>Name <input type="text" name="name" autocomplete="name" required></label>
            <label>Email <input type="email" name="email" autocomplete="email" required></label>
          </div>
          <label>Subject <input type="text" name="subject"></label>
          <label>Message <textarea name="message" rows="6" required></textarea></label>
          <button class="button" type="submit">Open email draft</button>
        </form>
        <noscript><p>Email me directly at ${link(site.email, `mailto:${site.email}`)}.</p></noscript>
      </section>
    </div>`;
}
