
const menuToggle = document.getElementById("menuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");
const navOverlay = document.getElementById("navOverlay");
const closeMenu = document.getElementById("closeMenu");

function openMenu() {
  mobileDrawer.classList.add("active");
  navOverlay.classList.add("active");
  document.body.classList.add("menu-open");

  mobileDrawer.setAttribute("aria-hidden", "false");
  menuToggle.setAttribute("aria-expanded", "true");
}

function closeMobileMenu() {
  mobileDrawer.classList.remove("active");
  navOverlay.classList.remove("active");
  document.body.classList.remove("menu-open");

  mobileDrawer.setAttribute("aria-hidden", "true");
  menuToggle.setAttribute("aria-expanded", "false");
}

// OPEN MENU
if (menuToggle && mobileDrawer && navOverlay && closeMenu) {
  menuToggle.addEventListener("click", openMenu);

  // CLOSE BUTTON
  closeMenu.addEventListener("click", closeMobileMenu);

  // CLOSE WHEN CLICKING OVERLAY
  navOverlay.addEventListener("click", closeMobileMenu);

  // CLOSE AFTER CLICKING A NAVIGATION LINK
  mobileDrawer.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMobileMenu);
  });

  // CLOSE WITH ESCAPE
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });

  // CLOSE WHEN RESIZING TO DESKTOP
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
      closeMobileMenu();
    }
  });
}

// FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// SMOOTH SCROLL FOR INTERNAL LINKS
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const targetId = link.getAttribute("href");

    // Keep the homepage # link working normally
    if (targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

// IMAGE LOADING CHECK
document.querySelectorAll("img").forEach(image => {
  image.addEventListener("error", () => {
    console.warn("Image could not load:", image.src);
  });
});

// REVEAL ELEMENTS ON SCROLL
const revealElements = document.querySelectorAll(
  ".intro-heading, .intro-copy, .sweet-card, .order-step, .contact-left, .contact-right"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observerInstance.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}
