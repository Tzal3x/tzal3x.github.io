// Decode effect on the masthead name: each letter cycles through random
// glyphs, then locks in left to right.
(function () {
    "use strict";
    var el = document.querySelector(".masthead h1");
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var text = el.textContent;
    var glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*<>/";
    var duration = 900, stagger = 60, start = null;
    el.setAttribute("aria-label", text);
    el.style.width = el.getBoundingClientRect().width + "px";
    el.style.whiteSpace = "nowrap";
    function frame(t) {
        if (start === null) start = t;
        var elapsed = t - start, done = true, out = "";
        for (var i = 0; i < text.length; i++) {
            var c = text[i];
            if (c === " " || elapsed >= duration * 0.4 + i * stagger) out += c;
            else { out += glyphs[Math.random() * glyphs.length | 0]; done = false; }
        }
        el.textContent = out;
        if (done) { el.style.width = ""; el.style.whiteSpace = ""; }
        else requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
})();
