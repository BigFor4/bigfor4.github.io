/* Thiệp cưới — logic theo URL (?vitri=nhatrai|nhagai&khachmoi=Tên)
 * Dữ liệu nằm trong config.js (window.WEDDING). */
(function () {
  "use strict";
  var W = window.WEDDING;
  if (!W) return;

  // ---------- 1. Đọc URL ----------
  var params = new URLSearchParams(window.location.search);
  var vitri = normalizeSide(params.get("vitri") || params.get("ben"));
  var khach = cleanName(params.get("khachmoi") || params.get("to") || "");
  var ben = W.ben[vitri];

  function normalizeSide(v) {
    v = (v || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z]/g, "");
    return v === "nhagai" || v === "gai" || v === "codau" ? "nhagai" : "nhatrai";
  }

  // "e khánh" -> "E Khánh" (chỉ viết hoa chữ đầu mỗi từ, giữ nguyên phần còn lại)
  function cleanName(s) {
    s = s.replace(/\s+/g, " ").trim().slice(0, 60);
    return s.replace(/(^|\s)(\S)/g, function (m, sp, c) {
      return sp + c.toUpperCase();
    });
  }

  // ---------- 2. Dữ liệu hiển thị ----------
  function vnDate(iso) {
    var p = iso.split("-");
    return p[2] + "." + p[1] + "." + p[0];
  }
  function gioChu(hhmm) {
    var p = hhmm.split(":");
    var g = +p[0] + " giờ";
    return +p[1] ? g + " " + p[1] : g + " 00";
  }

  var le = Object.assign({}, ben.le, {
    ngayVn: vnDate(ben.le.ngay),
    gioChu: gioChu(ben.le.gio).toUpperCase(),
  });
  var tiec = Object.assign({}, W.tiec, { ngayVn: vnDate(W.tiec.ngay) });
  var thangLe = +ben.le.ngay.split("-")[1];
  var namLe = +ben.le.ngay.split("-")[0];

  var data = {
    khach: khach || "Quý Khách",
    chuRe: W.chuRe,
    coDau: W.coDau,
    tenCapDoi: W.chuRe + " & " + W.coDau,
    noiToChuc: ben.noiToChuc,
    diaChi: ben.diaChi,
    taiTuGia: "Tại tư gia " + ben.tenBen.toLowerCase(),
    le: le,
    tiec: tiec,
    giaDinh: W.giaDinh,
    qua: (W.qua || {})[vitri] || {},
    lich: { tieuDe: "Tháng " + thangLe + " / " + namLe },
  };

  function lookup(path) {
    return path.split(".").reduce(function (o, k) {
      return o == null ? o : o[k];
    }, data);
  }

  document.querySelectorAll("[data-bind]").forEach(function (el) {
    var v = lookup(el.getAttribute("data-bind"));
    if (v != null) el.textContent = v;
  });
  document.documentElement.setAttribute("data-vitri", vitri);
  document.title =
    (khach ? "Thân mời " + khach + " tham dự" : "Trân trọng kính mời tham dự") +
    " lễ cưới " + W.chuRe + " & " + W.coDau;

  // ---------- 3. Lịch tháng ----------
  (function renderCalendar() {
    var box = document.getElementById("tcCalendar");
    if (!box) return;
    var y = namLe, m = thangLe - 1;
    var highlight = {};
    [W.tiec.ngay, ben.le.ngay].forEach(function (d) {
      var p = d.split("-");
      if (+p[0] === y && +p[1] === m + 1) highlight[+p[2]] = true;
    });
    var mainDay = +ben.le.ngay.split("-")[2];
    var html = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"]
      .map(function (d) { return '<span class="tc_cal_h">' + d + "</span>"; })
      .join("");
    var first = (new Date(y, m, 1).getDay() + 6) % 7; // thứ 2 = 0
    var days = new Date(y, m + 1, 0).getDate();
    for (var i = 0; i < first; i++) html += "<span></span>";
    for (var d = 1; d <= days; d++) {
      var cls = d === mainDay ? "tc_cal_main" : highlight[d] ? "tc_cal_mark" : "";
      html += '<span class="' + cls + '">' + d + "</span>";
    }
    box.innerHTML = html;
  })();

  // ---------- 4. Đếm ngược + thêm vào lịch + chỉ đường ----------
  function toDate(iso, hhmm) {
    // giờ Việt Nam (UTC+7)
    return new Date(iso + "T" + hhmm + ":00+07:00");
  }
  var leDate = toDate(ben.le.ngay, ben.le.gio);

  (function countdown() {
    var box = document.getElementById("tcCountdown");
    if (!box) return;
    var el = {};
    box.querySelectorAll("[data-cd]").forEach(function (b) {
      el[b.getAttribute("data-cd")] = b;
    });
    function tick() {
      var s = Math.max(0, Math.floor((leDate - Date.now()) / 1000));
      set(el.d, Math.floor(s / 86400));
      set(el.h, Math.floor((s % 86400) / 3600));
      set(el.m, Math.floor((s % 3600) / 60));
      set(el.s, s % 60);
    }
    function set(node, v) {
      v = String(v);
      if (node.textContent === v) return;
      node.textContent = v;
      node.classList.remove("tick");
      void node.offsetWidth; // chạy lại animation
      node.classList.add("tick");
    }
    tick();
    setInterval(tick, 1000);
  })();

  function gcalStamp(d) {
    return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  }
  var addCal = document.getElementById("tcAddCal");
  if (addCal) {
    addCal.href =
      "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(ben.le.ten + " " + W.chuRe + " & " + W.coDau) +
      "&dates=" + gcalStamp(leDate) + "/" + gcalStamp(new Date(+leDate + 3 * 3600e3)) +
      "&location=" + encodeURIComponent(ben.noiToChuc + ", " + ben.diaChi) +
      "&details=" + encodeURIComponent(
        tiec.ten + ": " + tiec.gio + " " + tiec.thu + " " + tiec.ngayVn + "\n" +
        ben.le.ten + ": " + ben.le.gio + " " + ben.le.thu + " " + le.ngayVn
      );
  }
  var dir = document.getElementById("tcDirection");
  if (dir) dir.href = ben.map.link;
  var mapFrame = document.getElementById("tcMap");
  if (mapFrame) {
    mapFrame.src =
      "https://maps.google.com/maps?q=" + ben.map.lat + "," + ben.map.lng +
      "&hl=vi&z=16&output=embed";
  }

  // ---------- 5. Hiện dần các khối khi cuộn ----------
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll(".tc_reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".tc_reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  // ---------- 6. Form của thiệp -> gửi ngầm sang Google Form ----------
  var GF = W.googleForm || {};
  var Google = window.WeddingGoogle;
  var form = document.getElementById("rsvpForm");
  var msg = document.getElementById("rsvpMsg");
  var CO_DI = "Có, tôi sẽ tham dự";
  if (form) {
    if (khach && khach !== "Quý Khách") form.ten.value = khach;
    form.ben.value = vitri === "nhagai" ? "Nhà gái" : "Nhà trai";
    var count = document.getElementById("rsvpCount");
    function updateWishCount() {
      if (count) count.textContent = form.loiChuc.value.length + "/" + form.loiChuc.maxLength;
    }
    form.loiChuc.addEventListener("input", updateWishCount);
    updateWishCount();

    var soNguoiRow = document.getElementById("rsvpSoNguoiRow");
    form.querySelectorAll('input[name="thamDu"]').forEach(function (r) {
      r.addEventListener("change", function () {
        soNguoiRow.style.display = form.thamDu.value === CO_DI ? "" : "none";
      });
    });

    var ideaIdx = Math.floor(Math.random() * 100);
    document.getElementById("rsvpIdea").addEventListener("click", function () {
      var list = W.goiYLoiChuc || [];
      if (!list.length) return;
      form.loiChuc.value = list[ideaIdx++ % list.length];
      updateWishCount();
      form.loiChuc.focus();
    });

    var sentKey = "thiep_da_gui_" + vitri + "_" + khach;
    if (localStorage.getItem(sentKey)) {
      showMsg("Bạn đã gửi lời chúc rồi, cảm ơn bạn rất nhiều ❤ (gửi thêm vẫn được nhé)", true);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var entry = {
        ten: form.ten.value.trim(),
        loiChuc: form.loiChuc.value.trim(),
        thamDu: form.thamDu.value,
        soNguoi: form.thamDu.value === CO_DI ? form.soNguoi.value : "0",
        ben: form.ben.value,
      };
      if (!entry.ten) { showMsg("Bạn cho mình xin tên nhé!", false); form.ten.focus(); return; }
      if (!entry.loiChuc) { showMsg("Bạn viết vài lời chúc nhé (bấm 💡 để xem gợi ý)!", false); form.loiChuc.focus(); return; }
      var btn = document.getElementById("rsvpSubmit");
      btn.disabled = true;
      btn.textContent = "Đang gửi...";

      sendToGoogleForm(entry)
        .then(function () {
          localStorage.setItem(sentKey, "1");
          showMsg(
            entry.thamDu === CO_DI
              ? "Cảm ơn " + entry.ten + "! Hẹn gặp bạn trong ngày vui nhé ❤"
              : "Cảm ơn lời chúc của " + entry.ten + " ❤",
            true
          );
          form.loiChuc.value = "";
          updateWishCount();
          Wishes.pushNow({ ten: entry.ten, loiChuc: entry.loiChuc });
          document.dispatchEvent(new Event("thiep:sent"));
        })
        .catch(function (error) {
          console.warn("[thiệp] Gửi lời chúc:", error && error.message);
          showMsg("Gửi chưa được, bạn kiểm tra mạng rồi thử lại giúp mình nhé!", false);
        })
        .then(function () {
          btn.disabled = false;
          btn.textContent = "Gửi lời chúc";
        });
    });
  }

  function showMsg(t, ok) {
    if (!msg) return;
    msg.className = "rsvp_msg " + (ok ? "ok" : "err");
    msg.textContent = t;
    // Restart the short status animation when a new message arrives.
    void msg.offsetWidth;
    msg.classList.add("is-fresh");
  }

  function sendToGoogleForm(entry) {
    if (!GF.url || !Google) return Promise.reject(new Error("Chưa cấu hình googleForm trong config.js"));
    // Google Form không trả header CORS => gửi no-cors: không đọc được phản hồi,
    // nhưng câu trả lời vẫn vào form (và Sheet) nếu giá trị khớp lựa chọn trên form.
    return fetch(Google.responseUrl(GF.url), {
      method: "POST",
      mode: "no-cors",
      credentials: "omit",
      body: Google.formBody(GF.fields, entry),
    });
  }

  // ---------- 7. Lời chúc chạy dần (đọc từ Google Sheet CSV) ----------
  var Wishes = (function () {
    var box = document.getElementById("wishes");
    var toggle = document.getElementById("wishesToggle");
    var list = [];
    var idx = 0;
    var timer = null;
    var MAX = window.innerWidth < 500 ? 3 : 4;

    // Ẩn bong bóng khi khách đang ở phần form để không che ô nhập
    // Ẩn bong bóng khi đang ở form hoặc phần cảm ơn cuối trang
    var quiet = [document.getElementById("rsvp"), document.querySelector(".thank_container")].filter(Boolean);
    if (quiet.length && box && "IntersectionObserver" in window) {
      var seen = new Set();
      var qio = new IntersectionObserver(function (es) {
        es.forEach(function (e) { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); });
        box.classList.toggle("over-form", seen.size > 0);
      }, { threshold: 0.05 });
      quiet.forEach(function (el) { qio.observe(el); });
    }
    var hidden = localStorage.getItem("thiep_an_loi_chuc") === "1";

    function esc(s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    }

    function add(w) {
      if (!box) return;
      var EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
      var canAnimate = typeof Element !== "undefined" && Element.prototype.animate;

      // F (First): nhớ vị trí các bong bóng đang hiện
      var live = [].slice.call(box.querySelectorAll(".wish:not(.out)"));
      var before = live.map(function (n) { return n.getBoundingClientRect().top; });

      // Bong bóng cũ nhất rời đi: tách khỏi dòng chảy (absolute) để không kéo giật cả cột
      var limit = Math.min(MAX, Math.max(list.length, 1));
      if (live.length + 1 > limit) {
        var old = live.shift();
        before.shift();
        var boxTop = box.getBoundingClientRect().top;
        var r = old.getBoundingClientRect();
        old.classList.add("out");
        old.style.top = r.top - boxTop + "px";
        old.style.width = r.width + "px";
        if (canAnimate) {
          old.animate(
            [
              { opacity: 1, transform: "translateY(0) scale(1)", filter: "blur(0)" },
              { opacity: 0, transform: "translateY(-36px) scale(0.92)", filter: "blur(3px)" },
            ],
            { duration: 900, easing: EASE, fill: "forwards" }
          );
        }
        setTimeout(function () { old.remove(); }, 900);
      }

      // Thêm bong bóng mới ở dưới cùng
      var el = document.createElement("div");
      el.className = "wish show";
      el.innerHTML = '<span class="wish_heart">♥</span><b>' + esc(w.ten) + ":</b> " + esc(w.loiChuc);
      box.appendChild(el);

      // L + I + P: các bong bóng cũ trượt từ chỗ cũ lên chỗ mới thật mượt
      if (!canAnimate) return;
      live.forEach(function (n, i) {
        var dy = before[i] - n.getBoundingClientRect().top;
        if (Math.abs(dy) > 0.5) {
          n.animate([{ transform: "translateY(" + dy + "px)" }, { transform: "translateY(0)" }], {
            duration: 900,
            easing: EASE,
          });
        }
      });
      el.animate(
        [
          { opacity: 0, transform: "translateY(40px) scale(0.85)", filter: "blur(4px)" },
          { opacity: 1, transform: "translateY(-4px) scale(1.02)", filter: "blur(0)", offset: 0.7 },
          { opacity: 1, transform: "translateY(0) scale(1)", filter: "blur(0)" },
        ],
        { duration: 1000, easing: EASE }
      );
    }

    function next() {
      if (!list.length) return;
      add(list[idx % list.length]);
      idx++;
    }

    function start() {
      if (timer || !list.length) return;
      next();
      timer = setInterval(next, 3200);
    }

    function setHidden(h) {
      hidden = h;
      localStorage.setItem("thiep_an_loi_chuc", h ? "1" : "0");
      if (box) box.classList.toggle("hidden", h);
      if (toggle) {
        toggle.classList.toggle("off", h);
        toggle.setAttribute("aria-pressed", h ? "false" : "true");
        toggle.title = h ? "Hiện lời chúc" : "Ẩn lời chúc";
      }
    }
    setHidden(hidden);
    if (toggle) toggle.addEventListener("click", function () { setHidden(!hidden); });

    var snapshot = "";
    if (toggle) toggle.hidden = true;
    return {
      set: function (arr) {
        var nextList = arr.filter(function (w) { return w.ten && w.loiChuc; });
        var nextSnapshot = JSON.stringify(nextList);
        if (nextSnapshot === snapshot) return;
        snapshot = nextSnapshot;
        list = nextList;
        idx = 0;
        clearInterval(timer);
        timer = null;
        if (box) box.replaceChildren();
        if (toggle) toggle.hidden = !list.length;
      },
      start: start,
      pushNow: function (w) {
        list.unshift(w);
        if (toggle) toggle.hidden = false;
        if (timer) { add(w); idx++; } else start(); // start() hiện ngay list[0] = lời chúc mới
      },
    };
  })();

  // Read only the published names + wishes tab. Never invent sample responses on error.
  var wishesOpened = !document.querySelector(".quylam-scope");
  var wishesLoading = false;
  var wishesTimer = null;
  function refreshWishes() {
    if (wishesLoading || !W.wishesCsvUrl || !Google) return;
    wishesLoading = true;
    var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timeout = controller ? setTimeout(function () { controller.abort(); }, 12000) : null;
    var request;
    try {
      request = fetch(Google.csvUrl(W.wishesCsvUrl), {
        cache: "no-store", credentials: "omit", signal: controller ? controller.signal : undefined,
      });
    } catch (error) { request = Promise.reject(error); }
    request.then(function (response) {
      if (!response.ok) throw new Error("Không đọc được lời chúc từ Google Sheet.");
      return response.text();
    }).then(function (text) {
      Wishes.set(Google.wishesFromCsv(text, W.wishesColumns));
      if (wishesOpened) Wishes.start();
    }).catch(function (error) {
      console.warn("[thiệp] Không thể cập nhật lời chúc:", error.message);
      // Keep the last successfully read data during a temporary outage.
    }).then(function () {
      clearTimeout(timeout);
      wishesLoading = false;
    });
  }
  function scheduleWishes() {
    clearTimeout(wishesTimer);
    wishesTimer = setTimeout(function () {
      if (!document.hidden) refreshWishes();
      scheduleWishes();
    }, Math.max(30000, Number(W.wishesRefreshMs) || 60000));
  }
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) refreshWishes();
  });
  window.addEventListener("focus", refreshWishes);
  window.addEventListener("online", refreshWishes);

  // ---------- 8. Modal quà mừng: 1 ảnh của đúng bên ----------
  (function gift() {
    var modal = document.getElementById("gift");
    if (!modal) return;
    var q = data.qua;
    var img = document.getElementById("giftImg");
    function open() {
      if (!img.src && q.anh) img.src = q.anh;
      modal.classList.add("show");
      modal.setAttribute("aria-hidden", "false");
    }
    function close() {
      modal.classList.remove("show");
      modal.setAttribute("aria-hidden", "true");
    }
    document.querySelectorAll(".js_qr").forEach(function (b) { b.addEventListener("click", open); });
    modal.addEventListener("click", function (e) {
      if (e.target === modal || e.target.closest(".gift_close")) close();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

    var copyBtn = document.getElementById("giftCopy");
    if (copyBtn) {
      if (!q.soTaiKhoan) copyBtn.style.display = "none";
      copyBtn.addEventListener("click", function () {
        var done = function () { toast("Đã sao chép số tài khoản"); };
        if (navigator.clipboard) navigator.clipboard.writeText(q.soTaiKhoan).then(done, done);
        else done();
      });
    }
  })();

  function toast(t) {
    var el = document.getElementById("copy-toast");
    if (!el) return;
    el.textContent = t;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove("show"); }, 1400);
  }

  // ---------- 8b. Nút bật/tắt nhạc (cạnh nút lời chúc) ----------
  (function music() {
    var audio = document.getElementById("myAudio");
    var btn = document.getElementById("musicToggle");
    if (!audio || !btn) return;
    function sync() {
      var on = !audio.paused;
      btn.classList.toggle("off", !on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.title = on ? "Tắt nhạc" : "Bật nhạc";
    }
    // Lần trước khách đã tắt nhạc => giữ tắt (js.js sẽ không tự phát nữa)
    var KEY = "thiep_nhac";
    if (localStorage.getItem(KEY) === "tat") {
      window.__nhacDaTat = true;
      audio.autoplay = false;
      audio.removeAttribute("autoplay");
      audio.pause();
    }
    ["play", "playing", "pause", "ended"].forEach(function (ev) { audio.addEventListener(ev, sync); });
    // phòng trường hợp trình duyệt vẫn tự phát khi khách đã chọn tắt
    audio.addEventListener("play", function () { if (window.__nhacDaTat) audio.pause(); });
    btn.addEventListener("click", function (e) {
      // không để sự kiện này lọt xuống js.js (nó tự phát nhạc khi bấm bất kỳ đâu)
      e.stopPropagation();
      if (audio.paused) {
        window.__nhacDaTat = false;
        localStorage.setItem(KEY, "bat");
        audio.play().catch(function () {});
      } else {
        window.__nhacDaTat = true;
        localStorage.setItem(KEY, "tat");
        audio.pause();
      }
    });
    sync();
  })();

  // ---------- 8c. Lấp lánh trên ảnh bìa ----------
  (function sparkles() {
    var box = document.querySelector(".sparkles");
    if (!box) return;
    for (var i = 0; i < 14; i++) {
      var s = document.createElement("i");
      var size = 6 + Math.random() * 10;
      s.style.left = 8 + Math.random() * 84 + "%";
      s.style.top = 10 + Math.random() * 70 + "%";
      s.style.width = s.style.height = size + "px";
      s.style.animationDelay = Math.random() * 3 + "s";
      s.style.animationDuration = 2 + Math.random() * 2 + "s";
      box.appendChild(s);
    }
  })();

  // ---------- 8d. Nổ cánh hoa khi bấm dấu niêm phong ----------
  document.addEventListener("thiep:open", function () {
    if (!Element.prototype.animate) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var colors = vitri === "nhagai"
      ? ["#e2313e", "#b3141f", "#f7a3ac", "#fff", "#f3d9a4"]
      : ["#9bb46a", "#6b8a3a", "#fff", "#f4f1e4", "#d8c58a"];
    var burst = document.createElement("div");
    burst.className = "burst";
    document.body.appendChild(burst);
    for (var i = 0; i < 36; i++) {
      var p = document.createElement("i");
      p.style.background = colors[i % colors.length];
      burst.appendChild(p);
      var ang = Math.random() * Math.PI * 2;
      var dist = 120 + Math.random() * 220;
      var dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist - 80;
      p.animate(
        [
          { transform: "translate(0,0) rotate(0) scale(0.4)", opacity: 1 },
          { transform: "translate(" + dx + "px," + dy + "px) rotate(" + (Math.random() * 540) + "deg) scale(1)", opacity: 1, offset: 0.55 },
          { transform: "translate(" + dx * 1.1 + "px," + (dy + 260) + "px) rotate(" + (Math.random() * 720) + "deg) scale(0.8)", opacity: 0 },
        ],
        { duration: 1800 + Math.random() * 900, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      );
    }
    setTimeout(function () { burst.remove(); }, 3000);
  });

  // ---------- 9. Cánh hoa rơi (nhà trai: lá xanh + hoa trắng, nhà gái: cánh đỏ + trắng) ----------
  (function petals() {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var layer = document.createElement("div");
    layer.className = "petals";
    layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);
    var kinds = vitri === "nhagai"
      ? ["p-red", "p-red", "p-rose", "p-white"]
      : ["p-leaf", "p-leaf", "p-white", "p-white"];
    var N = window.innerWidth < 500 ? 14 : 22;
    for (var i = 0; i < N; i++) {
      var p = document.createElement("i");
      var size = 8 + Math.random() * 10;
      p.className = "petal " + kinds[i % kinds.length];
      p.style.left = Math.random() * 100 + "%";
      p.style.width = size + "px";
      p.style.height = size * 1.3 + "px";
      p.style.animationDuration = 9 + Math.random() * 9 + "s, " + (2.5 + Math.random() * 2.5) + "s";
      p.style.animationDelay = -Math.random() * 18 + "s, " + -Math.random() * 4 + "s";
      p.style.opacity = 0.55 + Math.random() * 0.4;
      layer.appendChild(p);
    }
  })();

  refreshWishes();
  if (W.wishesCsvUrl) scheduleWishes();
  document.addEventListener("thiep:open", function () {
    wishesOpened = true;
    Wishes.start();
    refreshWishes();
  });
})();
