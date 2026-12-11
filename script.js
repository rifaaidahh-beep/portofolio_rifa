const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const backToTop = document.querySelector(".back-to-top");

document.querySelectorAll(".project-detail-trigger").forEach((trigger) => {
  const dialog = document.querySelector(`#${trigger.getAttribute("aria-controls")}`);
  const closeButton = dialog.querySelector(".project-detail-close");

  trigger.addEventListener("click", () => {
    dialog.showModal();
  });

  closeButton.addEventListener("click", () => {
    dialog.close();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const link = event.target.closest('a[href^="#"]');
  if (!(link instanceof HTMLAnchorElement)) return;

  const target = document.querySelector(link.hash);
  if (!target) return;

  event.preventDefault();
  menuToggle.setAttribute("aria-expanded", "false");
  navLinks.classList.remove("is-open");
  history.pushState(null, "", link.hash);
  target.scrollIntoView({
    behavior: "instant",
    block: "start",
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const updateBackToTopVisibility = () => {
  backToTop.hidden = window.scrollY < 400;
};

window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
updateBackToTopVisibility();

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
});

const heroPortrait = document.querySelector(".hero-portrait");

if (heroPortrait instanceof HTMLElement) {
  let dragStart = 0;
  let dragDistance = 0;
  let dragging = false;

  const resetPortrait = () => {
    heroPortrait.style.setProperty("--portrait-x", "0px");
    heroPortrait.style.setProperty("--portrait-rx", "0deg");
    heroPortrait.style.setProperty("--portrait-ry", "0deg");
  };

  const wobblePortrait = () => {
    heroPortrait.classList.remove("is-wiggling");
    void heroPortrait.offsetWidth;
    heroPortrait.classList.add("is-wiggling");
  };

  heroPortrait.addEventListener("pointermove", (event) => {
    if (dragging) {
      dragDistance = Math.max(-8, Math.min(8, event.clientX - dragStart));
      heroPortrait.style.setProperty("--portrait-x", `${dragDistance}px`);
      return;
    }

    const rect = heroPortrait.getBoundingClientRect();
    const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
    const offsetY = (event.clientY - rect.top) / rect.height - 0.5;

    heroPortrait.style.setProperty("--portrait-rx", `${-offsetY * 2.5}deg`);
    heroPortrait.style.setProperty("--portrait-ry", `${offsetX * 3.5}deg`);
  });

  heroPortrait.addEventListener("pointerleave", () => {
    if (!dragging) resetPortrait();
  });

  heroPortrait.addEventListener("pointerdown", (event) => {
    dragging = true;
    dragStart = event.clientX - dragDistance;
    heroPortrait.setPointerCapture(event.pointerId);
  });

  heroPortrait.addEventListener("pointerup", (event) => {
    dragging = false;
    if (heroPortrait.hasPointerCapture(event.pointerId)) {
      heroPortrait.releasePointerCapture(event.pointerId);
    }
  });

  heroPortrait.addEventListener("click", wobblePortrait);
  heroPortrait.addEventListener("animationend", () => {
    heroPortrait.classList.remove("is-wiggling");
  });
}
