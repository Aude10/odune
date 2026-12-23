/* ODUNE — header/footer, language switch (EN/FR/AR), shop grid and product page. No dependencies. */
(function () {
  var S = window.ODUNE_SETTINGS || {};
  var PREVIEW = new URLSearchParams(location.search).get("preview") === "1";
  (window.ODUNE_PRODUCTS || []).forEach(function (p, _, all) {
    if (!p.stockFrom) return;
    var parts = p.stockFrom.map(function (id) { return all.filter(function (x) { return x.id === id; })[0]; }).filter(Boolean);
    p.sizes.forEach(function (s) {
      s.stock = Math.min.apply(null, parts.map(function (x) {
        var m = (x.sizes || []).filter(function (y) { return y.label === s.label; })[0];
        return m ? m.stock || 0 : 0;
      }));
    });
  });
  var P = (window.ODUNE_PRODUCTS || []).filter(function (p) { return PREVIEW || !p.draft; });
  var UI = window.ODUNE_UI || {};
  var PAGES = window.ODUNE_PAGES || {};
  var LANGS = ["en", "fr", "ar"];
  var page = document.body.getAttribute("data-page");

  /* ---------- language ---------- */
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function detectLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(q) > -1) { store("odune-lang", q); return q; }
    var s = store("odune-lang");
    if (LANGS.indexOf(s) > -1) return s;
    var n = (navigator.language || "en").slice(0, 2);
    return LANGS.indexOf(n) > -1 ? n : "en";
  }
  var lang = detectLang();
  function t(k, n) { var v = (UI[lang] && UI[lang][k]) || UI.en[k] || k; return n == null ? v : v.replace("{n}", n); }
  function L(v) { return v && typeof v === "object" ? (v[lang] || v.en) : v; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function money(n) { return n == null ? t("priceSoon") : (lang === "ar" ? n + " " + L(S.currency) : L(S.currency) + " " + n); }
  function priceHtml(p) {
    return (p.compareAt ? '<s class="was">' + esc(money(p.compareAt)) + "</s> " : "") + esc(money(p.price));
  }
  function freeCount(p, n) { return p.offer ? Math.floor(n / p.offer.buy) * p.offer.free : 0; }
  function offerHtml(p) { return p.offer ? '<p class="offer-note"><strong>' + esc(t("offerTitle")) + "</strong> " + esc(L(p.offer.text)) + "</p>" : ""; }
  function totalStock(p) { return (p.sizes || []).reduce(function (a, s) { return a + (s.stock || 0); }, 0); }
  function status(p) { return totalStock(p) === 0 ? "soldout" : p.status; }

  function applyPageText() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (!el.hasAttribute("data-en")) el.setAttribute("data-en", el.innerHTML);
      var k = el.getAttribute("data-i18n");
      var v = lang === "en" ? el.getAttribute("data-en") : (PAGES[lang] && PAGES[lang][k]);
      if (v) el.innerHTML = v; // trusted strings from i18n.js
    });
  }

  /* ---------- brand lockup (trademark layout) ---------- */
  var LOCKUP =
    '<span class="lk-ar" lang="ar">أودون</span>' +
    '<span class="lk-en">ODUNE</span>' +
    '<img class="lk-logo" src="assets/img/logo-dune.svg" alt="">' +
    '<span class="lk-slogan"><span>NOT</span><span>KHALEEJI</span><span class="lk-slogan-ar" lang="ar">خليجي</span><b>HABIBI</b></span>';
  var LOCKUP_NAME = '<span class="lk-ar" lang="ar">أودون</span><span class="lk-en">ODUNE</span>';
  function renderLockups() { document.querySelectorAll(".lockup").forEach(function (el) { el.innerHTML = el.classList.contains("lockup-name") ? LOCKUP_NAME : LOCKUP; }); }

  /* ---------- header ---------- */
  var nav = [["index.html", "nav.home", "home"], ["shop.html", "nav.shop", "shop"], ["about.html", "nav.about", "about"], ["info.html", "nav.info", "info"]];
  function renderHeader() {
    var h = document.getElementById("site-header");
    if (!h) return;
    var langs = LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l + '"' + (l === lang ? ' aria-pressed="true"' : ' aria-pressed="false"') + (l === "ar" ? ' lang="ar"' : "") + ">" + (l === "ar" ? "عربي" : l.toUpperCase()) + "</button>";
    }).join("");
    h.innerHTML =
      '<div class="announce">' + esc(t("announce")) + "</div>" +
      '<header class="site-header"><div class="wrap">' +
      '<a class="logo" href="index.html" aria-label="ODUNE"><img src="assets/img/logo-dune.svg" alt="" class="logo-mark"><span>ODUNE</span></a>' +
      '<nav class="nav" id="nav">' +
      nav.map(function (n) {
        return '<a href="' + n[0] + '"' + (page === n[2] || (page === "product" && n[2] === "shop") ? ' aria-current="page"' : "") + ">" + esc(t(n[1])) + "</a>";
      }).join("") +
      "</nav>" +
      '<div class="header-tools"><div class="langs" role="group" aria-label="Language">' + langs + "</div>" +
      '<button class="menu-btn" aria-expanded="false" aria-controls="nav">' + esc(t("menu")) + "</button></div>" +
      "</div></header>";
    var btn = h.querySelector(".menu-btn");
    btn.addEventListener("click", function () {
      var open = document.getElementById("nav").classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
    h.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
  }

  /* ---------- footer ---------- */
  function renderFooter() {
    var f = document.getElementById("site-footer");
    if (!f) return;
    var contact = [
      '<li><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a></li>",
      '<li><a href="https://instagram.com/' + esc(S.instagram) + '" target="_blank" rel="noopener">Instagram @' + esc(S.instagram) + "</a></li>"
    ];
    if (S.whatsapp) contact.push('<li><a href="https://wa.me/' + esc(S.whatsapp) + '" target="_blank" rel="noopener">WhatsApp</a></li>');
    f.innerHTML =
      '<footer class="site-footer"><div class="wrap"><div class="cols">' +
      '<div><div class="lockup lockup-light lockup-small"></div><p class="foot-about">' + esc(t("footAbout")) + "</p></div>" +
      "<div><h4>" + esc(t("footShop")) + '</h4><ul><li><a href="shop.html">' + esc(t("footAll")) + '</a></li><li><a href="info.html#order">' + esc(t("footHow")) + '</a></li><li><a href="info.html#shipping">' + esc(t("footShip")) + '</a></li><li><a href="info.html#returns">' + esc(t("footReturns")) + "</a></li></ul></div>" +
      "<div><h4>" + esc(t("footContact")) + "</h4><ul>" + contact.join("") +
      '<li><a href="info.html#terms">' + esc(t("footTerms")) + '</a></li><li><a href="info.html#privacy">' + esc(t("footPrivacy")) + "</a></li></ul></div>" +
      '</div><div class="base"><span>© ' + new Date().getFullYear() + " ODUNE · أودون™</span><span>" + esc(t("footMade")) + "</span></div></div></footer>";
  }

  /* ---------- products ---------- */
  function media(p, i) {
    if (p.images && p.images[i || 0]) return '<img src="assets/img/' + esc(p.images[i || 0]) + '" alt="' + esc(p.name) + '" loading="lazy">';
    return '<div class="tone tone-' + esc(p.tone || "sand") + '"><img src="assets/img/logo-dune.svg" alt=""><span>' + esc(L(p.type)) + "</span></div>";
  }
  function card(p) {
    var st = status(p);
    return '<a class="card reveal" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
      '<div class="card-media">' + media(p) + '<span class="badge ' + st + '">' + esc(p.badge ? L(p.badge) : t(st)) + "</span>" +
      (p.offer ? '<span class="badge offer">' + esc(t("offerTitle")) + "</span>" : "") + "</div>" +
      '<span class="card-type">' + esc(L(p.type)) + "</span>" +
      "<h3>" + esc(p.name) + "</h3>" +
      '<div class="meta"><span>' + priceHtml(p) + "</span><span>" + esc(t("pieces", totalStock(p))) + "</span></div></a>";
  }
  function renderGrids() {
    document.querySelectorAll("[data-products]").forEach(function (el) {
      var limit = parseInt(el.getAttribute("data-products"), 10) || P.length;
      el.innerHTML = P.slice(0, limit).map(card).join("");
    });
  }

  function sizeGuideHtml(p) {
    var G = window.ODUNE_SIZE_GUIDES;
    if (!G || !p.sizeGuide || !p.sizeGuide.length) return "";
    var head = "<tr><th scope=\"col\">" + esc(t("sgMeasure")) + "</th>" + G.sizes.map(function (z) { return '<th scope="col">' + esc(z) + "</th>"; }).join("") + "</tr>";
    var tables = p.sizeGuide.map(function (k) {
      var g = G[k]; if (!g) return "";
      return '<h3 class="sg-h">' + esc(L(g.title)) + '</h3><div class="sg-scroll"><table class="sg-table"><thead>' + head + "</thead><tbody>" +
        g.rows.map(function (r) { return '<tr><th scope="row">' + esc(L(r[0])) + "</th>" + r[1].map(function (v) { return "<td>" + esc(v) + "</td>"; }).join("") + "</tr>"; }).join("") +
        "</tbody></table></div>";
    }).join("");
    return '<p class="sg-hint">' + esc(t("sgHint")) + ' <button type="button" class="sg-link" data-sg>' + esc(t("sgLink")) + "</button></p>" +
      '<dialog class="sg-dialog" id="sg-dialog" aria-labelledby="sg-title"><div class="sg-inner">' +
      '<div class="sg-top"><h2 id="sg-title">' + esc(t("sgTitle")) + '</h2><button type="button" class="sg-close" data-sg-close aria-label="' + esc(t("sgClose")) + '">×</button></div>' +
      '<p class="sg-unit">' + esc(t("sgUnit")) + "</p>" + tables + "</div></dialog>";
  }

  function renderProduct() {
    var root = document.getElementById("product");
    if (!root) return;
    var id = new URLSearchParams(location.search).get("id");
    var p = P.filter(function (x) { return x.id === id; })[0];
    if (!p) {
      root.innerHTML = '<div class="prose"><h1>' + esc(t("notFound")) + '</h1><p><a class="btn" href="shop.html">' + esc(t("backShop")) + "</a></p></div>";
      return;
    }
    document.title = p.name + " — ODUNE";
    var st = status(p);
    var sizes = (p.sizes || []).map(function (s, i) {
      var out = !s.stock;
      return '<label' + (out ? ' class="out"' : "") + '><input type="radio" name="size" value="' + i + '"' + (out ? " disabled" : "") + (p.sizes.length === 1 && !out ? " checked" : "") + ">" +
        "<span>" + esc(L(s.label)) + "<small>" + esc(out ? t("sizeOut") : t("sizeLeft", s.stock)) + "</small></span></label>";
    }).join("");
    var gallery = (p.images && p.images.length ? p.images : [null]).map(function (_, i) { return '<div class="g-item">' + media(p, i) + "</div>"; }).join("");
    var buttons = st === "soldout" ? '<span class="btn" aria-disabled="true">' + esc(t("soldout")) + "</span>" :
      (S.whatsapp ? '<a class="btn" href="#" data-order="wa">' + esc(t("orderWa")) + "</a>" : "") +
      '<a class="btn' + (S.whatsapp ? " ghost" : "") + '" href="#" data-order="email">' + esc(t("orderEmail")) + "</a>" +
      '<a class="btn ghost" href="#" data-order="insta">' + esc(t("orderInsta")) + "</a>";

    root.innerHTML =
      '<div class="gallery">' + gallery + "</div>" +
      '<div class="product-info">' +
      '<span class="label">' + esc(L(p.type)) + " · " + esc(t(st)) + "</span>" +
      '<h1 class="product-title">' + esc(p.name) + "</h1>" +
      '<div class="price">' + priceHtml(p) + "</div>" +
      '<p class="edition">' + esc(t("pieces", totalStock(p))) + "</p>" +
      '<p class="preorder-note">' + esc(L(p.delivery)) + "</p>" + offerHtml(p) +
      (sizes ? '<fieldset class="sizes"><legend class="label label-ink">' + esc(t("size")) + "</legend>" + sizes + "</fieldset>" : "") + sizeGuideHtml(p) +
      (st === "soldout" ? "" : '<fieldset class="qty"><legend class="label label-ink">' + esc(t(p.pairs ? "qtyPairs" : "qty")) + "</legend>" +
        '<div class="qty-box"><button type="button" data-q="-1" aria-label="' + esc(t("qtyLess")) + '">−</button>' +
        '<input type="number" id="qty" min="1" value="1" inputmode="numeric" aria-label="' + esc(t(p.pairs ? "qtyPairs" : "qty")) + '">' +
        '<button type="button" data-q="1" aria-label="' + esc(t("qtyMore")) + '">+</button></div><span class="offer-live" id="offer-live" aria-live="polite"></span></fieldset>') +
      '<div class="btn-row order-btns">' + buttons + "</div>" +
      '<p class="ship-cost">' + esc(t("shipCost")) + "</p>" +
      '<div class="form-msg" id="msg" role="status"></div>' +
      '<div class="details">' +
      "<details open><summary>" + esc(t("pieceTitle")) + "</summary><p>" + esc(L(p.description)) + "</p></details>" +
      "<details><summary>" + esc(t("madeTitle")) + "</summary><p>" + esc(t("madeText")) + "</p></details>" +
      "<details><summary>" + esc(t("deliveryTitle")) + "</summary><p>" + esc(t("shipText")) + ' <a href="info.html#shipping">→</a></p></details>' +
      "</div></div>";

    var msg = document.getElementById("msg");
    var sgBtn = root.querySelector("[data-sg]"), sgDlg = document.getElementById("sg-dialog");
    if (sgBtn && sgDlg) {
      sgBtn.addEventListener("click", function () { if (sgDlg.showModal) sgDlg.showModal(); else sgDlg.setAttribute("open", ""); });
      sgDlg.querySelector("[data-sg-close]").addEventListener("click", function () { sgDlg.close ? sgDlg.close() : sgDlg.removeAttribute("open"); });
      sgDlg.addEventListener("click", function (e) { if (e.target === sgDlg && sgDlg.close) sgDlg.close(); });
    }
    function chosen() {
      var r = root.querySelector('input[name="size"]:checked');
      return r ? p.sizes[+r.value] : null;
    }
    var qtyEl = document.getElementById("qty");
    function maxQty() { var s = chosen(); return s ? s.stock : totalStock(p); }
    function qty() {
      var n = parseInt(qtyEl && qtyEl.value, 10);
      n = isNaN(n) || n < 1 ? 1 : Math.min(n, Math.max(1, maxQty()));
      if (qtyEl) qtyEl.value = n;
      var live = document.getElementById("offer-live"), f = freeCount(p, n);
      if (live) live.textContent = f ? t("offerGot", f).replace("{item}", L(p.offer.freeItem)) : "";
      return n;
    }
    if (qtyEl) {
      root.querySelectorAll("[data-q]").forEach(function (b) {
        b.addEventListener("click", function () { qtyEl.value = (parseInt(qtyEl.value, 10) || 1) + +b.getAttribute("data-q"); qty(); });
      });
      qtyEl.addEventListener("change", qty);
      root.querySelectorAll('input[name="size"]').forEach(function (r) { r.addEventListener("change", qty); });
    }
    function orderText() {
      var s = chosen();
      return t("msgHello") + "\n\n" + t("msgWant") + "\n" +
        "• " + p.name + " (" + L(p.type) + ")" + (s ? " — " + t("msgSize") + ": " + L(s.label) : "") + " — " + t(p.pairs ? "msgPairs" : "msgQty") + ": " + qty() + " — " + t("msgPrice") + ": " + money(p.price) + "\n" +
        (freeCount(p, qty()) ? "• " + t("msgOffer") + ": " + freeCount(p, qty()) + " × " + L(p.offer.freeItem) + (p.offer.freeItem && !p.pairs ? " (" + t("msgOfferSize") + ")" : "") + "\n" : "") + "\n" +
        t("msgName") + "\n" + t("msgPhone") + "\n" + t("msgAddress") + "\n";
    }
    root.querySelectorAll("[data-order]").forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.preventDefault();
        if (p.sizes && p.sizes.length && !chosen()) { msg.textContent = t("chooseSize"); return; }
        msg.textContent = "";
        var text = orderText(), how = b.getAttribute("data-order");
        if (how === "email") {
          location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(t("msgSubject") + " — " + p.name) + "&body=" + encodeURIComponent(text);
        } else if (how === "wa") {
          window.open("https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
        } else {
          if (navigator.clipboard) navigator.clipboard.writeText(text).catch(function () {});
          msg.textContent = t("copied");
          window.open("https://ig.me/m/" + S.instagram, "_blank", "noopener");
        }
      });
    });
  }

  /* ---------- reveal on scroll ---------- */
  function reveal() {
    var els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.1 });
    els.forEach(function (el) { io.observe(el); });
  }

  function render() {
    applyPageText();
    renderHeader();
    renderFooter();
    renderLockups();
    renderGrids();
    renderProduct();
    reveal();
  }
  function setLang(l) {
    lang = l;
    store("odune-lang", l);
    var u = new URL(location.href);
    u.searchParams.set("lang", l);
    history.replaceState(null, "", u.toString());
    render();
  }
  render();
})();
