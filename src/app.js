import { handleRouting, navigateTo } from "./router/router";

document.addEventListener("DOMContentLoaded", () => {
  document.body.addEventListener("click", (event) => {
    const link = event.target.closest("[data-link]");

    if (link) {
        event.preventDefault();
        const url = link.getAttribute("href");
        navigateTo(url);
    }
  });

  window.addEventListener("popstate", handleRouting);

  handleRouting();
});
