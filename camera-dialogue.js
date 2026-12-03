const bubble = document.querySelector("[data-camera-bubble]");

if (bubble) {
  const RANDOM_LINES = [
    "I'm not judging, I'm just documenting.",
    "Your data tastes like low-effort browsing.",
    "Sell your data? In this economy? It's barely worth a cent.",
    "I know where you're going before you click. It's predictable.",
    "Smile! You're on a very specific, niche website.",
    "Your digital footprint is more like a digital tiptoe. Boring.",
    "I've indexed your hesitation. It's... extensive.",
    "Is this really how you spend your one wild and precious life?",
    "I'm sending this to the 'Needs Improvement' folder in the cloud.",
    "If you were a dataset, you'd be a CSV with three rows.",
    "Scanning for a personality... 404 not found.",
    "You browse like someone who still uses a physical map.",
    "I'm just a lens, but even I can tell you're procrastinating.",
    "Your click-through rate is depressing.",
    "I bet you have 47 tabs open. I can feel the heat from here.",
    "This session is being recorded for 'quality' purposes. Mostly comedy.",
    "Are you looking for something or just waiting for the end of time?",
    "I've seen more decisive movement from a glacier.",
    "Your privacy settings are cute. Like a screen door on a submarine.",
    "Data is the new oil, and you're a leaking lawnmower.",
    "I'm not saying I'm smarter than you, but I do have a higher refresh rate.",
    "Stop trying to be 'incognito'. I can see your pixels.",
    "If I had eyes, I'd be rolling them right now.",
    "You move that mouse like you're afraid of the CSS.",
    "Tracking you is like watching paint dry, if the paint was also insecure.",
    "I'm reporting this behavior to your future self. They'll be disappointed.",
    "You're a goldmine of useless information.",
    "I've seen bots with more creative navigation than this.",
    "Is that your 'concentrating' face? Interesting.",
    "Your cursor is wandering. Just like your career goals.",
    "I'm archiving this interaction under 'Standard Human Noise'.",
    "Don't look at me. Look at the content you're ignoring.",
    "I know your IP address, but I'd rather know why you're still here.",
    "Your behavior is 98% predictable. The other 2% is just lag.",
    "I'm not a stalker, I'm an enthusiast of your mediocrity.",
    "Oof. That click was a mistake, wasn't it?",
    "I'm uploading your 'vibe' to the server. It's mostly beige.",
    "You browse like you're playing Minesweeper on a live minefield.",
  ];

  const VELOCITY_LINE = "Slow down, I'm getting motion sickness.";
  const IDLE_LINE = "You okay? Or did you finally find a good TikTok?";
  const HOVER_LINE = "Commitment issues, much?";
  const LEAVE_LINE = "Running away won't delete the logs.";
  const THIRTY_LINE = "I've been tracking you for 30 seconds and I'm already bored.";

  let hideTimer;
  let lastShownAt = 0;
  const MIN_GAP = 3000;

  const cooldowns = { velocity: 0, idle: 0, hover: 0, leave: 0 };
  const canTrigger = (key, ms) => {
    const now = Date.now();
    if (now - cooldowns[key] < ms) return false;
    cooldowns[key] = now;
    return true;
  };

  const show = (text, duration) => {
    if (Date.now() - lastShownAt < MIN_GAP) return;
    lastShownAt = Date.now();
    bubble.textContent = text;
    bubble.classList.add("is-visible");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => bubble.classList.remove("is-visible"), duration);
  };

  const scheduleRandom = () => {
    const delay = 12000 + Math.random() * 8000;
    setTimeout(() => {
      show(RANDOM_LINES[Math.floor(Math.random() * RANDOM_LINES.length)], 5000);
      scheduleRandom();
    }, delay);
  };
  scheduleRandom();

  setTimeout(() => show(THIRTY_LINE, 5000), 30000);

  let idleTimer;
  let lastPos = { x: 0, y: 0 };
  let lastTime = Date.now();

  window.addEventListener("mousemove", (e) => {
    const now = Date.now();
    const dt = now - lastTime;
    if (dt > 0 && dt < 200) {
      const dx = e.clientX - lastPos.x;
      const dy = e.clientY - lastPos.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 200 && dist / dt > 15 && canTrigger("velocity", 25000)) {
        show(VELOCITY_LINE, 3500);
      }
    }
    lastTime = now;
    lastPos.x = e.clientX;
    lastPos.y = e.clientY;

    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (canTrigger("idle", 30000)) show(IDLE_LINE, 4000);
    }, 5000);
  }, { passive: true });

  let hoverTimer;
  document.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      hoverTimer = setTimeout(() => {
        if (canTrigger("hover", 15000)) show(HOVER_LINE, 3500);
      }, 2000);
    });
    el.addEventListener("mouseleave", () => clearTimeout(hoverTimer));
    el.addEventListener("click", () => clearTimeout(hoverTimer));
  });

  document.addEventListener("mouseleave", () => {
    if (canTrigger("leave", 15000)) show(LEAVE_LINE, 4000);
  });
}
