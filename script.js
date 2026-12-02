document.documentElement.classList.add("js");

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");

function closeMenu() {
  if (!menuToggle || !navigation) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  navigation.classList.remove("is-open");
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });
  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
}

window.addEventListener("scroll", () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
}, { passive: true });

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

document.querySelectorAll(".reveal").forEach((element) => {
  if (revealObserver) revealObserver.observe(element);
  else element.classList.add("is-visible");
});

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-link")];
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  }, { rootMargin: "-20% 0px -65%", threshold: [0, 0.25, 0.5] });
  sections.forEach((section) => sectionObserver.observe(section));
}

const portraitFallback = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="700" height="700" viewBox="0 0 700 700">
    <defs>
      <radialGradient id="g" cx="50%" cy="35%" r="70%">
        <stop offset="0" stop-color="#8d3f29"/>
        <stop offset=".55" stop-color="#3a2923"/>
        <stop offset="1" stop-color="#17110f"/>
      </radialGradient>
    </defs>
    <rect width="700" height="700" fill="url(#g)"/>
    <circle cx="350" cy="274" r="118" fill="#d69a78"/>
    <path d="M180 700c18-178 82-264 170-264s152 86 170 264z" fill="#202020"/>
    <text x="350" y="650" fill="#ff9569" text-anchor="middle" font-family="Arial,sans-serif" font-size="56" font-weight="700">DE</text>
  </svg>
`);

document.querySelectorAll("img[data-fallback]").forEach((image) => {
  image.addEventListener("error", () => {
    if (image.src === portraitFallback) return;
    image.src = portraitFallback;
  });
});

const projectDialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#project-dialog-title");
const dialogMeta = document.querySelector("#project-dialog-meta");
const dialogSummary = document.querySelector("#project-dialog-summary");
const projectSummaries = {
  "Help Desk Operations": "Resolved hardware, software, account, and connectivity tickets through clear triage, troubleshooting, and user-focused communication.",
  "Device Onboarding": "Prepared and configured workstations and software, helped users migrate safely, and provided practical setup guidance.",
  "Network Troubleshooting": "Diagnosed Wi-Fi, VPN, and wired connectivity issues and restored reliable access with systematic testing.",
  "Account & Access Management": "Managed account setup, password recovery, permissions, and secure access for users and teams.",
  "Endpoint Security": "Supported antivirus protection, software updates, security checks, and safer day-to-day device use.",
  "System Maintenance": "Performed updates, backups, monitoring, and preventive maintenance to reduce downtime and protect information."
};

document.querySelectorAll(".project-card").forEach((card) => {
  const link = card.querySelector(".project-visual");
  link?.addEventListener("click", (event) => {
    if (!projectDialog || typeof projectDialog.showModal !== "function") return;
    event.preventDefault();
    const title = card.querySelector(".project-meta h3")?.textContent?.trim() || "";
    const meta = card.querySelector(".project-meta p")?.textContent?.trim() || "";
    dialogTitle.textContent = title;
    dialogMeta.textContent = `${meta} · ${card.querySelector(".project-year")?.textContent?.trim() || ""}`;
    dialogSummary.textContent = projectSummaries[title] || "A practical IT support scenario with a focus on fast resolution, security, and clear communication.";
    projectDialog.showModal();
  });
});

document.querySelector(".dialog-close")?.addEventListener("click", () => projectDialog?.close());
projectDialog?.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});
document.querySelector("#project-dialog-contact")?.addEventListener("click", () => projectDialog?.close());

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }
  formFeedback.textContent = "Thanks — your message is ready for this demo.";
  contactForm.reset();
});

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());