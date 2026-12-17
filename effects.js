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

  // ---------- 1. Gắn kiểu hiệu ứng cho từng phần ----------
  function tag(sel, fx) { $$(sel).forEach(function (el) { el.setAttribute("data-fx", fx); }); }
  tag(".gt_img", "shine");
  tag(".tc_card", "stagger");
  tag(".tc_cal", "cal");
  tag(".tc_countdown", "stagger");
  tag(".tc_map", "iris");
  tag(".tc_family", "family");
  tag(".moi_desc3", "blur");
  tag(".moi_img", "fan");
  tag(".album_container > img", "album");
  tag(".rsvp_form", "stagger");
  tag(".album_header", "title");

  // thứ tự xuất hiện của các con (stagger)
  $$('[data-fx="stagger"]').forEach(function (box) {
    [].slice.call(box.children).forEach(function (c, i) { c.style.setProperty("--i", i); });
  });
  $$(".tc_cal_grid > span").forEach(function (c, i) { c.style.setProperty("--i", i); });
  $$(".album_container > img").forEach(function (c, i) { c.style.setProperty("--i", i % 3); });

  function reveal(el) { el.classList.add("fx-in"); }
  if (reduce || !("IntersectionObserver" in window)) {
    $$("[data-fx]").forEach(reveal);
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    $$("[data-fx]").forEach(function (el) { io.observe(el); });
  }

  // ---------- 2. Thanh tiến trình cuộn trang ----------
  var bar = document.createElement("div");
  bar.className = "fx-progress";
  document.body.appendChild(bar);
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, scrollY / h) : 0) + ")";
      parallax();
      ticking = false;
    });
  }
  addEventListener("scroll", onScroll, { passive: true });

  // ---------- 3. Parallax nhẹ cho ảnh vòm & ảnh bìa ----------
  var para = $$(".gt_img img, .tc_hero > img");
  function parallax() {
    if (reduce) return;
    var vh = innerHeight;
    para.forEach(function (img) {
      var r = img.parentNode.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var p = (r.top + r.height / 2 - vh / 2) / vh; // -1..1
      img.style.setProperty("--py", (p * -24).toFixed(1) + "px");
    });
  }
  onScroll();

  // ---------- 4. Chạm vào trang => tim bay lên ----------
  if (!reduce) {
    document.addEventListener("pointerdown", function (e) {
      if (e.target.closest("input, textarea, select, button, a, iframe, label, .gift, .fx-lightbox")) return;
      var n = 2 + Math.floor(Math.random() * 2);
      for (var i = 0; i < n; i++) spawnHeart(e.clientX, e.clientY, i);
    }, { passive: true });
  }
  function spawnHeart(x, y, i) {
    var h = document.createElement("span");
    h.className = "fx-heart";
    h.textContent = "♥";
    h.style.left = x + "px";
    h.style.top = y + "px";
    h.style.color = palette[(Math.random() * palette.length) | 0];
    h.style.fontSize = 14 + Math.random() * 12 + "px";
    document.body.appendChild(h);
    var dx = (Math.random() - 0.5) * 80;
    h.animate(
      [
        { transform: "translate(-50%,-50%) scale(0.2)", opacity: 1 },
        { transform: "translate(calc(-50% + " + dx / 2 + "px), -120%) scale(1.1)", opacity: 1, offset: 0.35 },
        { transform: "translate(calc(-50% + " + dx + "px), -420%) scale(0.7) rotate(" + dx / 3 + "deg)", opacity: 0 },
      ],
      { duration: 1100 + i * 180, easing: EASE, fill: "forwards" }
    ).onfinish = function () { h.remove(); };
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

  // ---------- 6. Tim bay lên ở phần cảm ơn ----------
  (function thankHearts() {
    var box = $(".thank_container");
    if (!box || reduce) return;
    var layer = document.createElement("div");
    layer.className = "fx-rise";
    box.appendChild(layer);
    for (var i = 0; i < 16; i++) {
      var h = document.createElement("span");
      h.textContent = "♥";
      h.style.left = Math.random() * 100 + "%";
      h.style.fontSize = 12 + Math.random() * 18 + "px";
      h.style.color = palette[i % palette.length];
      h.style.animationDuration = 6 + Math.random() * 6 + "s";
      h.style.animationDelay = -Math.random() * 10 + "s";
      layer.appendChild(h);
    }
  })();

  // ---------- 7. Xem ảnh phóng to (album, ảnh giới thiệu, ảnh lời mời) ----------
  (function lightbox() {
    var imgs = $$(".album_container > img, .gt_img img, .moi_img img");
    if (!imgs.length) return;
    var box = document.createElement("div");
    box.className = "fx-lightbox";
    box.innerHTML =
      '<button class="fx-lb-close" aria-label="Đóng">&times;</button>' +
      '<button class="fx-lb-nav prev" aria-label="Ảnh trước">&#8249;</button>' +
      '<img alt="" />' +
      '<button class="fx-lb-nav next" aria-label="Ảnh sau">&#8250;</button>' +
      '<div class="fx-lb-count"></div>';
    document.body.appendChild(box);
    var view = $("img", box), count = $(".fx-lb-count", box), idx = 0;

    function show(i, dir) {
      idx = (i + imgs.length) % imgs.length;
      view.src = imgs[idx].currentSrc || imgs[idx].src;
      count.textContent = idx + 1 + " / " + imgs.length;
      if (dir && view.animate) {
        view.animate(
          [{ opacity: 0, transform: "translateX(" + dir * 60 + "px) scale(0.96)" }, { opacity: 1, transform: "none" }],
          { duration: 450, easing: EASE }
        );
      }
    }
    function open(i, from) {
      show(i);
      box.classList.add("show");
      document.documentElement.classList.add("fx-noscroll");
      if (from && view.animate) {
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
      document.documentElement.classList.remove("fx-noscroll");
    }
    imgs.forEach(function (im, i) {
      im.style.cursor = "zoom-in";
      im.addEventListener("click", function () { open(i, im); });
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
  })();
})();
