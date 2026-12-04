const header = document.querySelector(".site-header-hero");
const title = document.querySelector("#intro-title");

function updateTitle() {
  const headerBottom = header.getBoundingClientRect().bottom;
  header.toggleAttribute("data-title-in-nav", title.getBoundingClientRect().bottom <= headerBottom);
}

let frame = 0;
function scheduleUpdate() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    updateTitle();
  });
}

updateTitle();
window.addEventListener("scroll", scheduleUpdate, { passive: true });
new ResizeObserver(scheduleUpdate).observe(header);
document.fonts.ready.then(scheduleUpdate);
