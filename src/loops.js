// Silent loops play while they are on screen. With Reduce Motion they wait for the play button.
const still = matchMedia("(prefers-reduced-motion: reduce)");
const paused = new WeakSet();
const watch = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting) {
      if (!still.matches && !paused.has(target)) target.play().catch(() => {});
    } else if (!target.paused) {
      target.dataset.away = "";
      target.pause();
    }
  }
}, { threshold: 0.35 });

for (const video of document.querySelectorAll("video[loop]")) {
  // A visitor's own pause sticks; scrolling away does not count as one.
  video.addEventListener("pause", () => {
    if ("away" in video.dataset) delete video.dataset.away;
    else paused.add(video);
  });
  video.addEventListener("play", () => paused.delete(video));
  watch.observe(video);
}
