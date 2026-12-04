const form = document.querySelector("#contact-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const subject = fields.get("subject").trim() || "Portfolio contact";
  const body = [fields.get("message").trim(), "", fields.get("name").trim(), fields.get("email")].join("\n");
  window.location.href = `mailto:${form.dataset.recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
