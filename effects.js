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
  tag(".portrait--groom", "portrait-left");
  tag(".portrait--bride", "portrait-right");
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
  tag(".floral-header", "floral");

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
    flower: "spin", diamond: "twinkle", butterfly: "flutter", doubleRing: "sway", leaf: "float"
  };
  // Each block has its own composition: curated anchors, a distinct
  // silhouette and density suited to the content. Fresh bounded variation
  // changes size, position and phase; whitespace-aware placement protects copy.
  var motifLayouts = {
    invitation: [
      ["orbit","left",5,108,"big"], ["moon","right",14,32,"main"],
      ["star4","left",19,19,"gold"], ["heart","right",27,14,"main"],
      ["ring","left",35,25,"gold"], ["butterfly","right",46,21,"main"],
      ["flower","left",54,17,"main"], ["star5","right",62,15,"gold"],
      ["moon","left",70,22,"gold"], ["diamond","right",76,12,"gold"],
      ["dot","left",84,9,"main"], ["dashed","right",90,116,"big"],
      ["doubleRing","left",94,25,"main"], ["star4","right",96,18,"main"]
    ],
    ceremony: [
      ["doubleRing","left",10,28,"gold"], ["diamond","left",24,14,"main"],
      ["star4","right",37,23,"gold"], ["leaf","left",44,21,"main"],
      ["heart","right",57,17,"main"], ["moon","left",67,21,"gold"],
      ["orbit","left",88,102,"big"], ["flower","right",89,20,"main"]
    ],
    portraits: [
      ["butterfly","left",12,21,"gold"], ["star4","right",19,24,"gold"],
      ["leaf","left",29,20,"main"], ["ring","right",42,20,"main"],
      ["heart","left",65,15,"main"], ["diamond","right",74,13,"gold"],
      ["doubleRing","left",90,25,"gold"], ["flower","right",93,17,"main"]
    ],
    hero: [
      ["star5","left",7,20,"gold"], ["flower","right",15,17,"main"],
      ["moon","left",38,22,"main"], ["dot","right",52,10,"gold"],
      ["ring","left",78,16,"gold"], ["heart","right",88,18,"main"]
    ],
    calendar: [
      ["star4","left",10,21,"gold"], ["moon","right",14,29,"main"],
      ["dot","right",36,10,"gold"], ["leaf","left",47,18,"main"],
      ["diamond","right",62,14,"main"], ["ring","left",78,22,"gold"],
      ["orbit","right",93,94,"big"]
    ],
    countdown: [
      ["doubleRing","left",16,25,"gold"], ["star5","right",23,20,"gold"],
      ["heart","left",52,17,"main"], ["star4","right",58,21,"main"],
      ["diamond","left",84,13,"gold"], ["butterfly","right",87,18,"main"]
    ],
    map: [
      ["ring","left",11,19,"gold"], ["diamond","right",18,14,"main"],
      ["leaf","right",44,18,"main"], ["star4","left",62,18,"gold"],
      ["moon","left",87,23,"main"], ["heart","right",92,16,"gold"]
    ],
    family: [
      ["flower","left",7,20,"main"], ["doubleRing","right",13,28,"gold"],
      ["heart","left",32,15,"gold"], ["leaf","right",41,21,"main"],
      ["diamond","left",66,15,"main"], ["star5","right",69,17,"gold"],
      ["butterfly","left",89,19,"main"], ["ring","right",92,20,"gold"]
    ],
    quote: [
      ["moon","left",13,23,"gold"], ["flower","right",19,19,"main"],
      ["star4","left",44,19,"main"], ["ring","right",57,20,"gold"],
      ["leaf","left",79,18,"main"], ["heart","right",88,20,"main"]
    ],
    album: [
      ["star5","left",25,18,"gold"], ["butterfly","right",24,20,"main"],
      ["doubleRing","left",76,25,"main"], ["diamond","right",78,15,"gold"]
    ],
    rsvp: [
      ["moon","left",8,30,"gold"], ["orbit","left",12,95,"big"],
      ["heart","right",19,19,"main"], ["diamond","left",31,13,"gold"],
      ["flower","right",39,20,"gold"], ["star4","left",49,21,"main"],
      ["ring","right",59,19,"gold"], ["butterfly","left",68,20,"gold"],
      ["heart","right",77,17,"main"], ["doubleRing","left",85,23,"main"],
      ["dashed","right",96,105,"big"]
    ],
    gift: [
      ["star4","left",9,19,"gold"], ["heart","right",26,15,"main"],
      ["diamond","left",39,13,"gold"], ["ring","right",50,19,"main"],
      ["flower","left",66,18,"main"], ["moon","right",82,23,"gold"],
      ["doubleRing","left",91,23,"gold"]
    ],
    finale: [
      ["heart","left",11,24,"main"], ["star4","right",26,23,"gold"],
      ["ring","left",39,22,"gold"], ["flower","right",54,18,"main"],
      ["moon","left",70,23,"gold"], ["doubleRing","right",90,27,"main"]
    ]
  };
  var motifGroups = [];
  function addMotifs(el, layoutName, kind) {
    if (!el || reduce) return;
    var layout = motifLayouts[layoutName];
    var layer = document.createElement("div");
    layer.className = "fx-accents fx-celestial " + (kind || "");
    layer.setAttribute("aria-hidden", "true");
    layer.setAttribute("data-layout", layoutName);
    var entries = [];
    layout.forEach(function (item) {
      var type = item[0], side = item[1], tone = item[4];
      var big = tone === "big";
      var y = Math.max(5, Math.min(95, item[2] + (Math.random() - .5) * (big ? 9 : 24)));
      var x = side === "left" ? 9 + Math.random() * 40 : 51 + Math.random() * 40;
      var size = Math.round(item[3] * (.78 + Math.random() * .44));
      var duration = big ? 14 + Math.random() * 8 : 4.2 + Math.random() * 3.5;
      var dot = document.createElement("i");
      dot.className = "motif motif-" + type + " motif-" + motifMotions[type] +
        " motif-" + side + " motif-tone-" + tone;
      dot.setAttribute("data-motif", type);
      dot.style.setProperty("--y", y.toFixed(2) + "%");
      dot.style.setProperty("--x", x.toFixed(2) + "%");
      dot.style.setProperty("--edge-shift", ((Math.random() - .5) * 4).toFixed(1) + "px");
      dot.style.setProperty("--size", size + "px");
      dot.style.setProperty("--mobile-size", Math.round(size * (big ? .71 : .68)) + "px");
      dot.style.setProperty("--delay", (-Math.random() * duration).toFixed(2) + "s");
      dot.style.setProperty("--duration", duration.toFixed(2) + "s");
      if (SHAPES[type]) dot.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + SHAPES[type] + '</svg>';
      layer.appendChild(dot);
      entries.push({ dot: dot, type: type, side: side, big: big,
        x: x, y: y, size: size, seed: Math.floor(Math.random() * 4294967296) });
    });
    el.appendChild(layer);
    motifGroups.push({ el: el, layer: layer, name: layoutName, entries: entries });
  }
  $$(".tc_card").forEach(function (el, i) { addMotifs(el, i === 0 ? "invitation" : "ceremony", "motifs-card"); });
  addMotifs($(".gt_container"), "portraits", "motifs-photo");
  addMotifs($(".tc_hero"), "hero", "motifs-photo");
  addMotifs($(".tc_cal"), "calendar", "motifs-compact");
  addMotifs($(".tc_countdown"), "countdown", "motifs-compact");
  addMotifs($(".tc_map"), "map", "motifs-photo");
  addMotifs($(".tc_family"), "family", "motifs-compact");
  addMotifs($(".moi_desc3"), "quote", "motifs-compact");
  addMotifs($(".album_header"), "album", "motifs-compact");
  addMotifs($(".rsvp"), "rsvp", "motifs-dark");
  addMotifs($(".gift_box"), "gift", "motifs-compact");
  addMotifs($(".thank_container"), "finale", "motifs-dark motifs-finale");

  // Place individual shapes in real whitespace, not just on the two edges.
  // Measure rendered text strips rather than entire full-width paragraphs.
  // Keep controls, photos, QR, calendar highlights and the map unobstructed.
  function motifObstacles(group, rect) {
    var blockers = [];
    function add(r, pad) {
      if (!r.width || !r.height) return;
      blockers.push({ l: r.left - rect.left - pad, r: r.right - rect.left + pad,
        t: r.top - rect.top - pad, b: r.bottom - rect.top + pad });
    }
    $$(".gt_img, img, iframe, button, a, input, textarea, select, .tc_time, .tc_cd > div, .tc_cal_mark, .tc_cal_main, .rsvp_form, .gift_img, .portrait-floral, .floral-header, .rsvp_flower, .section-flower", group.el)
      .forEach(function (node) { add(node.getBoundingClientRect(), 5); });
    var walk = document.createTreeWalker(group.el, NodeFilter.SHOW_TEXT);
    var text, range = document.createRange();
    while ((text = walk.nextNode())) {
      var parent = text.parentElement;
      if (!parent || !text.nodeValue.trim() || parent.closest(".fx-accents, .frame-trim, script, style")) continue;
      range.selectNodeContents(text);
      Array.from(range.getClientRects()).forEach(function (r) { add(r, 3); });
    }
    return blockers;
  }
  function seeded(seed) {
    return function () {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  function placeMotifs(group) {
    var rect = group.layer.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    var obstacles = motifObstacles(group, rect), occupied = [];
    var mobile = window.innerWidth <= 480;
    var w = rect.width, h = rect.height;
    function free(x, y, radius) {
      return !obstacles.concat(occupied).some(function (b) {
        return x + radius > b.l && x - radius < b.r && y + radius > b.t && y - radius < b.b;
      });
    }
    function reserve(x, y, radius) {
      occupied.push({l:x-radius,r:x+radius,t:y-radius,b:y+radius});
    }
    group.entries.slice().sort(function (a,b) { return Number(b.big) - Number(a.big); }).forEach(function (entry) {
      var dot = entry.dot;
      var radius = entry.size * (mobile ? .68 : 1) * .58 + 8;
      var random = seeded(entry.seed);
      if (entry.big) {
        // Oversized rings are intentionally cropped by the paper edge.
        reserve(entry.side === "left" ? 0 : w*.97, h*entry.y/100, radius*.9);
        return;
      }
      var desiredX = w * entry.x / 100, desiredY = h * entry.y / 100;
      var candidates = [[desiredX, desiredY]];
      for (var i = 0; i < 60; i++) {
        // Explore the whole face around the anchor; neighbouring cards
        // get unrelated coordinates and do not resemble a column of icons.
        var xx = (0.055 + random() * .89) * w;
        var yy = desiredY + (random() - .5) * h * (i < 30 ? .34 : .70);
        candidates.push([xx, yy]);
      }
      candidates = candidates.map(function (p) {
        return { x: p[0], y: p[1],
          score: Math.abs(p[0]-desiredX)/w + Math.abs(p[1]-desiredY)/h * 1.35 };
      }).sort(function (a,b) { return a.score - b.score; });
      var chosen;
      function suitable(p, r) {
        // Final photograph: leave the centre (faces) and caption alone.
        if (group.name === "finale" && p.y > h*.22 && p.x > w*.23 && p.x < w*.77) return false;
        return p.x >= r && p.x <= w-r && p.y >= r && p.y <= h-r && free(p.x,p.y,r);
      }
      var scale = 1;
      chosen = candidates.find(function(p){return suitable(p,radius);});
      if (!chosen) {
        scale = .75;
        radius = Math.max(10, radius*.73);
        chosen = candidates.find(function(p){return suitable(p,radius);});
      }
      // Dense sections can have no safe interior pocket. Preserve a small
      // edge ornament rather than putting it on a QR code, input or face.
      if (!chosen) {
        dot.classList.remove("motif-free", "motif-interior");
        dot.style.setProperty("--placed-scale", ".72");
        return;
      }
      dot.classList.add("motif-free");
      dot.classList.toggle("motif-interior", chosen.x > w*.18 && chosen.x < w*.82);
      dot.style.setProperty("--placed-scale", String(scale));
      dot.style.setProperty("--x", (chosen.x/w*100).toFixed(2)+"%");
      dot.style.setProperty("--y", (chosen.y/h*100).toFixed(2)+"%");
      reserve(chosen.x,chosen.y,radius);
    });
  }
  if (!reduce && document.createTreeWalker && document.createRange) {
    var layoutFrame = false;
    function updateMotifs() {
      if (layoutFrame) return;
      layoutFrame = true;
      requestAnimationFrame(function () {
        layoutFrame = false;
        motifGroups.forEach(placeMotifs);
      });
    }
    updateMotifs();
    addEventListener("resize", updateMotifs, { passive: true });
    addEventListener("load", updateMotifs, { once: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateMotifs);
    document.addEventListener("thiep:open", function () { setTimeout(updateMotifs, 950); }, { once: true });
  }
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
