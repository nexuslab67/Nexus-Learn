import { handleRouting, navigateTo } from "./src/router/router.js";
import { initializeGlobalSocket } from "./src/services/socketService.js";

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll("aside nav a, nav.md\\:hidden a");
  const appContainer = document.querySelector("#app");
  const footer = document.querySelector("footer");
  const aside = document.querySelector("aside#main-navigation");
  const bottomNav = document.querySelector("nav#main-navigation");

  // 💡 FIX 1: Create a tiny, ultra-fast synchronous visibility toggle function
  const enforceNavigationVisibility = () => {
    const currentPath = window.location.pathname;
    const shouldHideNavigation = currentPath.startsWith("/battle") || currentPath.startsWith("/cbt") || currentPath.startsWith("/login") || currentPath.startsWith("/signup");

    if (shouldHideNavigation) {
      if (footer) footer.classList.add("hidden");
      if (aside) {
        aside.classList.add("hidden");
        aside.classList.remove("md:flex");
      }
      if (bottomNav) bottomNav.classList.add("hidden");
      if (appContainer) appContainer.classList.remove("md:ml-20");
    } else {
      if (footer) footer.classList.remove("hidden");
      if (aside) aside.classList.add("hidden", "md:flex");
      if (bottomNav) bottomNav.classList.remove("hidden");
      if (appContainer) appContainer.classList.add("md:ml-20");
    }
  };

  // 💡 FIX 2: RUN IT IMMEDIATELY on DOM load! Do not wait for any promises.
  enforceNavigationVisibility();

  // The rest of your link active tracking logic
  const updateActiveLinks = () => {
    enforceNavigationVisibility(); // Keep layout synced

    const currentPath = window.location.pathname;
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const isActive = href === currentPath || (href === "/assessment" && (currentPath === "/battle" || currentPath === "/cbt"));
      const isMobileLink = link.closest("nav.md\\:hidden");
      const icon = link.querySelector(".material-symbols-outlined");

      const activeClasses = ["bg-secondary-container", "text-on-secondary", "font-semibold", "shadow-sm", "shadow-secondary/20"];
      const defaultClasses = isMobileLink ? ["text-text-muted"] : ["text-on-primary-container", "hover:bg-white/5"];

      if (isActive) {
        link.classList.add(...activeClasses);
        link.classList.remove(...defaultClasses);
        if (icon) icon.style.fontVariationSettings = "'FILL' 1";
      } else {
        link.classList.remove(...activeClasses);
        link.classList.add(...defaultClasses);
        if (icon) icon.style.fontVariationSettings = "'FILL' 0";
      }
    });
  };

  // Run async router initialization, then match active highlights
  handleRouting().then(updateActiveLinks);

  window.addEventListener("popstate", () => {
    handleRouting();
    updateActiveLinks();
  });

  initializeGlobalSocket()

  // (Intersection observers and click interceptors stay exactly the same...)

  // Course Card Intersection Observers
  const courseCards = document.querySelectorAll(".group");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.remove("opacity-0", "translate-y-4");
          }, index * 100);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  courseCards.forEach((card) => {
    card.classList.add("opacity-0", "translate-y-4", "transition-all", "duration-700");
    observer.observe(card);
  });

  // Navigation Interception
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href && href !== "#") {
        e.preventDefault();
        navigateTo(href);
        updateActiveLinks(); // ◄ Triggers fresh footer visibility evaluations immediately
      }
    });
  });
});

