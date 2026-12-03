const page = document.body.dataset.page;

document.querySelectorAll("[data-nav]").forEach((link) => {
  if (link.dataset.nav === page) {
    link.setAttribute("aria-current", "page");
  }
});

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const name = data.get("name") || "";
    const email = data.get("email") || "";
    const subject = data.get("subject") || "Portfolio contact";
    const message = data.get("message") || "";
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:joeljmanuel@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

(() => {
  const layer = document.querySelector(".glitch-layer");
  if (!layer) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const pngs = Array.from(layer.querySelectorAll("img.glitch"));
  const canvas = document.createElement("canvas");
  canvas.className = "glitch-canvas";
  canvas.setAttribute("aria-hidden", "true");
  layer.appendChild(canvas);
  const ctx = canvas.getContext("2d", { alpha: true });

  const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
  let W = 0;
  let H = 0;

  const resize = () => {
    const r = layer.getBoundingClientRect();
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  let resizeTimer;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 180);
  };
  window.addEventListener("resize", onResize, { passive: true });

  const rand = (a, b) => a + Math.random() * (b - a);
  const randInt = (a, b) => Math.floor(rand(a, b));

  const drawTearBand = () => {
    const y = rand(0, H);
    const h = rand(4, 38);
    const shift = rand(-80, 80);
    ctx.fillStyle = `rgba(255,255,255,${rand(0.18, 0.6)})`;
    ctx.fillRect(shift, y, W + Math.abs(shift), h);
  };

  const drawScanBurst = () => {
    const y = rand(0, H);
    const count = randInt(3, 11);
    ctx.fillStyle = `rgba(255,255,255,${rand(0.25, 0.7)})`;
    for (let i = 0; i < count; i++) ctx.fillRect(0, y + i * 3, W, 1);
  };

  const drawChannelShift = () => {
    const y = rand(0, H);
    const h = rand(18, 90);
    ctx.fillStyle = `rgba(255,60,60,${rand(0.12, 0.3)})`;
    ctx.fillRect(rand(-40, 40), y, W, h);
    ctx.fillStyle = `rgba(60,220,255,${rand(0.12, 0.3)})`;
    ctx.fillRect(rand(-40, 40), y + rand(-5, 5), W, h);
  };

  const drawNoiseBlock = () => {
    const bw = rand(60, 280);
    const bh = rand(10, 44);
    const bx = rand(0, Math.max(0, W - bw));
    const by = rand(0, Math.max(0, H - bh));
    const step = 4;
    for (let x = 0; x < bw; x += step) {
      for (let y = 0; y < bh; y += step) {
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.55})`;
        ctx.fillRect(bx + x, by + y, step, step);
      }
    }
  };

  const drawBlockShift = () => {
    const bw = rand(80, 320);
    const bh = rand(14, 60);
    const bx = rand(0, W - bw);
    const by = rand(0, H - bh);
    ctx.fillStyle = `rgba(255,255,255,${rand(0.1, 0.35)})`;
    ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = `rgba(0,0,0,${rand(0.2, 0.5)})`;
    ctx.fillRect(bx + rand(-12, 12), by + rand(-4, 4), bw, 2);
  };

  const ops = [drawTearBand, drawScanBurst, drawChannelShift, drawNoiseBlock, drawBlockShift];

  const randomPolygon = () => {
    const n = randInt(8, 16);
    const pts = [];
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const a = t * Math.PI * 2;
      const r = 40 + Math.random() * 55;
      const x = 50 + Math.cos(a) * r;
      const y = 50 + Math.sin(a) * r;
      pts.push(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
    }
    return `polygon(${pts.join(",")})`;
  };

  const erasePng = () => {
    if (!pngs.length) return;
    const p = pngs[randInt(0, pngs.length)];
    const prev = p.style.clipPath;
    p.style.clipPath = randomPolygon();
    setTimeout(() => {
      p.style.clipPath = prev;
    }, rand(60, 200));
  };

  let running = false;
  let idleTimer;

  const body = document.body;

  // rapid twitch: toggle class several times at ~30ms intervals
  const twitch = (doInvert, onDone) => {
    if (!doInvert) { onDone(); return; }
    const count = randInt(2, 4);
    let i = 0;
    const tick = () => {
      body.classList.toggle("glitching");
      i++;
      if (i < count) setTimeout(tick, rand(18, 50));
      else {
        body.classList.add("glitching");
        onDone();
      }
    };
    tick();
  };

  const burst = () => {
    if (document.hidden) return schedule(rand(8000, 18000));
    running = true;
    // snap: 2-4 frames at 16-30ms each = ~0.03-0.12s total
    const frames = randInt(2, 4);
    const frameDelay = rand(16, 30);
    let f = 0;
    const doInvert = Math.random() < 0.7;
    const twitchAt = new Set();

    const twitchCount = Math.random() < 0.25 ? 1 : 0;
    for (let t = 0; t < twitchCount; t++) {
      twitchAt.add(randInt(1, frames - 1));
    }

    if (Math.random() < 0.55) erasePng();
    if (Math.random() < 0.25) setTimeout(erasePng, rand(200, 600));
    if (doInvert) body.classList.add("glitching");

    const step = () => {
      ctx.clearRect(0, 0, W, H);
      const n = randInt(2, 4);
      for (let i = 0; i < n; i++) ops[randInt(0, ops.length)]();
      f++;

      const afterStep = () => {
        if (f < frames) {
          setTimeout(() => requestAnimationFrame(step), frameDelay);
        } else {
          setTimeout(() => ctx.clearRect(0, 0, W, H), rand(30, 80));
          if (doInvert) body.classList.remove("glitching");
          running = false;
          schedule(rand(8000, 18000));
        }
      };

      if (twitchAt.has(f)) {
        twitch(doInvert, afterStep);
      } else {
        afterStep();
      }
    };
    requestAnimationFrame(step);
  };

  const schedule = (ms) => {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(burst, ms);
  };

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearTimeout(idleTimer);
      ctx.clearRect(0, 0, W, H);
      body.classList.remove("glitching");
    } else if (!running) {
      schedule(rand(5000, 10000));
    }
  });

  schedule(rand(2000, 5000));
})();
