export const site = {
  name: "Joel Manuel",
  origin: "https://joelmanuel.me",
  baseUrl: "https://joelmanuel.me",
  ogImage: "https://joelmanuel.me/assets/og-image.jpg",
  ogImageAlt: "Joel Manuel — AI, software systems, and smart home technology, Raleigh, NC",
  twitterHandle: "@WindowsRefundDay",
  googleVerification: "-g2jeWbgAHF8_in9WAlmQaQ17kviI2ONz7dUZpWlw5M",
  location: "Raleigh, North Carolina, USA",
  city: "Raleigh",
  region: "NC",
  country: "US",
  school: "Enloe High School",
  education: "Enloe High School, Class of 2028",
  focus: "AI, software systems, and smart home technology.",
  email: "joeljmanuel@gmail.com",
  phone: { label: "+1 (919) 264-9147", href: "tel:+19192649147" },
  linkedin: "https://www.linkedin.com/in/joel-manuel-372265268",
  github: "https://github.com/windowsrefundday",
  social: "https://x.com/WindowsRefundDay",
  website: { label: "joelmanuel.me", href: "https://joelmanuel.me/" },
  resume: "assets/joel-resume.pdf",
};

export const projectSlugs = {
  "warranty-label-printer": "peel",
  opencat: "opencat",
  horizon: "horizon",
  matterhub: "matterhub",
};

export function projectHref(projectOrId, prefix = "") {
  const id = typeof projectOrId === "string" ? projectOrId : projectOrId.id;
  const slug = projectSlugs[id];
  return slug ? `${prefix}${slug}/` : `${prefix}projects.html#${id}`;
}

export const pages = [
  { id: "about", title: "About", path: "index.html" },
  { id: "projects", title: "Projects", path: "projects.html" },
  { id: "resume", title: "Résumé", path: "resume.html" },
  { id: "contact", title: "Contact", path: "contact.html" },
];

export const opportunities = [
  "Software engineering internships",
  "AI and machine learning research",
  "Systems and infrastructure engineering",
  "Smart home and IoT",
  "Open source collaboration",
];
