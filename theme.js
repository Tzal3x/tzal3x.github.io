// Theme selector: lets a visitor override the OS color scheme.
// The inline <head> script has already set <html data-theme> before first
// paint. This file wires the segmented control in the nav and keeps it in
// sync. "system" is stored as the absence of a saved value, so the CSS
// media query follows live OS day/night flips with no JS.
(function () {
    "use strict";
    var STORAGE_KEY = "theme";
    function currentMode() {
        var t = document.documentElement.dataset.theme;
        return t === "light" || t === "dark" ? t : "system";
    }
    function applyMode(mode) {
        document.documentElement.dataset.theme = mode;
        try {
            if (mode === "system") localStorage.removeItem(STORAGE_KEY);
            else localStorage.setItem(STORAGE_KEY, mode);
        } catch (e) { /* private mode: choice just won't persist */ }
    }
    function init() {
        var buttons = Array.prototype.slice.call(document.querySelectorAll(".tt button"));
        function sync() {
            var active = currentMode();
            buttons.forEach(function (btn) {
                btn.setAttribute("aria-pressed", btn.dataset.themeValue === active ? "true" : "false");
            });
        }
        buttons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                applyMode(btn.dataset.themeValue);
                sync();
            });
        });
        sync();
        startClocks();
    }
    // Zurich <-> Athens local time in the masthead. Hidden without JS.
    function startClocks() {
        var box = document.querySelector(".clocks");
        if (!box || !window.Intl) return;
        var els = Array.prototype.slice.call(box.querySelectorAll("time[data-tz]"));
        function tick() {
            var now = new Date();
            els.forEach(function (el) {
                el.textContent = now.toLocaleTimeString("en-GB", {
                    timeZone: el.dataset.tz, hour: "2-digit", minute: "2-digit"
                });
            });
            setTimeout(tick, 60000 - (now.getTime() % 60000));
        }
        tick();
        box.hidden = false;
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
