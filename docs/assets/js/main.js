/* ODUNE — shared header/footer, shop grid, product page. No build step, no dependencies. */
(function () {
  var S = window.ODUNE_SETTINGS || {};
  var P = window.ODUNE_PRODUCTS || [];
  var page = document.body.getAttribute("data-page");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function money(n) { return S.currency + " " + Number(n).toLocaleString("en-US"); }
  function img(name) { return "assets/img/" + name; }
  var statusLabel = { available: "Available", preorder: "Pre-order", soldout: "Sold out" };

  /* ---------- header ---------- */
  var nav = [["index.html", "Home", "home"], ["shop.html", "Shop", "shop"], ["about.html", "Our story", "about"], ["info.html", "Shipping & FAQ", "info"]];
  var header = document.getElementById("site-header");
  if (header) {
    header.outerHTML =
      (S.announcement ? '<div class="announce">' + esc(S.announcement) + "</div>" : "") +
      '<header class="site-header"><div class="wrap">' +
      '<a class="logo" href="index.html" aria-label="ODUNE home">ODUNE <span class="logo-sun" aria-hidden="true"></span></a>' +
      '<button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>' +
      '<nav class="nav" id="nav">' +
      nav.map(function (n) {
        return '<a href="' + n[0] + '"' + (page === n[2] || (page === "product" && n[2] === "shop") ? ' aria-current="page"' : "") + ">" + n[1] + "</a>";
      }).join("") +
      "</nav></div></header>";
    var btn = document.querySelector(".menu-btn");
    btn.addEventListener("click", function () {
      var el = document.getElementById("nav");
      var open = el.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  }

  /* ---------- footer ---------- */
  var footer = document.getElementById("site-footer");
  if (footer) {
    var contact = ['<li><a href="https://instagram.com/' + esc(S.instagram) + '" target="_blank" rel="noopener">Instagram @' + esc(S.instagram) + "</a></li>"];
    if (S.whatsapp) contact.push('<li><a href="https://wa.me/' + esc(S.whatsapp) + '" target="_blank" rel="noopener">WhatsApp</a></li>');
    if (S.email) contact.push('<li><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a></li>");
    footer.outerHTML =
      '<footer class="site-footer"><div class="wrap"><div class="cols">' +
      '<div><a class="logo" href="index.html">ODUNE <span class="logo-sun" aria-hidden="true"></span></a>' +
      '<p style="margin-top:18px;max-width:360px">Born in the desert, made in the UAE. Limited editions of 30 to 50 pieces, crafted with small local makers.</p></div>' +
      '<div><h4>Shop</h4><ul><li><a href="shop.html">All pieces</a></li><li><a href="info.html#preorders">How pre-orders work</a></li><li><a href="info.html#shipping">Shipping</a></li><li><a href="info.html#returns">Returns</a></li></ul></div>' +
      "<div><h4>Contact</h4><ul>" + contact.join("") +
      '<li><a href="info.html#terms">Terms</a></li><li><a href="info.html#privacy">Privacy</a></li></ul></div>' +
      '</div><div class="base"><span>© ' + new Date().getFullYear() + " ODUNE</span><span>Made in the UAE</span></div></div></footer>";
  }

  /* ---------- product cards ---------- */
  function card(p) {
    var badge = '<span class="badge ' + p.status + '">' + statusLabel[p.status] + "</span>";
    var right = p.status === "preorder" ? "Ships " + esc(p.shipDate) : p.status === "soldout" ? "Sold out" : "Edition of " + p.edition;
    return '<a class="card reveal" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
      '<div class="card-media"><img src="' + img(p.images[0]) + '" alt="' + esc(p.name) + '" loading="lazy">' + badge + "</div>" +
      "<h3>" + esc(p.name) + "</h3>" +
      '<div class="meta"><span>' + money(p.price) + "</span><span>" + right + "</span></div></a>";
  }
  document.querySelectorAll("[data-products]").forEach(function (el) {
    var limit = parseInt(el.getAttribute("data-products"), 10) || P.length;
    el.innerHTML = P.slice(0, limit).map(card).join("");
  });

  /* ---------- product page ---------- */
  var root = document.getElementById("product");
  if (root) {
    var id = new URLSearchParams(location.search).get("id");
    var p = P.filter(function (x) { return x.id === id; })[0];
    if (!p) {
      root.innerHTML = '<div class="prose"><h1>Piece not found</h1><p><a class="btn" href="shop.html">Back to the shop</a></p></div>';
    } else {
      document.title = p.name + " — ODUNE";
      var left = p.remaining != null ? p.remaining : p.edition;
      var pct = p.edition ? Math.max(4, Math.round(100 * (p.edition - left) / p.edition)) : 0;
      var sizes = (p.sizes || []).map(function (s, i) {
        return '<label><input type="radio" name="size" value="' + esc(s) + '"' + (p.sizes.length === 1 ? " checked" : "") + "><span>" + esc(s) + "</span></label>";
      }).join("");
      var cta;
      if (p.status === "soldout") cta = '<span class="btn" aria-disabled="true">Sold out</span>';
      else if (p.paymentLink) cta = '<a class="btn" id="buy" href="' + esc(p.paymentLink) + '">' + (p.status === "preorder" ? "Pre-order now" : "Buy now") + " — " + money(p.price) + "</a>";
      else cta = '<a class="btn" id="reserve" href="#">' + (p.status === "preorder" ? "Reserve my piece" : "Order my piece") + "</a>";

      root.innerHTML =
        '<div class="gallery">' + p.images.map(function (im, i) { return '<img src="' + img(im) + '" alt="' + esc(p.name) + " — view " + (i + 1) + '"' + (i ? ' loading="lazy"' : "") + ">"; }).join("") + "</div>" +
        '<div class="product-info">' +
        '<span class="label">' + statusLabel[p.status] + (p.colors ? " · " + esc(p.colors) : "") + "</span>" +
        "<h1 style=\"font-size:clamp(40px,5vw,64px);margin-top:12px\">" + esc(p.name) + "</h1>" +
        '<p class="lead" style="font-style:italic;color:var(--terracotta)">' + esc(p.tagline) + "</p>" +
        '<div class="price">' + money(p.price) + "</div>" +
        (p.edition ? '<div class="edition"><span>Limited edition · ' + left + " of " + p.edition + ' left</span><span class="bar"><span style="width:' + pct + '%"></span></span></div>' : "") +
        (p.status === "preorder" ? '<p class="preorder-note"><strong>Pre-order.</strong> Your piece is reserved and paid today, then made in our partner workshop in the UAE. Estimated shipping: <strong>' + esc(p.shipDate) + '</strong>. <a href="info.html#preorders">How pre-orders work</a></p>' : "") +
        (sizes ? '<fieldset class="sizes"><legend class="label" style="color:var(--ink)">Size · <a href="info.html#sizes" style="color:var(--ink-soft)">Size guide</a></legend>' + sizes + "</fieldset>" : "") +
        cta + '<div class="form-msg" id="msg" role="status"></div>' +
        '<div class="details">' +
        "<details open><summary>The piece</summary><p>" + esc(p.description) + "</p></details>" +
        "<details><summary>Fabric & care</summary><p>" + esc(p.material) + "<br>" + esc(p.care) + "</p></details>" +
        "<details><summary>Made by</summary><p>" + esc(p.madeIn) + "</p></details>" +
        '<details><summary>Shipping & returns</summary><p>Delivery across the GCC. See <a href="info.html#shipping">shipping</a> and <a href="info.html#returns">returns</a>.</p></details>' +
        "</div></div>";

      var msg = document.getElementById("msg");
      function chosenSize() {
        var r = root.querySelector('input[name="size"]:checked');
        return r ? r.value : null;
      }
      function needSize(e) {
        if (p.sizes && p.sizes.length && !chosenSize()) {
          e.preventDefault();
          msg.textContent = "Please choose your size first.";
          return true;
        }
        msg.textContent = "";
        return false;
      }
      var buy = document.getElementById("buy");
      if (buy) buy.addEventListener("click", function (e) {
        if (needSize(e)) return;
        // Stripe shows client_reference_id on the payment in the dashboard -> you see the size ordered.
        var u = new URL(p.paymentLink);
        u.searchParams.set("client_reference_id", (p.id + "_" + (chosenSize() || "one")).replace(/[^a-zA-Z0-9_-]/g, "-"));
        e.preventDefault();
        location.href = u.toString();
      });
      var reserve = document.getElementById("reserve");
      if (reserve) reserve.addEventListener("click", function (e) {
        if (needSize(e)) return;
        e.preventDefault();
        var text = "Hello ODUNE, I would like to " + (p.status === "preorder" ? "pre-order" : "order") + " " + p.name + (chosenSize() ? " in size " + chosenSize() : "") + " (" + money(p.price) + ").";
        if (S.whatsapp) { location.href = "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(text); return; }
        if (S.email) { location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("Order — " + p.name) + "&body=" + encodeURIComponent(text); return; }
        if (navigator.clipboard) navigator.clipboard.writeText(text).catch(function () {});
        msg.textContent = "Your message is copied: paste it in our Instagram DMs.";
        window.open("https://ig.me/m/" + S.instagram, "_blank", "noopener");
      });
    }
  }

  /* ---------- reveal on scroll ---------- */
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else els.forEach(function (el) { el.classList.add("in"); });
})();
