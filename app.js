const profile = window.portfolio;
const visibleProjects = profile.projects.filter((project) => !project.hidden);

for (const field of ["name", "role", "intro", "bio", "headline", "headlineAccent"]) {
  if (typeof profile[field] !== "string") continue;
  document.querySelectorAll(`[data-${field}]`).forEach((element) => {
    element.textContent = profile[field];
  });
}

document.title = `${profile.name} | ${profile.role}`;
document.querySelector("#portfolio-status").textContent = profile.preview ? "Portfolio preview" : "Portfolio";
document.querySelector("#brand-initials").textContent = profile.name
  .trim().split(/\s+/).slice(0, 2).map((word) => Array.from(word)[0]).join("").toUpperCase();

const portrait = document.querySelector("#hero-portrait-image");
const portraitControls = document.querySelector(".portrait-controls");
const portraits = {
  front: { src: "assets/mayank-motion-portrait.jpg", alt: "Black-and-white front-facing portrait of Mayank Ningania" },
  profile: { src: "assets/mayank-profile-portrait.jpg", alt: "Black-and-white side-profile portrait of Mayank Ningania" },
};
portraitControls.hidden = false;
portraitControls.addEventListener("click", (event) => {
  const button = event.target.closest("[data-portrait]");
  if (!button || button.getAttribute("aria-pressed") === "true") return;
  const selection = portraits[button.dataset.portrait];
  portrait.src = selection.src;
  portrait.alt = selection.alt;
  for (const choice of portraitControls.querySelectorAll("[data-portrait]")) {
    choice.setAttribute("aria-pressed", String(choice === button));
  }
});

if (window.location.pathname.startsWith("/preview/")) {
  const banner = document.createElement("div");
  banner.className = "draft-banner";
  const link = document.createElement("a");
  link.href = "/admin/";
  link.textContent = "Back to Portfolio Studio ↗";
  banner.append("Draft preview", link);
  document.body.prepend(banner);
}

function setTags(list, tags) {
  const items = tags.map((tag) => {
    const item = document.createElement("li");
    item.textContent = tag;
    return item;
  });
  list.replaceChildren(...items);
}

const skillIcons = new Map([
  ["hack the box", ["simple-icons/hackthebox", "a4c96d"]],
  ["tryhackme", ["simple-icons/tryhackme", "df827a"]],
  ["portswigger web security academy", ["simple-icons/portswigger", "df916c"]],
  ["portswigger", ["simple-icons/portswigger", "df916c"]],
  ["overthewire", ["lucide/terminal", "9eb9ac"]],
  ["picoctf", ["lucide/flag", "d9ae74"]],
  ["nmap", ["lucide/radar", "9db9d2"]],
  ["burp suite", ["simple-icons/burpsuite", "e6916e"]],
  ["metasploit", ["simple-icons/metasploit", "94b5dc"]],
  ["wireshark", ["simple-icons/wireshark", "7eb2d2"]],
  ["owasp zap", ["simple-icons/zap", "91b6dc"]],
  ["git", ["simple-icons/git", "e17c68"]],
  ["github", ["simple-icons/github", "e9dfd6"]],
  ["curl", ["simple-icons/curl", "a1b8d2"]],
  ["postman", ["simple-icons/postman", "e69573"]],
  ["tcpdump", ["lucide/network", "9db9ad"]],
  ["cyberchef", ["lucide/beaker", "c7a9d5"]],
  ["python", ["devicon/python"]],
  ["javascript", ["devicon/javascript"]],
  ["c", ["devicon/c"]],
  ["bash", ["simple-icons/gnubash", "a2beaa"]],
  ["sql", ["lucide/database", "b0a2cf"]],
  ["kali linux", ["simple-icons/kalilinux", "91add4"]],
  ["blackarch linux", ["https://raw.githubusercontent.com/BlackArch/blackarch-artwork/refs/heads/master/logo/blackarch-linux-logo_440x440-new.png"]],
  ["windows server", ["devicon/windows11"]],
  ["ubuntu", ["devicon/ubuntu"]],
  ["docker", ["devicon/docker"]],
  ["vmware", ["simple-icons/vmware", "ced4dc"]],
  ["virtualbox", ["simple-icons/virtualbox", "8eadcd"]],
  ["linux", ["devicon/linux"]],
  ["metasploitable", ["lucide/server", "b49bc3"]],
  ["owasp broken web applications", ["simple-icons/owasp", "ddc7b7"]],
  ["dvwa", ["lucide/bug", "cf827a"]],
  ["owasp juice shop", ["lucide/shopping-basket", "dda26f"]],
  ["red teaming", ["lucide/crosshair", "de8179"]],
  ["web application security", ["lucide/globe", "91b5c9"]],
  ["owasp top 10", ["simple-icons/owasp", "ddc7b7"]],
  ["authentication & access control", ["lucide/key-round", "d5ae88"]],
  ["vulnerability assessment", ["lucide/scan-search", "d49b97"]],
  ["networking", ["lucide/network", "9cb8ca"]],
]);
const skillGroups = profile.skillGroups ?? [{ id: "practice", title: "Security practice", items: profile.skills ?? [] }];
const skills = document.querySelector("#skills");
for (const { title, items } of skillGroups) {
  if (!items.length) continue;
  const group = document.createElement("section");
  group.className = "skill-group";
  const heading = document.createElement("h3");
  heading.textContent = title;
  const list = document.createElement("ul");
  list.className = "skills-grid";
  for (const name of items) {
    const skill = document.createElement("li");
    const emblem = document.createElement("span");
    emblem.className = "skill-emblem";
    emblem.setAttribute("aria-hidden", "true");
    const [icon, color] = skillIcons.get(name.toLowerCase()) ?? ["lucide/square-terminal", "d49b97"];
    const logo = document.createElement("img");
    logo.alt = "";
    logo.loading = "lazy";
    logo.addEventListener("error", () => { emblem.textContent = name.slice(0, 2).toUpperCase(); }, { once: true });
    logo.src = icon.startsWith("https://") ? icon : `https://api.iconify.design/${icon}.svg${color ? `?color=%23${color}` : ""}`;
    emblem.append(logo);
    const label = document.createElement("span");
    label.textContent = name;
    skill.append(emblem, label);
    list.append(skill);
  }
  group.append(heading, list);
  skills.append(group);
}
document.querySelector("#skillset").hidden = !skills.children.length;

const highlights = profile.marqueeHighlights ?? [];
if (highlights.length) {
  const marquee = document.querySelector(".milestone-marquee");
  const track = marquee.querySelector(".marquee-track");
  const list = marquee.querySelector("#marquee-highlights");
  setTags(list, highlights);
  const loop = list.cloneNode(true);
  loop.removeAttribute("id");
  loop.setAttribute("aria-hidden", "true");
  track.append(loop);
  marquee.hidden = false;
}

const contactProfiles = [
  { label: "LinkedIn", url: profile.linkedin },
  { label: "GitHub", url: profile.github },
  ...profile.links,
].filter(({ url }) => url);
const emailLink = document.querySelector("[data-contact-email]");
const consoleContacts = [...contactProfiles];
if (profile.email) {
  emailLink.href = `mailto:${profile.email}`;
  emailLink.querySelector(".contact-address").textContent = profile.email;
  emailLink.hidden = false;
  consoleContacts.unshift({ label: "Email me", url: emailLink.href });
}

const consoleLinks = document.querySelector(".console-links");
for (const { label, url } of consoleContacts) {
  const link = document.createElement("a");
  link.className = "button button-outline";
  link.href = url;
  link.textContent = label;
  consoleLinks.append(link);
}

const contactIcons = new Map([
  ["linkedin", "mdi/linkedin"],
  ["github", "simple-icons/github"],
  ["medium", "lucide/book-open"],
]);
const contactLinks = document.querySelector(".contact-links");
for (const { label, url } of contactProfiles) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = url;
  const icon = document.createElement("img");
  icon.className = "contact-icon";
  icon.alt = "";
  icon.loading = "lazy";
  icon.src = `https://api.iconify.design/${contactIcons.get(label.trim().toLowerCase()) ?? "lucide/link"}.svg?color=%23ed9a90`;
  link.append(icon, label);
  item.append(link);
  contactLinks.append(item);
}
for (const icon of document.querySelectorAll(".contact-icon")) {
  if (icon.complete && !icon.naturalWidth) icon.hidden = true;
  else icon.addEventListener("error", () => { icon.hidden = true; }, { once: true });
}

if (profile.resume) {
  for (const resume of document.querySelectorAll("[data-resume]")) {
    resume.href = profile.resume;
    resume.download = `${profile.name} - Resume.pdf`;
    resume.hidden = false;
  }
}

function renderEntries(key, list, parent) {
  const entries = (profile[key] ?? []).filter((entry) => !entry.hidden);
  const cardLayout = key !== "timeline";
  const items = entries.map((entry) => {
    const item = document.createElement("li");
    const details = cardLayout ? document.createElement("div") : item;
    if (cardLayout) {
      details.className = "record-content";
      if (entry.image) {
        const preview = document.createElement("a");
        preview.className = "record-image";
        preview.href = entry.image;
        preview.setAttribute("aria-label", `Open full-size image for ${entry.title} in a new tab`);
        const illustration = document.createElement("img");
        illustration.src = entry.image;
        illustration.alt = entry.imageAlt || "";
        illustration.loading = "lazy";
        illustration.decoding = "async";
        preview.append(illustration);
        item.append(preview);
      }
      item.append(details);
    }
    const title = document.createElement("h3");
    title.textContent = entry.title;
    if (entry.date || entry.organization) {
      const meta = document.createElement("p");
      meta.className = "entry-meta eyebrow";
      meta.textContent = [entry.date, entry.organization].filter(Boolean).join(" / ");
      details.append(meta);
    }
    details.append(title);
    if (entry.description) {
      const description = document.createElement("p");
      description.textContent = entry.description;
      details.append(description);
    }
    if (entry.url) {
      const link = document.createElement("a");
      link.href = entry.url;
      link.textContent = key === "certifications" ? "Verify credential ↗" : entry.linkLabel || "View details ↗";
      details.append(link);
    }
    return item;
  });
  document.querySelector(list).replaceChildren(...items);
  document.querySelector(parent).hidden = !items.length;
  return items.length;
}

document.querySelector("#journey-nav").hidden = !renderEntries("timeline", "#timeline-list", "#journey");
const credentialCount = renderEntries("certifications", "#certifications-list", "#credentials");
const achievementCount = renderEntries("achievements", "#achievements-list", "#achievements");
if (achievementCount > 1) {
  const list = document.querySelector("#achievements-list");
  const copy = list.cloneNode(true);
  copy.removeAttribute("id");
  copy.removeAttribute("aria-labelledby");
  copy.classList.add("achievement-copy");
  copy.setAttribute("aria-hidden", "true");
  for (const link of copy.querySelectorAll("a")) link.tabIndex = -1;
  copy.addEventListener("mousedown", (event) => {
    // Keep repeated links clickable without moving focus into the hidden copy.
    if (event.target.closest("a")) event.preventDefault();
  });
  const track = list.parentElement;
  track.style.setProperty("--achievement-duration", `${achievementCount * 10}s`);
  track.append(copy);
}

const skillsInGroup = (id) => skillGroups.find((group) => group.id === id)?.items ?? [];
const consoleGroups = {
  "profile-credentials": (profile.certifications ?? []).filter((entry) => !entry.hidden).slice(0, 3).map(({ title }) => title),
  "profile-practice": skillsInGroup("practice").slice(0, 5),
  "profile-tools": ["tools", "languages", "platforms", "environments"].flatMap(skillsInGroup).slice(0, 8),
};
for (const [id, labels] of Object.entries(consoleGroups)) {
  const list = document.getElementById(id);
  setTags(list, labels);
  list.closest(".console-panel").hidden = !labels.length;
}
document.querySelector(".console-stack").hidden = !Object.values(consoleGroups).some((labels) => labels.length);
document.querySelector("#profile-work-count").textContent = visibleProjects.filter((entry) => !entry.sample).length;
document.querySelector("#profile-credential-count").textContent = credentialCount;
document.querySelector("#profile-credentials-link").hidden = !credentialCount;
document.querySelector("#profile-skills-link").hidden = !skills.children.length;

const projectTemplate = document.querySelector("#project-template");

function createWorkCard(project) {
  const card = projectTemplate.content.cloneNode(true);
  const link = card.querySelector(".project-link");
  const artwork = card.querySelector(".project-art");
  const cover = project.cover ?? project.media?.find(({ type }) => type === "image")?.src;
  if (project.url) {
    link.href = project.url;
  } else {
    const content = document.createElement("div");
    content.className = link.className;
    content.append(...link.childNodes);
    content.querySelector(".project-arrow").remove();
    link.replaceWith(content);
  }
  if (cover) {
    const image = document.createElement("img");
    image.src = cover;
    image.alt = project.coverAlt || "";
    image.loading = "lazy";
    image.decoding = "async";
    image.referrerPolicy = "no-referrer";
    image.addEventListener("error", () => image.remove(), { once: true });
    artwork.append(image);
  }
  card.querySelector(".project-title").textContent = project.title;
  card.querySelector(".project-summary").textContent = project.summary || project.description;
  return card;
}

for (const row of document.querySelectorAll(".work-row")) {
  const track = row.querySelector(".work-track");
  const writeups = track.id === "work-walkthroughs";
  const projects = visibleProjects.filter(({ category }) => (category === "Writeup") === writeups);
  track.append(...projects.map(createWorkCard));
  if (!projects.length) {
    const empty = document.createElement("li");
    empty.textContent = writeups ? "No walkthroughs yet." : "No projects yet.";
    track.append(empty);
  }
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
for (const controls of document.querySelectorAll(".scroll-controls")) {
  const [previous, next] = controls.querySelectorAll("button");
  const track = document.getElementById(previous.getAttribute("aria-controls"));
  const hideWhenFitted = controls.hidden;
  function updateScroll() {
    const max = track.scrollWidth - track.clientWidth;
    controls.hidden = hideWhenFitted && max <= 1;
    previous.setAttribute("aria-disabled", String(track.scrollLeft <= 1));
    next.setAttribute("aria-disabled", String(track.scrollLeft >= max - 1));
  }
  controls.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-scroll]");
    if (!button || button.getAttribute("aria-disabled") === "true") return;
    const step = track.children.length > 1
      ? track.children[1].offsetLeft - track.children[0].offsetLeft
      : track.clientWidth;
    track.scrollBy({ left: step * Number(button.dataset.scroll), behavior: reducedMotion.matches ? "instant" : "smooth" });
  });
  track.addEventListener("scroll", updateScroll, { passive: true });
  new ResizeObserver(updateScroll).observe(track);
  updateScroll();
}

const workSwitch = document.querySelector(".work-switch");
const workChoices = workSwitch.querySelectorAll("button");
workSwitch.addEventListener("click", (event) => {
  const selected = event.target.closest("button");
  if (!selected || selected.getAttribute("aria-pressed") === "true") return;
  for (const choice of workChoices) {
    const active = choice === selected;
    choice.setAttribute("aria-pressed", String(active));
    document.getElementById(choice.getAttribute("aria-controls")).hidden = !active;
  }
});

for (const link of document.querySelectorAll("a[href]:not([download])")) {
  const href = link.getAttribute("href");
  if (!href || href.startsWith("#") || /^(mailto|tel):/i.test(href)) continue;
  link.target = "_blank";
  link.relList.add("noopener");
}

if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const sectionItems = document.querySelectorAll([
    ".work-heading", ".work-row", ".console-header", ".console-identity", ".console-list-panel",
    "#journey-title", ".timeline > li", "#credentials-title", "#certifications-list > li",
    "#achievements-title", ".achievement-window", "#skills-title", ".skill-group",
    ".about-text", ".about-portrait", ".contact-inner > *",
  ].join(", "));
  const reveal = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.replace("enter-pending", "enter-visible");
      reveal.unobserve(target);
    }
  }, { rootMargin: "0px 0px -40px 0px" });
  for (const item of sectionItems) {
    if (item.closest("[hidden]") || item.getBoundingClientRect().top < window.innerHeight) continue;
    item.classList.add("enter-pending");
    reveal.observe(item);
  }
}
