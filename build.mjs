import { readFile, writeFile } from "node:fs/promises";
import { pages, site } from "./src/content/site.mjs";
import { layout } from "./src/layout.mjs";
import { about } from "./src/views/about.mjs";
import { contactPage } from "./src/views/contact.mjs";
import { projectPage } from "./src/views/projects.mjs";
import { resumePage } from "./src/views/resume.mjs";

const [projects, resume] = await Promise.all(
  ["projects", "resume"].map(async (name) => JSON.parse(
    await readFile(new URL(`./src/content/${name}.json`, import.meta.url), "utf8"),
  )),
);

const personId = `${site.origin}/#joel-manuel`;
const websiteId = `${site.origin}/#website`;
const portfolioUrl = `${site.baseUrl}/`;

const personNode = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  url: portfolioUrl,
  image: site.ogImage,
  description: `Student developer at ${site.school} in ${site.city}, ${site.region}. ${site.focus}`,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: site.country,
  },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: site.school,
  },
  sameAs: [site.github, site.linkedin, site.social, `${site.origin}/`],
  knowsAbout: [
    "Artificial Intelligence",
    "Software Systems",
    "Smart Home Technology",
    "Home Assistant",
    "Linux",
    "Python",
    "Swift",
    "Rust",
    "WebAssembly",
  ],
};

const websiteNode = {
  "@type": "WebSite",
  "@id": websiteId,
  name: site.name,
  url: `${site.origin}/`,
  publisher: { "@id": personId },
};

const projectItems = projects.map((project, index) => {
  const repoLink = project.links.find((l) => l.href.startsWith("https://github.com/"))?.href;
  const item = {
    "@type": repoLink ? "SoftwareSourceCode" : "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${site.baseUrl}/projects.html#${project.id}`,
    author: { "@id": personId },
    keywords: project.technologies.join(", "),
  };
  if (repoLink) item.codeRepository = repoLink;
  return { "@type": "ListItem", position: index + 1, item };
});

const breadcrumb = (name, url) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: site.name, item: `${site.origin}/` },
    { "@type": "ListItem", position: 2, name: "Portfolio", item: portfolioUrl },
    { "@type": "ListItem", position: 3, name, item: url },
  ],
});

const content = {
  about: [
    {
      title: "Joel Manuel — Software & AI Projects, Raleigh NC",
      description: "Portfolio of Joel Manuel, a student developer at Enloe High School in Raleigh, NC building AI tooling, software systems, and smart home technology.",
      canonical: portfolioUrl,
      ogType: "profile",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          personNode,
          websiteNode,
          {
            "@type": "ProfilePage",
            "@id": `${portfolioUrl}#profile`,
            url: portfolioUrl,
            name: "Joel Manuel — Software & AI Projects, Raleigh NC",
            isPartOf: { "@id": websiteId },
            mainEntity: { "@id": personId },
          },
          {
            "@type": "ItemList",
            "@id": `${portfolioUrl}#projects`,
            name: "Selected projects by Joel Manuel",
            itemListElement: projectItems,
          },
        ],
      },
    },
    about(projects),
  ],
  projects: [
    {
      title: "Projects — Joel Manuel | Peel, OpenCat, MatterHub & Horizon",
      description: "Engineering projects by Joel Manuel: Peel warranty label automation, OpenCat macOS keyboard navigation, MatterHub Linux smart-home kiosk, and Horizon.",
      canonical: `${site.baseUrl}/projects.html`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          personNode,
          websiteNode,
          {
            "@type": "CollectionPage",
            "@id": `${site.baseUrl}/projects.html#page`,
            url: `${site.baseUrl}/projects.html`,
            name: "Projects — Joel Manuel",
            isPartOf: { "@id": websiteId },
            about: { "@id": personId },
            mainEntity: { "@id": `${site.baseUrl}/projects.html#list` },
          },
          {
            "@type": "ItemList",
            "@id": `${site.baseUrl}/projects.html#list`,
            name: "Projects by Joel Manuel",
            itemListElement: projectItems,
          },
          breadcrumb("Projects", `${site.baseUrl}/projects.html`),
        ],
      },
    },
    projectPage(projects),
  ],
  resume: [
    {
      title: "Résumé — Joel Manuel | Software & AI, Raleigh NC",
      description: "Résumé of Joel Manuel (Raleigh, NC, Enloe High School Class of 2028): Durham VA IT internship, FBLA 2nd place nationally, AITC founder, and Python PCEP.",
      canonical: `${site.baseUrl}/resume.html`,
      ogType: "profile",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          personNode,
          websiteNode,
          {
            "@type": "ProfilePage",
            "@id": `${site.baseUrl}/resume.html#page`,
            url: `${site.baseUrl}/resume.html`,
            name: "Résumé — Joel Manuel",
            isPartOf: { "@id": websiteId },
            mainEntity: { "@id": personId },
            hasPart: {
              "@type": "DigitalDocument",
              name: "Joel Manuel Résumé (PDF)",
              encodingFormat: "application/pdf",
              url: `${site.baseUrl}/${site.resume}`,
            },
          },
          breadcrumb("Résumé", `${site.baseUrl}/resume.html`),
        ],
      },
    },
    resumePage(resume),
  ],
  contact: [
    {
      title: "Contact — Joel Manuel | Internships & Research",
      description: "Contact Joel Manuel in Raleigh, NC for software engineering internships, AI and ML research, systems work, smart home projects, or open source.",
      canonical: `${site.baseUrl}/contact.html`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          personNode,
          websiteNode,
          {
            "@type": "ContactPage",
            "@id": `${site.baseUrl}/contact.html#page`,
            url: `${site.baseUrl}/contact.html`,
            name: "Contact — Joel Manuel",
            isPartOf: { "@id": websiteId },
            mainEntity: { "@id": personId },
          },
          breadcrumb("Contact", `${site.baseUrl}/contact.html`),
        ],
      },
    },
    contactPage(),
    "src/contact.mjs",
  ],
};

await Promise.all(pages.map((page) => writeFile(
  new URL(page.path, import.meta.url),
  layout(page, ...content[page.id]).replace(/[ \t]+$/gm, ""),
)));
