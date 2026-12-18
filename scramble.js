// Text effects: decode (random glyphs lock in left to right) and typewriter.
// The masthead intro runs once per browser session; the <head> script adds
// html.intro on that first page view so the name is hidden until it plays.
(function () {
    "use strict";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*<>/";

    function decode(el, hold, stagger, done) {
        if (el.dataset.busy) return;
        el.dataset.busy = "1";
        var text = el.dataset.text || (el.dataset.text = el.textContent);
        var start = null;
        el.style.visibility = "visible";
        function frame(t) {
            if (start === null) start = t;
            var elapsed = t - start, finished = true, out = "";
            for (var i = 0; i < text.length; i++) {
                var c = text[i];
                if (!/[A-Za-z0-9]/.test(c) || elapsed >= hold + i * stagger) out += c;
                else {
                    var g = GLYPHS[Math.random() * GLYPHS.length | 0];
                    out += c === c.toLowerCase() ? g.toLowerCase() : g;
                    finished = false;
                }
            }
            el.textContent = out;
            if (!finished) return requestAnimationFrame(frame);
            delete el.dataset.busy;
            if (done) done();
        }
        requestAnimationFrame(frame);
    }

    function type(node, text, speed, done) {
        var i = 0;
        (function step() {
            node.nodeValue = text.slice(0, ++i);
            if (i < text.length) setTimeout(step, speed); else done();
        })();
    }

    var root = document.documentElement;
    var name = document.querySelector(".masthead h1");
    var prompt = document.querySelector(".masthead .prompt");
    var title = document.querySelector(".arttitle");
    function decodeTitle() { if (title) decode(title, 200, 25); }

    if (root.classList.contains("intro") && name && prompt) {
        try { sessionStorage.setItem("intro", "1"); } catch (e) {}
        var textNode = prompt.firstChild, full = textNode.nodeValue;
        textNode.nodeValue = "";
        prompt.style.visibility = "visible";
        setTimeout(function () {
            type(textNode, full, 90, function () {
                setTimeout(function () { decode(name, 360, 60, decodeTitle); }, 250);
            });
        }, 400);
    } else {
        root.classList.remove("intro");
        decodeTitle();
    }

    Array.prototype.forEach.call(document.querySelectorAll(".topnav a"), function (a) {
        a.addEventListener("mouseenter", function () { decode(a, 80, 30); });
    });
    Array.prototype.forEach.call(document.querySelectorAll(".artcard"), function (card) {
        var h = card.querySelector("h3");
        if (h) card.addEventListener("mouseenter", function () { decode(h, 80, 15); });
    });
})();
