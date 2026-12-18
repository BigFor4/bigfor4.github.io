/* Google Forms URLs and public wishes CSV. Also usable by Node's built-in tests. */
(function (root) {
  "use strict";
  function formUrl(value, prefill, embedded) {
    var url = new URL(String(value || ""));
    if (url.origin !== "https://docs.google.com" || url.username || url.password ||
        !/^\/forms\/d\/(?:e\/)?[\w-]+\/viewform\/?$/.test(url.pathname)) {
      throw new Error("Cần link dành cho người trả lời Google Form (viewform).");
    }
    url.hash = "";
    url.searchParams.delete("embedded");
    if (embedded) url.searchParams.set("embedded", "true");
    Object.keys(prefill || {}).forEach(function (key) {
      if (/^entry\.\d+$/.test(key)) url.searchParams.set(key, prefill[key]);
    });
    return url.href;
  }
  // Link gửi ngầm: .../viewform -> .../formResponse
  function responseUrl(value) {
    var url = new URL(formUrl(value, null, false));
    url.search = "";
    url.pathname = url.pathname.replace(/\/viewform\/?$/, "/formResponse");
    return url.href;
  }
  function formBody(fields, entry) {
    var body = new URLSearchParams();
    Object.keys(fields || {}).forEach(function (key) {
      var id = fields[key];
      if (/^entry\.\d+$/.test(id || "")) body.append(id, String(entry[key] == null ? "" : entry[key]));
    });
    return body;
  }
  function csvUrl(value) {
    var url = new URL(String(value || ""));
    if (url.origin !== "https://docs.google.com" || url.username || url.password ||
        !/^\/spreadsheets\/d\/(?:e\/)?[\w-]+\/pub$/.test(url.pathname) ||
        url.searchParams.get("output") !== "csv" || !url.searchParams.has("gid")) {
      throw new Error("Cần link CSV công bố của riêng trang LoiChuc.");
    }
    url.searchParams.set("_", Date.now());
    return url.href;
  }
  function parseCsv(text) {
    if (text.length > 2 * 1024 * 1024 || /^\s*</.test(text)) throw new Error("CSV không hợp lệ.");
    text = text.replace(/^\uFEFF/, "");
    var rows = [], row = [], cur = "", q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { cur += '"'; i++; }
        else if (c === '"') q = false;
        else cur += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(cur); cur = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(cur); rows.push(row); row = []; cur = "";
      } else cur += c;
    }
    if (q) throw new Error("CSV bị thiếu dấu đóng ngoặc kép.");
    if (cur || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }
  function normalized(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d").toLowerCase().replace(/\s+/g, " ").trim();
  }
  function wishesFromCsv(text, columns) {
    var rows = parseCsv(text);
    if (!rows.length) return [];
    var headers = rows[0].map(normalized);
    var nameHeaders = [normalized((columns || {}).ten), "ten", "ho va ten", "ho ten", "ten cua ban", "name"].filter(Boolean);
    var wishHeaders = [normalized((columns || {}).loiChuc), "loi chuc", "loi chuc cua ban", "gui loi chuc", "message"].filter(Boolean);
    function column(names) {
      for (var i = 0; i < names.length; i++) {
        var index = headers.indexOf(names[i]);
        if (index >= 0) return index;
      }
      return -1;
    }
    var name = column(nameHeaders), wish = column(wishHeaders);
    if (name < 0 || wish < 0 || name === wish) throw new Error("Không tìm thấy cột tên và lời chúc trong CSV.");
    return rows.slice(1).map(function (row) {
      return { ten: (row[name] || "").trim().slice(0, 80), loiChuc: (row[wish] || "").trim().slice(0, 1000) };
    }).filter(function (entry) { return entry.ten && entry.loiChuc; }).slice(-200).reverse();
  }
  var api = { formUrl: formUrl, responseUrl: responseUrl, formBody: formBody, csvUrl: csvUrl, wishesFromCsv: wishesFromCsv };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.WeddingGoogle = api;
})(typeof window !== "undefined" ? window : globalThis);
