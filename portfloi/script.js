const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {
  const savedTheme = localStorage.getItem("portfolio-theme");

  const updateTheme = (isDark) => {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    themeToggle.textContent = isDark ? "Mode clair" : "Mode sombre";
    themeToggle.setAttribute("aria-label", isDark ? "Activer le thème clair" : "Activer le thème sombre");
    themeToggle.setAttribute("aria-pressed", String(isDark));
  };

  updateTheme(savedTheme === "dark");

  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.dataset.theme !== "dark";
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    updateTheme(isDark);
  });
}

const siteHeader = document.querySelector(".site-header");
let previousScrollY = window.scrollY;

if (siteHeader && previousScrollY < 50) {
  siteHeader.classList.add("is-expanded");
}

window.addEventListener(
  "scroll",
  () => {
    if (!siteHeader) return;

    const currentScrollY = window.scrollY;
    const scrollingUp = currentScrollY < previousScrollY;

    if (currentScrollY < 50 || (scrollingUp && previousScrollY - currentScrollY > 3)) {
      siteHeader.classList.add("is-expanded");
    } else if (!scrollingUp && currentScrollY - previousScrollY > 3) {
      siteHeader.classList.remove("is-expanded");
    }

    previousScrollY = currentScrollY;
  },
  { passive: true }
);

const visitorContactForm = document.querySelector("#visitor-contact-form");

if (visitorContactForm) {
  visitorContactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(visitorContactForm);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const topic = String(formData.get("topic") || "Question");
    const message = String(formData.get("message") || "");
    const subject = `Portfolio - ${topic}`;
    const body = `Nom : ${name}\nE-mail : ${email}\n\nMessage :\n${message}`;
    const query = new URLSearchParams({ subject, body });

    window.location.href = `mailto:haythembargougui123@gmail.com?${query.toString()}`;
  });
}

document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.closest(".timeline-item");
    if (!item) return;

    const isOpen = item.classList.toggle("is-open");
    trigger.setAttribute("aria-expanded", String(isOpen));
  });
});
