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

  return `
    <div class="schematic-preview" aria-label="CertAudit AI forensic architecture schematic">
      <svg viewBox="0 0 460 210" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="72" width="88" height="66" rx="8" fill="#1A130E" stroke="rgba(229,169,114,0.35)" />
        <text x="60" y="101" text-anchor="middle" fill="#E8B88A" font-family="JetBrains Mono" font-size="10">PDF / QR</text>
        <text x="60" y="118" text-anchor="middle" fill="#938273" font-family="JetBrains Mono" font-size="9">Python</text>

        <path d="M104 105 H148" stroke="#D99B66" stroke-width="1.3" />
        <path d="M148 54 V156" stroke="rgba(229,169,114,0.45)" stroke-width="1.2" />
        <path d="M148 54 H172 M148 105 H172 M148 156 H172" stroke="#D99B66" stroke-width="1.3" />

        <rect x="174" y="34" width="124" height="38" rx="6" fill="#211812" stroke="rgba(229,169,114,0.35)" />
        <text x="236" y="57" text-anchor="middle" fill="#F4EDE4" font-family="JetBrains Mono" font-size="9.5">Metadata / Fonts</text>

        <rect x="174" y="86" width="124" height="38" rx="6" fill="#211812" stroke="#D99B66" />
        <text x="236" y="109" text-anchor="middle" fill="#F4EDE4" font-family="JetBrains Mono" font-size="9.5">Sepolia Hash</text>

        <rect x="174" y="138" width="124" height="38" rx="6" fill="#211812" stroke="rgba(229,169,114,0.35)" />
        <text x="236" y="161" text-anchor="middle" fill="#F4EDE4" font-family="JetBrains Mono" font-size="9.5">Evidence Check</text>

        <path d="M298 54 H322 M298 105 H322 M298 156 H322" stroke="#D99B66" stroke-width="1.3" />
        <path d="M322 54 V156" stroke="rgba(229,169,114,0.45)" stroke-width="1.2" />
        <path d="M322 105 H348" stroke="#D99B66" stroke-width="1.4" />
        <polygon points="348,101 356,105 348,109" fill="#D99B66" />

        <rect x="358" y="68" width="88" height="74" rx="8" fill="#1A130E" stroke="#D99B66" />
        <text x="402" y="101" text-anchor="middle" fill="#E8B88A" font-family="JetBrains Mono" font-size="10">AUDIT</text>
        <text x="402" y="118" text-anchor="middle" fill="#C2B3A3" font-family="JetBrains Mono" font-size="9">VERDICT</text>
      </svg>
    </div>`;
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
    const live = project.live ? `<a href="${escapeHtml(project.live)}" target="_blank" rel="noopener">Live ↗</a>` : "";
    const code = project.code ? `<a href="${escapeHtml(project.code)}" target="_blank" rel="noopener">Code ↗</a>` : "";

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
            <button class="architecture-button" type="button" data-open-drawer="${escapeHtml(project.id)}">View Architecture →</button>
          </div>
        </div>
      </article>`;
  }).join("");

  observeReveal();
  bindCardSpotlights();
}

function renderExperience() {
  const list = document.querySelector("#experience-list");
  list.innerHTML = data.experience.map((item) => `
    <article class="timeline-item reveal">
      <div class="timeline-date">
        ${escapeHtml(item.date)}
        ${item.status ? `<br><span>${escapeHtml(item.status)}</span>` : ""}
      </div>
      <div>
        <div class="timeline-company">${escapeHtml(item.company)}</div>
        <div class="timeline-role">${escapeHtml(item.role)}</div>
        <p class="timeline-detail">${escapeHtml(item.detail)}</p>
      </div>
    </article>
  `).join("");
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

/* Architecture Drawer */
function openDrawer(projectId) {
  const project = data.projects.find((item) => item.id === projectId);
  if (!project) return;

  const flowSteps = project.flow.split("→").map((step) => step.trim()).filter(Boolean);
  const flowHtml = flowSteps.map((step, idx) => `
    <div class="flow-step"><span class="flow-step-num">0${idx + 1}</span><span>${escapeHtml(step)}</span></div>
    ${idx < flowSteps.length - 1 ? '<div class="flow-arrow">↓</div>' : ""}
  `).join("");

  const links = [
    project.live ? `<a href="${escapeHtml(project.live)}" target="_blank" rel="noopener">Open Live Demo ↗</a>` : "",
    project.code ? `<a href="${escapeHtml(project.code)}" target="_blank" rel="noopener">View Source Code ↗</a>` : ""
  ].filter(Boolean).join("");

  document.querySelector("#drawer-content").innerHTML = `
    <span class="drawer-kicker">${escapeHtml(project.category)} · Architecture Spec</span>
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

document.addEventListener("click", (event) => {
  const drawerButton = event.target.closest("[data-open-drawer]");
  if (drawerButton) openDrawer(drawerButton.dataset.openDrawer);
  if (event.target.closest("[data-close-drawer]")) closeDrawer();
});

/* Command Palette */
const paletteItems = [
  { label: "Featured Work", detail: "Section", action: () => { location.hash = "work"; } },
  { label: "Active Lab", detail: "Section", action: () => { location.hash = "lab"; } },
  { label: "Experience", detail: "Section", action: () => { location.hash = "experience"; } },
  { label: "Technical Arsenal", detail: "Section", action: () => { location.hash = "arsenal"; } },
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
    target.textContent = "Copied ✓";
    setTimeout(() => { target.innerHTML = original; }, 1600);
  }
}

document.querySelector("#copy-email").addEventListener("click", (event) => copyEmail(event.currentTarget));

document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Portfolio inquiry from ${formData.get("name")}`);
  const body = encodeURIComponent(`${formData.get("message")}\n\nReply to: ${formData.get("email")}`);
  location.href = `mailto:${data.email}?subject=${subject}&body=${body}`;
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
    if (now - lastSpark > 85) {
      const count = Math.random() > 0.4 ? 2 : 1;
      for (let i = 0; i < count; i += 1) {
        const spark = document.createElement("span");
        spark.className = "firefly";
        spark.style.left = `${event.clientX + (Math.random() * 14 - 7)}px`;
        spark.style.top = `${event.clientY + (Math.random() * 14 - 7)}px`;
        spark.style.setProperty("--dx", `${Math.random() * 34 - 17}px`);
        spark.style.setProperty("--dy", `${Math.random() * 28 - 22}px`);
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
