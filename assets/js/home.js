// Keep the original links usable without JavaScript and when opening a new tab.
const navigation = document.querySelector("nav");
const tabs = Array.from(navigation.querySelectorAll("[data-section]"));
const panels = tabs.map((tab) => document.getElementById(tab.dataset.section));

function selectTab(active) {
  tabs.forEach((tab, index) => {
    const selected = active === tab;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[index].hidden = !selected;
  });
}

function activate(tab) {
  selectTab(tab);
  const url = new URL(location.href);
  url.hash = tab === tabs[0] ? "" : tab.dataset.section;
  history.replaceState(null, "", url);
}

function restoreTab() {
  selectTab(tabs.find((tab) => tab.dataset.section === location.hash.slice(1)) || tabs[0]);
}

navigation.setAttribute("role", "tablist");
tabs.forEach((tab, index) => {
  const panel = panels[index];
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panel.id);
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", tab.id);
  tab.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    activate(tab);
  });
  tab.addEventListener("keydown", (event) => {
    const keys = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: tabs.length - 1, " ": index };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    const next = tabs[(keys[event.key] + tabs.length) % tabs.length];
    activate(next);
    next.focus();
  });
});
restoreTab();
window.addEventListener("hashchange", restoreTab);
