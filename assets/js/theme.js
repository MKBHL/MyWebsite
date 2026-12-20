/* Footer light/dark switch (Story 1.2, DECISIONS #24 + #26).
   The site is LIGHT by default. It is dark only when the visitor flips the switch,
   and that choice is remembered (localStorage "theme"). The device setting is ignored on purpose.
   The inline script in <head> applies a saved "dark" before paint; this file wires up the switch. */
(function () {
  var root = document.documentElement;
  var wrapper = document.querySelector("[data-theme-switch]");
  if (!wrapper) return;
  var button = wrapper.querySelector('[role="switch"]');

  // The theme actually showing right now: dark only if chosen, otherwise light
  function currentTheme() {
    return root.dataset.theme === "dark" ? "dark" : "light";
  }

  // Switch position mirrors the theme: on = dark
  function render() {
    button.setAttribute("aria-checked", currentTheme() === "dark" ? "true" : "false");
  }

  function save(theme) {
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      /* storage blocked: the switch still works for this page, it just isn't remembered */
    }
  }

  button.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    if (next === "dark") {
      root.dataset.theme = "dark";
    } else {
      delete root.dataset.theme;          // back to the default (light)
    }
    save(next);
    render();
  });

  render();
  wrapper.hidden = false;   // only now: no JavaScript means no switch, never a dead one
})();
