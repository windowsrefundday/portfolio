// MatterHub system diagram as real HTML + CSS (styles: src/styles/architecture.css).
// Copy comes from the "matterhub" entry in src/content/projects.json and from what the owner has said.
// The AI assistant is drawn with a dashed outline and a visible "Experimental" tag.
const pair = `<span aria-hidden="true"><span></span><span></span></span>`;

export function architecture() {
  return `<figure class="arch" aria-labelledby="matterhub-arch-caption">
  <p class="arch-lede"><strong>Local-first.</strong> Core smart-home interactions stay close to the home network.</p>
  <div class="arch-map">
    <section class="arch-kiosk" aria-labelledby="arch-kiosk-name">
      <div class="arch-head">
        <p class="arch-name" id="arch-kiosk-name">Raspberry Pi kiosk</p>
        <p class="arch-desc">The touchscreen computer. It runs a Linux-based operating system I built.</p>
      </div>
      <div class="arch-inside">
        <div class="arch-node">
          <p class="arch-name">Web OS UI</p>
          <p class="arch-desc">Operating-system-style interface for real-time smart-home control.</p>
          <p class="arch-conn">Talks to Home Assistant.</p>
          <span class="arch-link arch-link--down">${pair}</span>
        </div>
        <div class="arch-node arch-node--exp">
          <p class="arch-name">Hey Matter</p>
          <p class="arch-kind">In-house AI assistant</p>
          <p class="arch-desc">Our own proactive assistant, a modern-day Siri that runs on the kiosk’s internal computer. It has memory and works for more than the home.</p>
          <p class="arch-conn">Talks to Home Assistant. Interfaces with OpenClaw.</p>
          <p class="arch-tag">Experimental</p>
          <span class="arch-link arch-link--down">${pair}</span>
        </div>
      </div>
    </section>
    <div class="arch-node arch-ha">
      <p class="arch-name">Home Assistant APIs</p>
      <p class="arch-desc">Device discovery, states, services, and automations through one surface.</p>
    </div>
    <div class="arch-node arch-claw">
      <p class="arch-name">OpenClaw</p>
      <p class="arch-desc">The agent the assistant interfaces with for work beyond the home.</p>
      <span class="arch-link arch-link--side">${pair}</span>
    </div>
  </div>
  <ul class="arch-key" role="list">
    <li><span class="arch-link arch-link--key">${pair}</span><span>Arrows run both ways: requests out, results back.</span></li>
    <li><span class="arch-swatch" aria-hidden="true"></span><span>Dashed outline: experimental.</span></li>
  </ul>
  <figcaption id="matterhub-arch-caption">MatterHub system: a Raspberry Pi kiosk running a Linux-based OS I built, with the Web OS UI and Hey Matter, an experimental in-house AI assistant, on it. Both talk to Home Assistant, and the assistant also interfaces with OpenClaw.</figcaption>
</figure>`;
}
