(() => {
  const nav = document.getElementById("navbar");
  const toggle = nav?.querySelector(".menu-toggle");
  if (!toggle) return;
  const close = () => toggle.setAttribute("aria-expanded", "false");
  toggle.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", String(toggle.getAttribute("aria-expanded") !== "true"));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      close();
      toggle.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) || event.target.closest("a")) close();
  });
  nav.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !nav.contains(event.relatedTarget)) close();
  });
  window.addEventListener("pageshow", close);

  // Keep links copied from the previous single-page version working.
  if (document.querySelector(".profile-home")) {
    const section = location.hash.slice(1);
    if (["projects", "publications", "teaching", "news"].includes(section)) {
      location.replace(new URL(section + "/", document.querySelector(".site-name").href));
    }
  }
})();
