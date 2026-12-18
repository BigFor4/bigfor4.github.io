/* Hiệu ứng theo từng phần của thiệp. Tách riêng khỏi app.js để dễ bật/tắt.
 * Mọi hiệu ứng đều tắt khi máy bật chế độ "giảm chuyển động". */
(function () {
  "use strict";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var isGai = document.documentElement.getAttribute("data-vitri") === "nhagai";
  var palette = isGai
    ? ["#e2313e", "#b3141f", "#f7a3ac", "#ffffff", "#f3d9a4"]
    : ["#9bb46a", "#6b8a3a", "#ffffff", "#f4f1e4", "#d8c58a"];

  // Motion is staged per section. Only start once the envelope has opened.
  var root = document.documentElement;
  var opened = !root.classList.contains("quylam-locked");
  function tag(sel, fx) {
    $$(sel).forEach(function (el) { el.setAttribute("data-fx", fx); });
  }
  tag(".gt_des, .gt_des2, .portrait-note", "title");
  tag(".portrait--bride", "portrait-left");
  tag(".portrait--groom", "portrait-right");
  tag(".portrait-amp", "amp");
  tag(".tc_hero", "hero");
  tag(".tc_hero_names", "hero-names");
  tag(".tc_card", "card");
  tag(".tc_cal", "calendar");
  tag(".tc_countdown", "countdown");
  tag(".tc_map", "map");
  tag(".tc_family", "family");
  tag(".moi_desc3", "quote");
  tag(".moi_img", "fan");
  tag(".album_container > img", "album");
  tag(".rsvp", "rsvp");
  tag(".album_header", "title");
  tag(".thank_container", "finale");
  tag(".thank_desc", "finale-caption");
  tag(".silk--band", "silk");

  $$(".tc_card").forEach(function (box) {
    Array.from(box.children).forEach(function (c, i) {
      c.style.setProperty("--i", Math.min(i, 8));
    });
  });
  $$(".tc_cal_grid > span").forEach(function (c, i) {
    c.style.setProperty("--i", Math.floor(i / 7) * 2 + i % 7);
  });
  $$(".tc_cd > div").forEach(function (c, i) { c.style.setProperty("--i", i); });
  $$(".album_container > img").forEach(function (c, i) { c.style.setProperty("--i", i % 3); });

  // The original celestial motifs, with deliberate edge positions instead of
  // random scatter. Keep each motion independent of the section entrance.
  var SHAPES = {
    moon: '<path fill="currentColor" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    star4: '<path fill="currentColor" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z"/>',
    star5: '<path fill="currentColor" d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.6 7-6.2-3.8-6.2 3.8 1.6-7L2 9.5l7.1-.6z"/>',
    ring: '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.6"/>',
    dashed: '<circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 3"/>',
    dot: '<circle cx="12" cy="12" r="6" fill="currentColor"/>',
    heart: '<path fill="currentColor" d="M12 21s-8-5.3-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.7-8 11-8 11z"/>',
    flower:
      '<g fill="currentColor"><ellipse cx="12" cy="5.5" rx="3.2" ry="5"/><ellipse cx="12" cy="5.5" rx="3.2" ry="5" transform="rotate(72 12 12)"/>' +
      '<ellipse cx="12" cy="5.5" rx="3.2" ry="5" transform="rotate(144 12 12)"/><ellipse cx="12" cy="5.5" rx="3.2" ry="5" transform="rotate(216 12 12)"/>' +
      '<ellipse cx="12" cy="5.5" rx="3.2" ry="5" transform="rotate(288 12 12)"/></g><circle cx="12" cy="12" r="2.6" fill="#fff" opacity=".85"/>',
    orbit:
      '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width=".5" stroke-dasharray="1 1.6"/>' +
      '<circle cx="12" cy="2" r="1.1" fill="currentColor"/><circle cx="21.5" cy="15" r=".7" fill="currentColor"/>',
  };

  var motifMotions = {
    moon: "sway", star4: "twinkle", star5: "twinkle", ring: "pulse",
    dashed: "spin-reverse", orbit: "spin", dot: "pulse", heart: "float",
    flower: "spin", diamond: "twinkle", butterfly: "flutter", doubleRing: "sway"
  };
  var invitationMotifs = [
    ["orbit","left",4,108,"big"], ["moon","right",9,32,"main"],
    ["star4","left",17,19,"gold"], ["heart","right",25,14,"main"],
    ["ring","left",34,25,"gold"], ["butterfly","right",43,21,"main"],
    ["flower","left",52,17,"main"], ["star5","right",59,15,"gold"],
    ["moon","left",69,22,"gold"], ["diamond","right",74,12,"gold"],
    ["dot","left",84,9,"main"], ["dashed","right",89,116,"big"],
    ["doubleRing","left",94,25,"main"], ["star4","right",95,20,"main"]
  ];
  var compactMotifs = [
    ["moon","left",12,24,"main"], ["star4","right",10,19,"gold"],
    ["ring","left",42,19,"gold"], ["heart","right",35,14,"main"],
    ["flower","left",68,17,"main"], ["diamond","right",65,13,"gold"],
    ["butterfly","left",88,17,"gold"], ["dashed","right",88,76,"big"]
  ];
  var photoMotifs = [
    ["star4","left",9,17,"gold"], ["moon","right",10,24,"main"],
    ["ring","left",34,16,"main"], ["diamond","right",39,11,"gold"],
    ["heart","left",67,13,"gold"], ["butterfly","right",70,17,"main"],
    ["flower","left",91,16,"main"], ["star4","right",91,17,"gold"]
  ];
  function addMotifs(el, layout, kind) {
    if (!el || reduce) return;
    var layer = document.createElement("div");
    layer.className = "fx-accents fx-celestial " + (kind || "");
    layer.setAttribute("aria-hidden", "true");
    layout.forEach(function (item, i) {
      var type = item[0], side = item[1], y = item[2], size = item[3], tone = item[4];
      var dot = document.createElement("i");
      dot.className = "motif motif-" + type + " motif-" + motifMotions[type] +
        " motif-" + side + " motif-tone-" + tone;
      dot.setAttribute("data-motif", type);
      dot.style.setProperty("--y", y + "%");
      dot.style.setProperty("--size", size + "px");
      dot.style.setProperty("--mobile-size", Math.round(size * (tone === "big" ? .71 : .68)) + "px");
      dot.style.setProperty("--delay", (-i * .81) + "s");
      dot.style.setProperty("--duration", (tone === "big" ? 15 + i % 4 * 2 : 4 + i % 4 * .7) + "s");
      if (SHAPES[type]) dot.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + SHAPES[type] + '</svg>';
      layer.appendChild(dot);
    });
    el.appendChild(layer);
  }
  $$(".tc_card").forEach(function (el) { addMotifs(el, invitationMotifs, "motifs-card"); });
  addMotifs($(".gt_container"), photoMotifs, "motifs-photo");
  addMotifs($(".tc_hero"), photoMotifs, "motifs-photo");
  addMotifs($(".tc_cal"), compactMotifs, "motifs-compact");
  addMotifs($(".tc_countdown"), compactMotifs, "motifs-compact");
  addMotifs($(".tc_map"), photoMotifs, "motifs-photo");
  addMotifs($(".tc_family"), compactMotifs, "motifs-compact");
  addMotifs($(".moi_desc3"), compactMotifs, "motifs-compact");
  addMotifs($(".album_header"), compactMotifs, "motifs-compact");
  addMotifs($(".rsvp"), invitationMotifs, "motifs-dark");
  addMotifs($(".gift_box"), compactMotifs, "motifs-compact");
  addMotifs($(".thank_container"), photoMotifs, "motifs-dark motifs-finale");

  // Keep the existing rising petals over the final photograph.
  function addFinalePetals(el) {
    if (!el || reduce) return;
    var layer = document.createElement("div");
    layer.className = "fx-accents fx-finale-petals" + (isGai ? " fx-finale-hearts" : "");
    layer.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 10; i++) {
      var dot = document.createElement("i");
      dot.style.setProperty("--x", (i % 2 ? 86 + (i * 13 % 12) : 3 + (i * 7 % 12)) + "%");
      dot.style.setProperty("--size", (10 + i % 4 * 3) + "px");
      dot.style.setProperty("--delay", (-i * .83) + "s");
      dot.style.setProperty("--duration", (2.8 + i % 4 * .6) + "s");
      layer.appendChild(dot);
    }
    el.appendChild(layer);
  }
  addFinalePetals($(".thank_container"));

  var targets = $$("[data-fx]");
  var observer;
  function reveal(el) {
    el.classList.add("fx-in", "fx-active");
  }
  function startMotion() {
    if (observer) return;
    opened = true;
    if (reduce || !("IntersectionObserver" in window)) {
      targets.forEach(reveal);
      return;
    }
    root.classList.add("fx-ready");
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) reveal(entry.target);
        else entry.target.classList.remove("fx-active");
      });
    }, { threshold: 0, rootMargin: "0px 0px -4% 0px" });
    targets.forEach(function (el) { observer.observe(el); });
  }
  if (opened) startMotion();
  else {
    if (!reduce && "IntersectionObserver" in window) root.classList.add("fx-ready");
    document.addEventListener("thiep:open", function () {
    // Begin while the envelope fades, so the page is ready at the end of its transition.
      setTimeout(startMotion, 380);
    }, { once: true });
  }

  // Pause ambient CSS animations when the tab is hidden.
  document.addEventListener("visibilitychange", function () {
    root.classList.toggle("fx-page-hidden", document.hidden);
  });

  // One passive scroll callback for progress; no per-image geometry reads.
  var bar = document.createElement("div");
  bar.className = "fx-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? Math.max(0, Math.min(1, scrollY / h)) : 0) + ")";
      ticking = false;
    });
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll, { passive: true });
  addEventListener("load", onScroll, { once: true });
  onScroll();

  // Pointer hearts: one per meaningful mouse movement, with bounded lifetime.
  // Touch scrolling never generates a trail; taps keep the original burst.
  var activeHearts = 0;
  var lastTrail = { t: -Infinity, x: -Infinity, y: -Infinity };
  var heartPalette = isGai
    ? ["#b3141f", "#e34b60", "#ee8b9a", "#ae2545"]
    : ["#76964d", "#9bb46a", "#c8a95e", "#e7b3ae"];
  if (!reduce) {
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse" || document.hidden) return;
      var t = e.timeStamp;
      if (t - lastTrail.t < 68 || Math.hypot(e.clientX - lastTrail.x, e.clientY - lastTrail.y) < 10) return;
      lastTrail = { t: t, x: e.clientX, y: e.clientY };
      spawnHeart(e.clientX, e.clientY, 0, true);
    }, { passive: true });
    document.addEventListener("pointerdown", function (e) {
      if (!opened || e.target.closest("input, textarea, select, button, a, iframe, label, img, .tc_hero, .gift, .fx-lightbox")) return;
      var n = 2 + Math.floor(Math.random() * 2);
      for (var i = 0; i < n; i++) spawnHeart(e.clientX, e.clientY, i, false);
    }, { passive: true });
  }
  function spawnHeart(x, y, i, trail) {
    if (activeHearts >= 32 || document.hidden) return;
    var h = document.createElement("span");
    h.className = trail ? "fx-heart fx-heart-trail" : "fx-heart";
    h.setAttribute("aria-hidden", "true");
    h.textContent = "\u2665";
    h.style.left = x + "px";
    h.style.top = y + "px";
    h.style.color = heartPalette[(Math.random() * heartPalette.length) | 0];
    h.style.fontSize = (trail ? 15 + Math.random() * 7 : 14 + Math.random() * 12) + "px";
    document.body.appendChild(h);
    activeHearts++;
    var removed = false;
    function cleanup() {
      if (removed) return;
      removed = true;
      activeHearts--;
      h.remove();
    }
    var dx = (Math.random() - 0.5) * (trail ? 48 : 80);
    if (!h.animate) { setTimeout(cleanup, 300); return; }
    var motion = h.animate(
      [
        { transform: "translate(-50%,-50%) scale(.5)", opacity: .9 },
        { transform: "translate(calc(-50% + " + dx / 2 + "px), -125%) scale(1.05)", opacity: .95, offset: .32 },
        { transform: "translate(calc(-50% + " + dx + "px), -390%) scale(.62) rotate(" + dx / 2 + "deg)", opacity: 0 }
      ],
      { duration: trail ? 980 : 1100 + i * 180, easing: EASE, fill: "forwards" }
    );
    motion.onfinish = cleanup;
    motion.oncancel = cleanup;
  }

  // ---------- 5. Gửi lời chúc thành công => mưa tim + pháo hoa giấy ----------
  document.addEventListener("thiep:sent", function () {
    if (reduce) return;
    var btn = $("#rsvpSubmit");
    var r = btn ? btn.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0 };
    var cx = r.left + r.width / 2, cy = r.top;
    for (var i = 0; i < 40; i++) {
      var c = document.createElement("i");
      c.className = "fx-confetti";
      c.style.left = cx + "px";
      c.style.top = cy + "px";
      c.style.background = palette[i % palette.length];
      if (i % 4 === 0) { c.textContent = "♥"; c.className += " is-heart"; c.style.background = "none"; c.style.color = palette[(i / 4) % palette.length | 0]; }
      document.body.appendChild(c);
      var ang = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.2;
      var v = 160 + Math.random() * 220;
      var dx = Math.cos(ang) * v, dy = Math.sin(ang) * v;
      c.animate(
        [
          { transform: "translate(0,0) rotate(0)", opacity: 1 },
          { transform: "translate(" + dx + "px," + dy + "px) rotate(" + Math.random() * 360 + "deg)", opacity: 1, offset: 0.5 },
          { transform: "translate(" + dx * 1.2 + "px," + (dy + 320) + "px) rotate(" + Math.random() * 720 + "deg)", opacity: 0 },
        ],
        { duration: 1600 + Math.random() * 800, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)", fill: "forwards" }
      ).onfinish = (function (el) { return function () { el.remove(); }; })(c);
    }
  });

  // ---------- 7. Xem ảnh phóng to (album, ảnh giới thiệu, ảnh lời mời) ----------
  (function lightbox() {
    var imgs = $$(".album_container > img, .gt_img img, .tc_hero_photo img, .moi_img img");
    if (!imgs.length) return;
    var box = document.createElement("div");
    box.className = "fx-lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Xem ảnh cưới");
    box.setAttribute("aria-hidden", "true");
    box.innerHTML =
      '<button class="fx-lb-close" aria-label="Đóng">&times;</button>' +
      '<button class="fx-lb-nav prev" aria-label="Ảnh trước">&#8249;</button>' +
      '<img alt="" />' +
      '<button class="fx-lb-nav next" aria-label="Ảnh sau">&#8250;</button>' +
      '<div class="fx-lb-count"></div>';
    document.body.appendChild(box);
    var view = $("img", box), count = $(".fx-lb-count", box), idx = 0, opener = null;
    var closeButton = $(".fx-lb-close", box);
    var navButtons = $$("button", box);
    count.setAttribute("aria-live", "polite");

    function show(i, dir) {
      idx = (i + imgs.length) % imgs.length;
      if (view.getAnimations) view.getAnimations().forEach(function (a) { a.cancel(); });
      view.src = imgs[idx].currentSrc || imgs[idx].src;
      view.alt = imgs[idx].alt || "Ảnh cưới " + (idx + 1);
      count.textContent = idx + 1 + " / " + imgs.length;
      if (!reduce && dir && view.animate) {
        view.animate(
          [{ opacity: 0, transform: "translateX(" + dir * 60 + "px) scale(0.96)" }, { opacity: 1, transform: "none" }],
          { duration: 450, easing: EASE }
        );
      }
    }
    function open(i, from) {
      opener = from;
      show(i);
      box.classList.add("show");
      box.setAttribute("aria-hidden", "false");
      document.documentElement.classList.add("fx-noscroll");
      closeButton.focus({ preventScroll: true });
      if (!reduce && from && view.animate) {
        var r = from.getBoundingClientRect();
        view.animate(
          [
            { transform: "translate(" + (r.left + r.width / 2 - innerWidth / 2) + "px," + (r.top + r.height / 2 - innerHeight / 2) + "px) scale(" + r.width / Math.min(innerWidth * 0.92, 900) + ")", opacity: 0.6 },
            { transform: "none", opacity: 1 },
          ],
          { duration: 520, easing: EASE }
        );
      }
    }
    function close() {
      box.classList.remove("show");
      box.setAttribute("aria-hidden", "true");
      document.documentElement.classList.remove("fx-noscroll");
      if (opener) opener.focus({ preventScroll: true });
    }
    imgs.forEach(function (im, i) {
      im.style.cursor = "zoom-in";
      im.tabIndex = 0;
      im.setAttribute("role", "button");
      im.setAttribute("aria-label", "Xem " + (im.alt || "ảnh cưới " + (i + 1)));
      im.addEventListener("click", function () { open(i, im); });
      im.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open(i, im);
        }
      });
    });
    box.addEventListener("click", function (e) {
      if (e.target.closest(".prev")) return show(idx - 1, -1);
      if (e.target.closest(".next")) return show(idx + 1, 1);
      if (e.target === box || e.target.closest(".fx-lb-close")) close();
    });
    document.addEventListener("keydown", function (e) {
      if (!box.classList.contains("show")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1, -1);
      if (e.key === "ArrowRight") show(idx + 1, 1);
      if (e.key === "Tab") {
        e.preventDefault();
        var current = navButtons.indexOf(document.activeElement);
        navButtons[(current + (e.shiftKey ? -1 : 1) + navButtons.length) % navButtons.length].focus();
      }
    });
    // vuốt trái/phải trên điện thoại
    var sx = null;
    box.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (sx == null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      sx = null;
    });
    box.addEventListener("touchcancel", function () { sx = null; });
  })();
})();
