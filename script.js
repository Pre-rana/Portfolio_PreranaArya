const data = window.PORTFOLIO_DATA;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
let revealObserver = null;

/* Type the hero name once, then leave a blinking terminal-style caret. */
const typedNameText = document.querySelector("#typed-name-text");
const typedName = "Prerana Arya";
if (typedNameText) {
  if (reducedMotion) {
    typedNameText.textContent = typedName;
  } else {
    let nameIndex = 0;
    const typeName = () => {
      typedNameText.textContent = typedName.slice(0, nameIndex);
      nameIndex += 1;
      if (nameIndex <= typedName.length) {
        window.setTimeout(typeName, nameIndex < 9 ? 95 : 118);
      }
    };
    window.setTimeout(typeName, 250);
  }
}

const refreshFacts = [
  "Bitcoin's Genesis Block hides a 2009 bank-bailout headline—and its 50 BTC reward can never be spent.",
  "Satoshi Nakamoto launched Bitcoin with a 9-page PDF in 2008, then vanished in 2011.",
  "The richest Bitcoin owner is widely believed to be Satoshi Nakamoto, who is estimated to have mined ~1.1 million BTC",
  "The first real-world Bitcoin purchase was two Papa John's pizzas for 10,000 BTC in 2010.",
  "Google's Nano Banana was named at 2:30 a.m. by PM Naina Raisinghani mashing up two nicknames.",
  "Every image generated with Nano Banana carries an invisible SynthID watermark.",
  "Project Astra spans Android phones and prototype AI glasses with cross-device multimodal memory.",
  "Project Astra has a Visual Interpreter prototype built with the blind and low-vision community.",
  "Andrej Karpathy coined 'vibe coding' in Feb 2025—Collins Dictionary made it Word of the Year.",
  "The 2017 Transformer paper listed its 8 authors in random order—all 8 have now left Google.",
  "'Attention Is All You Need' surpassed 150,000 citations by 2026.",
  "AI pioneers John Hopfield and Geoffrey Hinton won the 2024 Nobel Prize in Physics.",
  "AlphaFold shared the 2024 Chemistry Nobel—its database holds 200 million protein structures.",
  "Google's 105-qubit Willow chip ran a benchmark in under 5 minutes vs. 10 septillion years classically.",
  "NIST finalized FIPS 204 (ML-DSA) in 2024, standardizing CRYSTALS-Dilithium for the quantum era.",
];

function showRefreshFact() {
  const factElement = document.querySelector("#refresh-fact");
  if (!factElement) return;

  const previousIndex = Number(sessionStorage.getItem("refreshFactIndex"));
  let nextIndex = Math.floor(Math.random() * refreshFacts.length);

  if (refreshFacts.length > 1 && nextIndex === previousIndex) {
    nextIndex = (nextIndex + 1 + Math.floor(Math.random() * (refreshFacts.length - 1))) % refreshFacts.length;
  }

  sessionStorage.setItem("refreshFactIndex", String(nextIndex));
  factElement.textContent = refreshFacts[nextIndex];
}

showRefreshFact();

function escapeHtml(value) {
  const el = document.createElement("div");
  el.textContent = value;
  return el.innerHTML;
}

function getSchematicSvg(type) {
  if (type === "meetmaster") {
    return `
      <div class="schematic-preview" aria-label="MeetMaster system architecture schematic">
        <svg viewBox="0 0 460 210" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="68" width="96" height="72" rx="8" fill="#1A130E" stroke="rgba(229,169,114,0.35)" />
          <text x="66" y="99" text-anchor="middle" fill="#E8B88A" font-family="JetBrains Mono" font-size="10">AUDIO IN</text>
          <text x="66" y="117" text-anchor="middle" fill="#938273" font-family="JetBrains Mono" font-size="9">Expo / Blob</text>

          <path d="M114 104 H164" stroke="#D99B66" stroke-width="1.4" stroke-dasharray="4 3" />
          <polygon points="164,100 172,104 164,108" fill="#D99B66" />

          <rect x="174" y="54" width="118" height="100" rx="8" fill="#211812" stroke="#D99B66" />
          <text x="233" y="88" text-anchor="middle" fill="#F4EDE4" font-family="JetBrains Mono" font-size="10.5">GEMINI API</text>
          <text x="233" y="108" text-anchor="middle" fill="#C2B3A3" font-family="JetBrains Mono" font-size="9">Diarization</text>
          <text x="233" y="124" text-anchor="middle" fill="#C2B3A3" font-family="JetBrains Mono" font-size="9">Action Items</text>

          <path d="M292 84 H340" stroke="#D99B66" stroke-width="1.4" />
          <polygon points="340,80 348,84 340,88" fill="#D99B66" />
          <path d="M292 124 H340" stroke="#D99B66" stroke-width="1.4" />
          <polygon points="340,120 348,124 340,128" fill="#D99B66" />

          <rect x="350" y="58" width="92" height="44" rx="7" fill="#1A130E" stroke="rgba(229,169,114,0.35)" />
          <text x="396" y="84" text-anchor="middle" fill="#E8B88A" font-family="JetBrains Mono" font-size="10">Q&amp;A CHAT</text>

          <rect x="350" y="110" width="92" height="44" rx="7" fill="#1A130E" stroke="rgba(229,169,114,0.35)" />
          <text x="396" y="136" text-anchor="middle" fill="#E8B88A" font-family="JetBrains Mono" font-size="10">PDF EXPORT</text>
        </svg>
      </div>`;
  }

  return `<div class="schematic-preview" aria-label="Project architecture preview"></div>`;
}

function renderProjects(filter = "All") {
  const grid = document.querySelector("#project-grid");
  const projects = filter === "All"
    ? data.projects
    : data.projects.filter((project) => project.category === filter);

  grid.innerHTML = projects.map((project) => {
    const preview = project.image
      ? `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} preview" loading="lazy">`
      : getSchematicSvg(project.schematic);
    const badge = project.badge ? `<span class="project-badge">${escapeHtml(project.badge)}</span>` : "";
    const live = project.live ? `<a href="${escapeHtml(project.live)}" target="_blank" rel="noopener">Live â†—</a>` : "";
    const code = project.code ? `<a href="${escapeHtml(project.code)}" target="_blank" rel="noopener">Code â†—</a>` : "";

    return `
      <article class="project-card spotlight-card reveal" data-project="${escapeHtml(project.id)}">
        <div class="project-preview">${preview}${badge}</div>
        <div class="project-body">
          <span class="project-category">${escapeHtml(project.category)}</span>
          <h3>${escapeHtml(project.title)}</h3>
          <p class="project-summary">${escapeHtml(project.summary)}</p>
          <div class="tech-tags">${project.stack.map((item) => `<span class="tech-tag">${escapeHtml(item)}</span>`).join("")}</div>
          <div class="project-actions">
            ${live}${code}
            <button class="architecture-button" type="button" data-open-drawer="${escapeHtml(project.id)}">View Architecture â†’</button>
          </div>
        </div>
      </article>`;
  }).join("");

  observeReveal();
  bindCardSpotlights();
}

function renderExperience() {
  const list = document.querySelector("#experience-list");
  list.innerHTML = data.experience.map((item) => {
    const certLink = item.certificate ? `
      <div class="timeline-actions" style="margin-top: 14px;">
        <a href="${escapeHtml(item.certificate)}" target="_blank" rel="noopener" class="text-link" style="font-size: 11px; color: var(--gold);">View Internship Certificate <span>â†—</span></a>
      </div>` : "";

    return `
      <article class="timeline-item reveal">
        <div class="timeline-date">
          ${escapeHtml(item.date)}
          ${item.status ? `<br><span>${escapeHtml(item.status)}</span>` : ""}
        </div>
        <div>
          <div class="timeline-company">${escapeHtml(item.company)}</div>
          <div class="timeline-role">${escapeHtml(item.role)}</div>
          <p class="timeline-detail">${escapeHtml(item.detail)}</p>
          ${certLink}
        </div>
      </article>`;
  }).join("");
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

renderExperience();
renderProjects();

/* GitHub contribution activity */
const githubGrid = document.querySelector("#github-grid");
const githubTotal = document.querySelector("#github-total");
const githubMonths = document.querySelector("#github-months");
const githubYear = document.querySelector("#github-year");
const githubStack = document.querySelector("#github-stack");

function renderGithubMonths(year) {
  if (!githubMonths) return;
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  if (year !== "last") {
    githubMonths.innerHTML = monthNames.map((month) => `<span>${month}</span>`).join("");
    return;
  }
  const now = new Date();
  let startMonth = now.getMonth() - 11;
  if (startMonth < 0) startMonth += 12;
  githubMonths.innerHTML = monthNames
    .slice(startMonth)
    .concat(monthNames.slice(0, startMonth))
    .map((month) => `<span>${month}</span>`)
    .join("");
}

async function renderGithubActivity(year = "last") {
  if (!githubGrid) return;
  renderGithubMonths(year);
  if (githubTotal) githubTotal.textContent = "Loading GitHub activity...";

  try {
    const response = await fetch(`https://github-contributions-api.jogruber.de/v4/Pre-rana?y=${encodeURIComponent(year)}`, {
      headers: { "Accept": "application/json" }
    });
    if (!response.ok) throw new Error("GitHub activity request failed");
    const payload = await response.json();
    const contributions = Array.isArray(payload.contributions) ? payload.contributions : [];

    githubGrid.innerHTML = contributions.map((item) => {
      const date = new Date(`${item.date}T12:00:00`);
      const label = `${item.count} contribution${item.count === 1 ? "" : "s"} on ${date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`;
      return `<span class="github-cell level-${item.level}" title="${escapeHtml(label)}" aria-label="${escapeHtml(label)}"></span>`;
    }).join("");

    const total = year === "last"
      ? payload.total && payload.total.lastYear
      : payload.total && payload.total[year];
    if (githubTotal) {
      const contributionTotal = Number.isFinite(total)
        ? total
        : contributions.reduce((sum, item) => sum + item.count, 0);
      githubTotal.textContent = `${contributionTotal} contributions in ${year === "last" ? "the last 12 months" : year}`;
    }
  } catch (error) {
    githubGrid.innerHTML = `<img src="https://ghchart.rshah.org/E8B88A/Pre-rana" alt="Pre-rana GitHub contribution chart" style="width:100%; height:88px; object-fit:contain;">`;
    if (githubTotal) githubTotal.textContent = "View GitHub activity";
  }
}

async function renderGithubStack() {
  if (!githubStack) return;
  const EXCLUDE_REPOS = ["Pre-rana.github.io"];
  const languageIcons = {
    "Python": "python",
    "React": "react",
    "JavaScript": "javascript",
    "C++": "cplusplus",
    "C": "c",
    "HTML": "html5",
    "CSS": "css",
    "Dart": "dart",
    "Java": "openjdk",
    "TypeScript": "typescript"
  };

  try {
    let repos = [];
    const authenticatedResponse = await fetch(
      "https://api.github.com/user/repos?affiliation=owner,collaborator&sort=pushed&direction=desc&per_page=15"
    );

    if (authenticatedResponse.ok) {
      repos = await authenticatedResponse.json();
    } else {
      const publicResponse = await fetch(
        "https://api.github.com/users/Pre-rana/repos?sort=pushed&direction=desc&per_page=15"
      );
      if (!publicResponse.ok) throw new Error("Repository request failed");
      repos = await publicResponse.json();
    }

    const recentRepos = repos
      .filter((repo) => !repo.fork && !repo.archived && repo.pushed_at)
      .filter((repo) => !EXCLUDE_REPOS.includes(repo.name))
      .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
      .slice(0, 2);

    const languages = [];
    for (const repo of recentRepos) {
      const languageResponse = await fetch(repo.languages_url);
      if (languageResponse.ok) {
        const languageMap = await languageResponse.json();
        Object.keys(languageMap).forEach((language) => {
          if (!languages.includes(language)) languages.push(language);
        });
      } else if (repo.language && !languages.includes(repo.language)) {
        languages.push(repo.language);
      }
    }

    const visibleLanguages = languages.slice(0, 6);
    if (!visibleLanguages.length) throw new Error("No languages found");

    const repoNames = recentRepos
      .map((repo) => `<span class="github-stack-chip github-repo-chip">${escapeHtml(repo.name)}</span>`)
      .join("");
    githubStack.innerHTML = `
      <span class="github-stack-row">
        <span class="github-stack-label">Currently working on:</span>
        ${repoNames}
      </span>
      <span class="github-stack-row">
        <span class="github-stack-label">Currently building with:</span>
        ${visibleLanguages.map((language) => {
          const icon = languageIcons[language];
          const iconHtml = icon
            ? `<img src="https://cdn.simpleicons.org/${icon}" alt="" loading="lazy">`
            : "";
          return `<span class="github-stack-chip">${iconHtml}<span>${escapeHtml(language)}</span></span>`;
        }).join("")}
      </span>
    `;
  } catch (error) {
    githubStack.innerHTML = '<span class="github-stack-label">Currently building with:</span>';
  }
}

if (githubYear) {
  githubYear.addEventListener("change", () => renderGithubActivity(githubYear.value));
}

renderGithubActivity();
renderGithubStack();

/* Architecture Drawer */
function openDrawer(projectId) {
  closeMenu();
  const project = data.projects.find((item) => item.id === projectId);
  if (!project) return;

  const flowSteps = project.flow.split("â†’").map((step) => step.trim()).filter(Boolean);
  const flowHtml = flowSteps.map((step, idx) => `
    <div class="flow-step"><span class="flow-step-num">0${idx + 1}</span><span>${escapeHtml(step)}</span></div>
    ${idx < flowSteps.length - 1 ? '<div class="flow-arrow">â†“</div>' : ""}
  `).join("");

  const links = [
    project.live ? `<a href="${escapeHtml(project.live)}" target="_blank" rel="noopener">Open Live Demo â†—</a>` : "",
    project.code ? `<a href="${escapeHtml(project.code)}" target="_blank" rel="noopener">View Source Code â†—</a>` : ""
  ].filter(Boolean).join("");

  document.querySelector("#drawer-content").innerHTML = `
    <span class="drawer-kicker">${escapeHtml(project.category)} Â· Architecture Spec</span>
    <h2 id="drawer-title">${escapeHtml(project.title)}</h2>
    <section class="drawer-section">
      <h3>Problem</h3>
      <p>${escapeHtml(project.problem)}</p>
    </section>
    <section class="drawer-section">
      <h3>System Flow</h3>
      <div class="flow-diagram">${flowHtml}</div>
    </section>
    <section class="drawer-section">
      <h3>Key Engineering Decisions</h3>
      <ul>${project.decisions.map((decision) => `<li>${escapeHtml(decision)}</li>`).join("")}</ul>
    </section>
    <section class="drawer-section">
      <h3>Links</h3>
      <div class="drawer-links">${links || '<span class="drawer-muted">Repository / demo link coming soon</span>'}</div>
    </section>
  `;

  document.body.classList.add("drawer-open");
  document.querySelector(".architecture-drawer").setAttribute("aria-hidden", "false");
  document.querySelector(".drawer-close").focus();
}

function closeDrawer() {
  document.body.classList.remove("drawer-open");
  document.querySelector(".architecture-drawer").setAttribute("aria-hidden", "true");
}

function openMenu() {
  document.body.classList.add("menu-open");
  const menu = document.querySelector(".mobile-menu");
  menu.setAttribute("aria-hidden", "false");
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", "true");
  document.querySelector(".menu-close").focus();
}

function closeMenu() {
  document.body.classList.remove("menu-open");
  document.querySelector(".mobile-menu").setAttribute("aria-hidden", "true");
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
}

document.addEventListener("click", (event) => {
  const drawerButton = event.target.closest("[data-open-drawer]");
  if (drawerButton) openDrawer(drawerButton.dataset.openDrawer);
  if (event.target.closest("[data-close-drawer]")) closeDrawer();
  if (event.target.closest("#menu-toggle")) openMenu();
  if (event.target.closest("[data-close-menu]")) closeMenu();
  if (event.target.closest(".mobile-menu nav a")) closeMenu();
});

/* Command Palette */
const paletteItems = [
  { label: "Featured Work", detail: "Section", action: () => { location.hash = "work"; } },
  { label: "Active Lab", detail: "Section", action: () => { location.hash = "lab"; } },
  { label: "Experience", detail: "Section", action: () => { location.hash = "experience"; } },
  { label: "Technical Arsenal", detail: "Section", action: () => { location.hash = "arsenal"; } },
  { label: "Hackathons and Certifications", detail: "Section", action: () => { location.hash = "achievements"; } },
  { label: "Leadership & Impact", detail: "Section", action: () => { location.hash = "leadership"; } },
  { label: "Contact", detail: "Section", action: () => { location.hash = "contact"; } },
  { label: "Copy Email Address", detail: "Action", action: () => copyEmail() },
  { label: "Open GitHub Profile", detail: "External", action: () => window.open(data.socials.github, "_blank", "noopener") },
  { label: "Open LinkedIn Profile", detail: "External", action: () => window.open(data.socials.linkedin, "_blank", "noopener") },
  ...data.projects.map((project) => ({
    label: project.title,
    detail: "Architecture",
    action: () => openDrawer(project.id)
  }))
];

let selectedPaletteIndex = 0;

function renderPalette(query = "") {
  const normalized = query.trim().toLowerCase();
  const matches = paletteItems.filter((item) =>
    item.label.toLowerCase().includes(normalized) || item.detail.toLowerCase().includes(normalized)
  );
  selectedPaletteIndex = 0;
  const results = document.querySelector("#palette-results");
  results.innerHTML = matches.length
    ? matches.map((item, index) => `
        <button class="palette-item${index === 0 ? " selected" : ""}" type="button" data-palette-index="${index}">
          <span>${escapeHtml(item.label)}</span>
          <small>${escapeHtml(item.detail)}</small>
        </button>`).join("")
    : `<div class="palette-item"><span>No matching commands</span></div>`;
  results._matches = matches;
}

function openPalette() {
  closeMenu();
  closeDrawer();
  document.body.classList.add("palette-open");
  document.querySelector(".command-palette").setAttribute("aria-hidden", "false");
  renderPalette();
  const input = document.querySelector(".palette-search input");
  input.value = "";
  requestAnimationFrame(() => input.focus());
}

function closePalette() {
  document.body.classList.remove("palette-open");
  document.querySelector(".command-palette").setAttribute("aria-hidden", "true");
}

document.querySelector(".command-trigger").addEventListener("click", openPalette);
document.querySelector("[data-close-palette]").addEventListener("click", closePalette);
document.querySelector(".palette-search input").addEventListener("input", (event) => renderPalette(event.target.value));
document.querySelector("#palette-results").addEventListener("click", (event) => {
  const button = event.target.closest("[data-palette-index]");
  if (!button) return;
  const matches = document.querySelector("#palette-results")._matches;
  closePalette();
  matches[Number(button.dataset.paletteIndex)].action();
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.body.classList.contains("palette-open") ? closePalette() : openPalette();
  }
  if (event.key === "Escape") {
    closePalette();
    closeDrawer();
    closeMenu();
  }
  if (document.body.classList.contains("palette-open") && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
    event.preventDefault();
    const items = [...document.querySelectorAll(".palette-item[data-palette-index]")];
    if (!items.length) return;
    selectedPaletteIndex = event.key === "ArrowDown"
      ? (selectedPaletteIndex + 1) % items.length
      : (selectedPaletteIndex - 1 + items.length) % items.length;
    items.forEach((item, index) => item.classList.toggle("selected", index === selectedPaletteIndex));
    items[selectedPaletteIndex].scrollIntoView({ block: "nearest" });
  }
  if (document.body.classList.contains("palette-open") && event.key === "Enter") {
    event.preventDefault();
    const selected = document.querySelector(".palette-item.selected");
    if (selected) selected.click();
  }
});

/* Copy Email & Contact Form */
async function copyEmail(button) {
  const email = data.email;
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const textArea = document.createElement("textarea");
    textArea.value = email;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    textArea.remove();
  }
  const target = button || document.querySelector("#copy-email");
  if (target) {
    const original = target.innerHTML;
    target.textContent = "Copied âœ“";
    setTimeout(() => { target.innerHTML = original; }, 1600);
  }
}

document.querySelector("#copy-email").addEventListener("click", (event) => copyEmail(event.currentTarget));

document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const message = formData.get("message").trim();
  const subject = `Portfolio inquiry from ${name}`;
  const body = `${message}\n\nFrom: ${name}\nReply to: ${email}`;
  const status = form.querySelector(".contact-form-status");

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(data.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const mailWindow = window.open(gmailUrl, "_blank", "noopener,noreferrer");

  if (!mailWindow) {
    const mailtoUrl = `mailto:${data.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  }

  status.textContent = "Your email draft is ready. Review it and press Send.";
});

/* Scroll Reveal */
function observeReveal() {
  const elements = document.querySelectorAll(".reveal:not(.visible)");
  if (reducedMotion) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
  }
  elements.forEach((el) => revealObserver.observe(el));
}
observeReveal();

/* Theme Toggle */
const themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });
}

/* Active Nav Highlight on Scroll */
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-links a")];
if (sections.length && navLinks.length && "IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((sec) => navObserver.observe(sec));
}

/* Per-card border & surface spotlight tracking */
function bindCardSpotlights() {
  if (coarsePointer || reducedMotion) return;
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    if (card.dataset.spotlightBound) return;
    card.dataset.spotlightBound = "true";
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--card-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--card-y", `${event.clientY - rect.top}px`);
    });
  });
}
bindCardSpotlights();

/* Upgraded Firefly / Lerp-Tracked Cursor Glow */
if (!coarsePointer && !reducedMotion) {
  const glow = document.querySelector(".cursor-glow");
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let glowX = targetX;
  let glowY = targetY;
  let lastSpark = 0;
  let hasMoved = false;

  window.addEventListener("pointermove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    if (!hasMoved) {
      hasMoved = true;
      glowX = targetX;
      glowY = targetY;
      glow.classList.add("active");
    }

    const now = performance.now();
    if (now - lastSpark > 45) {
      const count = Math.random() > 0.3 ? 2 : 1; 
      for (let i = 0; i < count; i += 1) {
        const spark = document.createElement("span");
        spark.className = "firefly";
        spark.style.left = `${event.clientX + (Math.random() * 34 - 17)}px`;
        spark.style.top = `${event.clientY + (Math.random() * 34 - 17)}px`;
        spark.style.setProperty("--dx", `${Math.random() * 54 - 27}px`);
        spark.style.setProperty("--dy", `${Math.random() * 44 - 30}px`);
        document.body.appendChild(spark);
        spark.addEventListener("animationend", () => spark.remove());
      }
      lastSpark = now;
    }
  });

  function animateGlow() {
    glowX += (targetX - glowX) * 0.1;
    glowY += (targetY - glowY) * 0.1;
    glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
    requestAnimationFrame(animateGlow);
  }
  animateGlow();
}