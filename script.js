/* ==========================================================================
   NELBET AGROVET — site behaviour (runs on every page)
   Settings and products live in products.js. You should not need to edit
   this file to change products, prices or phone numbers.
   ========================================================================== */
(function () {
  "use strict";

  var CFG = window.NELBET;
  if (!CFG) { return; }

  var CART_KEY = "nelbet-order-v1";
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function money(n) { return CFG.currency + " " + Number(n).toLocaleString("en-KE"); }
  function byId(id) { for (var i = 0; i < CFG.products.length; i++) { if (CFG.products[i].id === id) { return CFG.products[i]; } } return null; }
  function waLink(text) { return "https://wa.me/" + CFG.whatsapp + "?text=" + encodeURIComponent(text); }

  /* ---------- page parts (any of these can be missing on a given page) ---------- */
  var drawer = $("#cart");
  var scrim = $("#scrim");
  var badge = $("#cart-count");
  var cartBtn = $("#open-cart");
  var aisleList = $("#aisle-list");
  var tabs = $("#tabs");
  var listEl = $("#product-list");
  var searchEl = $("#search");
  var itemsEl = $("#cart-items");

  /* ---------- cart state ---------- */
  function loadCart() {
    var out = {};
    try {
      var saved = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
      Object.keys(saved).forEach(function (id) {
        var q = Math.floor(Number(saved[id]));
        if (byId(id) && q > 0) { out[id] = Math.min(q, 999); }
      });
    } catch (e) { out = {}; }
    return out;
  }
  var cart = loadCart(); // { productId: quantity }

  function persist() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* storage unavailable */ } }
  function cartCount() { return Object.keys(cart).reduce(function (n, id) { return n + cart[id]; }, 0); }

  function setQty(id, qty) {
    if (qty <= 0) { delete cart[id]; } else { cart[id] = Math.min(qty, 999); }
    persist();
    refreshBadge();
    refreshRow(id);
    if (drawer && !drawer.hidden) { renderCart(); }
  }

  /* keep the order in step when you come back to a page or use another tab */
  function syncFromStorage() {
    cart = loadCart();
    refreshBadge();
    if (listEl) { renderList(); }
    if (drawer && !drawer.hidden) { renderCart(); }
  }
  window.addEventListener("pageshow", function (e) { if (e.persisted) { syncFromStorage(); } });
  window.addEventListener("storage", function (e) { if (e.key === CART_KEY) { syncFromStorage(); } });

  /* ---------- WhatsApp links with data-wa ---------- */
  $$("[data-wa]").forEach(function (a) {
    a.href = waLink(a.getAttribute("data-msg") || "Hello Nelbet Agrovet");
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- categories (home page) ---------- */
  if (aisleList) {
    aisleList.innerHTML = CFG.categories.map(function (c) {
      return '<li><a href="/shop/#' + esc(c.id) + '"><span class="aisle-name">' + esc(c.name) + '</span><span class="aisle-blurb">' + esc(c.blurb) + "</span></a></li>";
    }).join("");
  }

  /* ---------- tabs + search + product list (shop page) ---------- */
  var activeCat = "all";
  var query = "";

  function catFromHash() {
    var h = "";
    try { h = decodeURIComponent(location.hash.replace(/^#/, "")); } catch (e) { h = ""; }
    for (var i = 0; i < CFG.categories.length; i++) { if (CFG.categories[i].id === h) { return h; } }
    return "all";
  }

  function renderTabs() {
    if (!tabs) { return; }
    var items = [{ id: "all", name: "All products" }].concat(CFG.categories);
    tabs.innerHTML = items.map(function (c) {
      return '<button type="button" class="tab" role="tab" data-cat="' + esc(c.id) + '" aria-selected="' + (c.id === activeCat) + '">' + esc(c.name) + "</button>";
    }).join("");
  }

  function controlHTML(p) {
    var q = cart[p.id] || 0;
    if (!q) {
      return '<button type="button" class="add-btn" data-act="add" data-id="' + esc(p.id) + '" aria-label="Add ' + esc(p.name) + ' to my order">Add</button>';
    }
    return '<div class="stepper" role="group" aria-label="Quantity of ' + esc(p.name) + '">' +
      '<button type="button" data-act="dec" data-id="' + esc(p.id) + '" aria-label="Fewer ' + esc(p.name) + '">&minus;</button>' +
      "<output>" + q + "</output>" +
      '<button type="button" data-act="inc" data-id="' + esc(p.id) + '" aria-label="More ' + esc(p.name) + '">+</button></div>';
  }

  function priceHTML(p) {
    if (typeof p.price === "number") {
      return '<div class="row-price">' + money(p.price) + "<small>per " + esc(p.unit) + "</small></div>";
    }
    return '<div class="row-price"><span class="no-price">Ask for price</span><small>per ' + esc(p.unit) + "</small></div>";
  }

  function rowHTML(p) {
    return '<li class="row" data-row="' + esc(p.id) + '">' +
      '<div><span class="row-name">' + esc(p.name) + '</span><span class="row-note">' + esc(p.note || "") + "</span></div>" +
      priceHTML(p) +
      '<div class="ctl">' + controlHTML(p) + "</div></li>";
  }

  function matches(p) {
    if (activeCat !== "all" && p.cat !== activeCat) { return false; }
    if (!query) { return true; }
    return (p.name + " " + (p.note || "")).toLowerCase().indexOf(query) !== -1;
  }

  function renderList() {
    if (!listEl) { return; }
    var html = "";
    CFG.categories.forEach(function (c) {
      var items = CFG.products.filter(function (p) { return p.cat === c.id && matches(p); });
      if (!items.length) { return; }
      html += '<div class="group"><h2 class="group-title">' + esc(c.name) + "</h2>" +
        (activeCat !== "all" || query ? "" : '<p class="group-blurb">' + esc(c.blurb) + "</p>") +
        '<ul class="rows">' + items.map(rowHTML).join("") + "</ul></div>";
    });
    if (!html) {
      html = '<div class="empty"><p><strong>Nothing matches "' + esc(query) + '".</strong></p>' +
        '<p>Try a shorter word, or <a href="' + esc(waLink("Hello Nelbet Agrovet, do you have this product: " + query)) + '" target="_blank" rel="noopener">ask us on WhatsApp</a> and we will check the shelf.</p></div>';
    }
    listEl.innerHTML = html;
  }

  function refreshRow(id) {
    if (!listEl) { return; }
    var row = $('[data-row="' + id + '"] .ctl', listEl);
    var p = byId(id);
    if (!row || !p) { return; }
    var hadFocus = listEl.contains(document.activeElement);
    var action = hadFocus && document.activeElement.getAttribute("data-act");
    row.innerHTML = controlHTML(p);
    if (hadFocus) {
      var keep = (cart[id] ? $('[data-act="' + (action === "dec" ? "dec" : "inc") + '"]', row) : $('[data-act="add"]', row)) || $("button", row);
      if (keep) { keep.focus(); }
    }
  }

  if (tabs && listEl) {
    activeCat = catFromHash();

    tabs.addEventListener("click", function (e) {
      var b = e.target.closest(".tab");
      if (!b) { return; }
      activeCat = b.getAttribute("data-cat");
      renderTabs();
      renderList();
      if (window.history && history.replaceState) {
        history.replaceState(null, "", activeCat === "all" ? location.pathname + location.search : "#" + activeCat);
      }
    });

    window.addEventListener("hashchange", function () {
      activeCat = catFromHash();
      renderTabs();
      renderList();
    });

    if (searchEl) {
      searchEl.addEventListener("input", function (e) { query = e.target.value.trim().toLowerCase(); renderList(); });
    }

    listEl.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-act]");
      if (!b) { return; }
      var id = b.getAttribute("data-id");
      var q = cart[id] || 0;
      var act = b.getAttribute("data-act");
      if (act === "add") { setQty(id, 1); bumpBadge(); }
      if (act === "inc") { setQty(id, q + 1); }
      if (act === "dec") { setQty(id, q - 1); }
    });
  }

  /* ---------- header badge ---------- */
  function refreshBadge() {
    if (!badge) { return; }
    var n = cartCount();
    badge.textContent = n;
    badge.setAttribute("aria-label", n + (n === 1 ? " item" : " items") + " in your order");
  }
  function bumpBadge() {
    if (!cartBtn) { return; }
    cartBtn.classList.remove("bump");
    void cartBtn.offsetWidth;
    cartBtn.classList.add("bump");
  }

  /* ---------- order drawer ---------- */
  var lastFocus = null;

  function openCart() {
    lastFocus = document.activeElement;
    renderCart();
    drawer.hidden = false;
    scrim.hidden = false;
    drawer.classList.add("open");
    document.body.classList.add("no-scroll");
    $("#close-cart").focus();
  }
  function closeCart() {
    drawer.hidden = true;
    scrim.hidden = true;
    drawer.classList.remove("open");
    document.body.classList.remove("no-scroll");
    if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
  }

  function renderCart() {
    var ids = Object.keys(cart);
    $("#cart-empty").hidden = ids.length > 0;
    $("#cart-filled").hidden = ids.length === 0;
    if (!ids.length) { return; }

    itemsEl.innerHTML = ids.map(function (id) {
      var p = byId(id);
      var q = cart[id];
      var price = typeof p.price === "number" ? money(p.price * q) : "Price confirmed by us";
      return '<li class="cart-item"><div><strong>' + esc(p.name) + "</strong><small>" + esc(p.unit) + " &times; " + q + " &middot; " + price + "</small></div>" +
        '<div class="stepper" role="group" aria-label="Quantity of ' + esc(p.name) + '">' +
        '<button type="button" data-cact="dec" data-id="' + esc(id) + '" aria-label="Fewer ' + esc(p.name) + '">&minus;</button><output>' + q + "</output>" +
        '<button type="button" data-cact="inc" data-id="' + esc(id) + '" aria-label="More ' + esc(p.name) + '">+</button></div>' +
        '<button type="button" class="remove-btn" data-cact="rm" data-id="' + esc(id) + '">Remove ' + esc(p.name) + "</button></li>";
    }).join("");

    var allPriced = ids.every(function (id) { return typeof byId(id).price === "number"; });
    var total = ids.reduce(function (s, id) { var p = byId(id); return s + (typeof p.price === "number" ? p.price * cart[id] : 0); }, 0);
    var totalEl = $("#cart-total");
    if (allPriced) {
      totalEl.innerHTML = "Estimated total: " + money(total) + "<small>We confirm the final price and stock with you.</small>";
    } else if (total > 0) {
      totalEl.innerHTML = "Priced items so far: " + money(total) + "<small>Some items need a price from us. We confirm everything with you before you pay.</small>";
    } else {
      totalEl.innerHTML = "We will send you the price for each item.<small>Nothing is paid until you agree the total with us.</small>";
    }
  }

  if (drawer && scrim && cartBtn && itemsEl) {
    cartBtn.addEventListener("click", openCart);
    $("#close-cart").addEventListener("click", closeCart);
    scrim.addEventListener("click", closeCart);

    $("#browse-btn").addEventListener("click", function () {
      if (listEl) {
        closeCart();
        listEl.scrollIntoView();
      } else {
        location.href = "/shop/";
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !drawer.hidden) { closeCart(); return; }
      if (e.key === "Tab" && !drawer.hidden) { // keep focus inside the drawer
        var f = $$("button:not([disabled]), input:not([disabled]), textarea, select, a[href]", drawer).filter(function (el) { return el.offsetParent !== null; });
        if (!f.length) { return; }
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    itemsEl.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-cact]");
      if (!b) { return; }
      var id = b.getAttribute("data-id");
      var q = cart[id] || 0;
      var act = b.getAttribute("data-cact");
      if (act === "inc") { setQty(id, q + 1); }
      if (act === "dec") { setQty(id, q - 1); }
      if (act === "rm") { setQty(id, 0); }
      // keep keyboard focus useful after the list re-renders
      var again = $('[data-cact="' + (act === "dec" ? "dec" : "inc") + '"][data-id="' + id + '"]', itemsEl);
      if (again && act !== "rm") { again.focus(); }
      else if (!Object.keys(cart).length) { $("#close-cart").focus(); }
    });

    $("#clear-cart").addEventListener("click", function () {
      var ids = Object.keys(cart);
      cart = {};
      persist();
      refreshBadge();
      ids.forEach(refreshRow);
      renderCart();
      $("#close-cart").focus();
    });

    /* delivery choice shows the location field */
    $$('input[name="fulfil"]').forEach(function (r) {
      r.addEventListener("change", function () {
        var delivery = $('input[name="fulfil"]:checked').value.indexOf("delivery") !== -1;
        $("#area-field").hidden = !delivery;
      });
    });

    /* ---------- build and send the order ---------- */
    var buildOrder = function () {
      var name = $("#o-name").value.trim();
      var phone = $("#o-phone").value.trim();
      var fulfil = $('input[name="fulfil"]:checked').value;
      var area = $("#o-area").value.trim();
      var notes = $("#o-notes").value.trim();
      var errEl = $("#order-error");

      var problems = [];
      if (!Object.keys(cart).length) { problems.push("Add at least one product to your order."); }
      if (!name) { problems.push("Enter your name."); }
      if (!phone) { problems.push("Enter your phone number."); }
      else if (phone.replace(/\D/g, "").length < 9) { problems.push("Check your phone number. It looks too short."); }
      if (fulfil.indexOf("delivery") !== -1 && !area) { problems.push("Tell us where to deliver."); }

      if (problems.length) {
        errEl.textContent = problems.join(" ");
        errEl.hidden = false;
        return null;
      }
      errEl.hidden = true;

      var lines = Object.keys(cart).map(function (id, i) {
        var p = byId(id);
        var line = (i + 1) + ". " + p.name + " - " + cart[id] + " " + p.unit + (cart[id] > 1 ? "s" : "");
        if (typeof p.price === "number") { line += " (" + money(p.price * cart[id]) + ")"; }
        return line;
      });

      return "Hello Nelbet Agrovet, I would like to order:\n\n" + lines.join("\n") + "\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Getting it: " + fulfil + (fulfil.indexOf("delivery") !== -1 && area ? " (" + area + ")" : "") + "\n" +
        (notes ? "Notes: " + notes + "\n" : "") +
        "\nPlease confirm what is in stock and the price. Thank you.";
    };

    $("#order-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var text = buildOrder();
      if (text) { window.open(waLink(text), "_blank", "noopener"); }
    });

    $("#send-email").addEventListener("click", function () {
      var text = buildOrder();
      if (!text) { return; }
      location.href = "mailto:" + CFG.email + "?subject=" + encodeURIComponent("Order request - Nelbet Agrovet") + "&body=" + encodeURIComponent(text);
    });
  }

  /* ---------- ask a question (ask page) ---------- */
  var askForm = $("#ask-form");
  if (askForm) {
    var askMsg = $("#ask-message");
    $$(".chip").forEach(function (c) {
      c.addEventListener("click", function () {
        askMsg.value = c.getAttribute("data-q");
        $("#ask-error").hidden = true;
        askMsg.focus();
        askMsg.setSelectionRange(askMsg.value.length, askMsg.value.length);
      });
    });

    askForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = askMsg.value.trim();
      var err = $("#ask-error");
      if (!msg) { err.hidden = false; askMsg.focus(); return; }
      err.hidden = true;
      var name = $("#ask-name").value.trim();
      var topic = $("#ask-topic").value;
      var text = "Hello Nelbet Agrovet" + (name ? ", my name is " + name : "") + ".\n\nTopic: " + topic + "\n\n" + msg;
      window.open(waLink(text), "_blank", "noopener");
    });
  }

  /* ---------- init ---------- */
  var yearEl = $("#year");
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }
  renderTabs();
  renderList();
  refreshBadge();

  /* arriving from a home-page category link: show that category's list */
  if (listEl && activeCat !== "all") {
    window.requestAnimationFrame(function () { listEl.scrollIntoView(); });
  }
})();
