const API_BASE = "http://localhost:8000";

const FALLBACK_DATA = {
  brand_left: "ALLWINA PRAISY S.",
  brand_right: "DIGITAL & UI/UX PORTFOLIO",
  hero: {
    title: "Portfolio",
    headline: "I CRAFT DIGITAL CAMPAIGNS, INTERFACES & WEB EXPERIENCES",
    summary:
      "MCA student with part-time Digital Marketing Executive experience at Rohini Housing and a BCA background. Skilled in social media management (Instagram, Facebook, YouTube), content calendar planning, Canva, Python basics, front-end development, and UI/UX design.",
    signature: "Allwina Praisy",
    role_subtitle: "MCA STUDENT · DIGITAL MARKETING · UI/UX & FRONT-END",
    location: "TRICHY, TAMIL NADU",
    availability: "AVAILABLE FOR OPPORTUNITIES",
    email: "praisyallwina@gmail.com",
    phone: "9952251498",
    stats: [
      { value: "JUN '25–NOV '26", label: "ROHINI HOUSING (PART-TIME)" },
      { value: "6", label: "CERTIFICATIONS & SIMULATIONS" },
      { value: "MCA & BCA", label: "COMPUTER APPLICATIONS" },
    ],
  },
  selected_work: [
    {
      title: "ROHINI HOUSING CAMPAIGNS",
      category: "SOCIAL MEDIA & CONTENT CALENDAR",
      badge: "ROHINI HOUSING",
      gradient: "linear-gradient(135deg, #2b265c 0%, #6d5dfc 55%, #e9d5ff 100%)",
      summary:
        "Managed Instagram, Facebook, and YouTube content, planned Google Sheets calendars, designed Canva creatives, and prepared reports & MoM.",
    },
    {
      title: "FURRY FRIEND",
      category: "PET CARE PROJECT & UI/UX",
      badge: "FURRY FRIEND",
      gradient: "linear-gradient(135deg, #f3e8ff 0%, #e86f56 60%, #1e1b4b 100%)",
      summary:
        "Pet care project combining user-friendly interface thinking, clear information hierarchy, and practical front-end presentation.",
    },
    {
      title: "UI/UX & CAREER CANVAS",
      category: "INTERNSHIP STUDIO & CERTIFICATIONS",
      badge: "CAREER CANVAS",
      gradient: "linear-gradient(135deg, #1e1b4b 0%, #4c3f91 55%, #f5d0fe 100%)",
      summary:
        "UI/UX work from Internship Studio alongside Python workshop practice and structured certification showcases.",
    },
  ],
  what_i_do: [
    {
      title: "SOCIAL MEDIA & CONTENT",
      description: "Instagram, Facebook, YouTube & Google Sheets Calendars",
    },
    {
      title: "UI/UX & WIREFRAMES",
      description: "User-Focused Layouts, Flows & Internship Studio Work",
    },
    {
      title: "FRONT-END & PYTHON BASICS",
      description: "Responsive Interfaces, Core Python & Workshop Practice",
    },
    {
      title: "CANVA & VISUAL ASSETS",
      description: "Social Posts, Digital Creatives & Branding Concepts",
    },
    {
      title: "REPORTS & MoM DOCS",
      description: "Team Reports, Minutes of Meeting & Galla Box Tools",
    },
  ],
  manifesto: {
    monogram: "A",
    quote: "Design with clarity.\nMarket with purpose.",
    body:
      "Combining computer applications foundations, UI/UX sensibility, and hands-on digital marketing to create organized campaigns, clear documentation, and engaging digital touchpoints.",
    badge_text: "ALLWINA PRAISY · DIGITAL & UI/UX · TRICHY ·",
  },
  process: [
    {
      step: "01",
      title: "DISCOVER",
      description: "Understanding goals, audience needs, and project requirements.",
    },
    {
      step: "02",
      title: "PLAN & DESIGN",
      description: "Structuring content calendars, UI/UX layouts, and Canva visuals.",
    },
    {
      step: "03",
      title: "BUILD & EXECUTE",
      description: "Publishing across channels, coding front-end views, and tracking tasks.",
    },
    {
      step: "04",
      title: "DOCUMENT & REFINE",
      description: "Preparing reports, Minutes of Meeting, and iterative improvements.",
    },
  ],
  highlights: [
    {
      quote:
        "Part-Time Digital Marketing Executive at Rohini Housing (June 2025 – November 2026): managed Instagram, Facebook, and YouTube, maintained Google Sheets content calendars, designed posts in Canva, and compiled team reports and Minutes of Meeting.",
      author: "ROHINI HOUSING",
      role: "Digital Marketing Executive (Part-Time)",
    },
    {
      quote:
        "Certifications & Simulations: Generative AI Tools, Core Python, COA (Computer Organization and Architecture), Deloitte Data Analytics (Forage), Forage Branding & Design, and British Airways Data Science Job Simulation (Forage).",
      author: "CERTIFICATIONS",
      role: "Technical, Analytics & Design Credentials",
    },
    {
      quote:
        "Education & Strengths: Pursuing MCA after BCA (2022–2025, 72.27%), 12th (68%), and 10th (62.8%). Brings communication, problem-solving, analytical skills, leadership, time management, and planning.",
      author: "EDUCATION & SKILLS",
      role: "MCA & BCA · Trichy, Tamil Nadu",
    },
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/allwina-praisy-a6a836319",
    certification_portfolio: "https://allwina-career-canvas.lovable.app",
  },
};

function setupNavigation() {
  const toggleBtn = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  const toggleIconUse = document.querySelector("#nav-toggle-icon use");
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    if (toggleIconUse) {
      toggleIconUse.setAttribute("href", isOpen ? "#icon-close" : "#icon-menu");
    }
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
      if (toggleIconUse) {
        toggleIconUse.setAttribute("href", "#icon-menu");
      }
    });
  });

  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function renderPortfolio(data) {
  document.getElementById("brand-left").textContent = data.brand_left;
  document.getElementById("brand-right").textContent = data.brand_right;

  const { hero } = data;
  document.getElementById("hero-title").textContent = hero.title;
  document.getElementById("hero-headline").textContent = hero.headline;
  document.getElementById("hero-summary").textContent = hero.summary;
  document.getElementById("hero-signature").textContent = hero.signature;
  document.getElementById("hero-role").textContent = hero.role_subtitle;
  document.getElementById("meta-location").textContent = hero.location;
  document.getElementById("meta-availability").textContent = hero.availability;

  const emailEl = document.getElementById("meta-email");
  const emailTextEl = document.getElementById("meta-email-text");
  if (emailTextEl) {
    emailTextEl.textContent = hero.email;
  } else {
    emailEl.textContent = hero.email;
  }
  emailEl.href = `mailto:${hero.email}`;

  document.getElementById("hero-stats").innerHTML = hero.stats
    .map(
      (s) => `
      <div class="stat-item">
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${s.label}</div>
      </div>
    `
    )
    .join("");

  document.getElementById("work-cards").innerHTML = data.selected_work
    .map(
      (item) => `
      <article class="work-card">
        <div class="work-thumb" style="background: ${item.gradient};">${item.badge}</div>
        <div class="work-meta">
          <div class="work-title">${item.title}</div>
          <div class="work-cat">${item.category}</div>
          <p class="work-summary">${item.summary}</p>
        </div>
      </article>
    `
    )
    .join("");

  document.getElementById("service-list").innerHTML = data.what_i_do
    .map(
      (srv) => `
      <li class="service-item">
        <div class="service-title">${srv.title}</div>
        <div class="service-desc">${srv.description}</div>
      </li>
    `
    )
    .join("");

  document.getElementById("manifesto-monogram").textContent = data.manifesto.monogram;
  document.getElementById("manifesto-quote").textContent = data.manifesto.quote;
  document.getElementById("manifesto-body").textContent = data.manifesto.body;
  document.getElementById("stamp-badge").textContent = data.manifesto.badge_text;

  document.getElementById("process-grid").innerHTML = data.process
    .map(
      (p) => `
      <div class="process-step">
        <span class="step-badge">${p.step}</span>
        <div class="step-title">${p.title}</div>
        <p class="step-desc">${p.description}</p>
      </div>
    `
    )
    .join("");

  document.getElementById("highlights-grid").innerHTML = data.highlights
    .map(
      (h) => `
      <div class="highlight-card">
        <div>
          <div class="quote-mark">“</div>
          <p class="highlight-text">${h.quote}</p>
        </div>
        <div>
          <div class="highlight-author">${h.author}</div>
          <div class="highlight-role">${h.role}</div>
        </div>
      </div>
    `
    )
    .join("");

  document.getElementById("cert-portfolio-link").href = data.links.certification_portfolio;
  document.getElementById("linkedin-top-link").href = data.links.linkedin;
  document.getElementById("footer-location").textContent = hero.location;
  document.getElementById("footer-email").textContent = hero.email;
  document.getElementById("footer-email").href = `mailto:${hero.email}`;
  document.getElementById("footer-phone").textContent = hero.phone;
  document.getElementById("footer-linkedin").href = data.links.linkedin;
  document.getElementById("footer-canvas").href = data.links.certification_portfolio;
}

async function loadPortfolio() {
  renderPortfolio(FALLBACK_DATA);
  try {
    const res = await fetch(`${API_BASE}/api/portfolio`);
    if (!res.ok) throw new Error("Failed to fetch portfolio");
    const data = await res.json();
    renderPortfolio(data);
  } catch (err) {
    console.warn("Using fallback portfolio data:", err);
  }
}

document.getElementById("contact-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const statusEl = document.getElementById("form-status");
  const payload = Object.fromEntries(new FormData(e.target).entries());

  statusEl.textContent = "Sending...";
  try {
    const res = await fetch(`${API_BASE}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await res.json();
    if (!res.ok) {
      statusEl.textContent = result.detail?.[0]?.msg || "Please check your inputs.";
      return;
    }
    statusEl.textContent = result.message;
    e.target.reset();
  } catch {
    statusEl.textContent = "Backend not running yet—start FastAPI on port 8000.";
  }
});

setupNavigation();
loadPortfolio();