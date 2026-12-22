/* ==========================================================================
   Hibo Online Shop — Interactive Storefront Engine
   Cart Drawer, Currency Switcher, Shop Filtering, Product Detail & Checkout
   ========================================================================== */

(function () {
  "use strict";

  const STORE = window.SCS_STORE;
  const CART_KEY = "scs_cart_v1";
  const CURRENCY_KEY = "scs_currency_v1";

  let state = {
    cart: loadJSON(CART_KEY, []),
    currency: localStorage.getItem(CURRENCY_KEY) || "EUR",
    promoCode: "",
    promoDiscount: 0
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
    } catch (_) {}
  }

  function formatMoney(eurAmount) {
    const cur = STORE.currencies[state.currency] || STORE.currencies.EUR;
    const val = (eurAmount * cur.rate).toFixed(2);
    return `${cur.symbol}${val}`;
  }

  function getProductById(id) {
    return STORE.products.find((p) => p.id === id) || STORE.products[0];
  }

  function showToast(message) {
    let el = document.getElementById("scs-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "scs-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ---- Cart Operations ---- */
  function addToCart(productId, variantIndex = 0, qty = 1) {
    const product = getProductById(productId);
    const variant = product.variants[variantIndex] || product.variants[0];
    const key = `${product.id}__${variant.label}`;
    const existing = state.cart.find((item) => item.key === key);

    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key,
        id: product.id,
        name: product.name,
        variant: variant.label,
        priceEUR: variant.priceEUR,
        image: product.image,
        qty
      });
    }
    saveCart();
    renderCart();
    showToast(`Added ${product.name} to your bag`);
  }

  function updateQty(key, delta) {
    const item = state.cart.find((i) => i.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((i) => i.key !== key);
    }
    saveCart();
    renderCart();
  }

  function removeItem(key) {
    state.cart = state.cart.filter((i) => i.key !== key);
    saveCart();
    renderCart();
  }

  function getTotals() {
    const subtotalEUR = state.cart.reduce((sum, i) => sum + i.priceEUR * i.qty, 0);
    const discountEUR = subtotalEUR * state.promoDiscount;
    const afterDiscount = Math.max(0, subtotalEUR - discountEUR);
    const shippingEUR = afterDiscount === 0 ? 0 : afterDiscount >= STORE.freeShippingThresholdEUR ? 0 : 7.90;
    const totalEUR = afterDiscount + shippingEUR;
    const itemCount = state.cart.reduce((sum, i) => sum + i.qty, 0);
    return { subtotalEUR, discountEUR, shippingEUR, totalEUR, itemCount };
  }

  /* ---- Inject Shared Drawer & Checkout Modal ---- */
  function mountOverlays() {
    if (document.getElementById("cart-drawer")) return;

    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <div class="drawer-backdrop" id="drawer-backdrop"></div>
      <aside class="cart-drawer" id="cart-drawer" aria-label="Shopping bag" aria-hidden="true">
        <div class="drawer-header">
          <h3>Your Bag</h3>
          <button type="button" class="icon-close" id="close-cart-btn" aria-label="Close shopping bag">&times;</button>
        </div>
        <div class="drawer-body" id="cart-items-container"></div>
        <div class="drawer-footer" id="cart-footer"></div>
      </aside>

      <div class="modal-dialog" id="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title" aria-hidden="true">
        <div class="modal-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
            <h3 id="checkout-title" style="margin:0;">Complete Your Order</h3>
            <button type="button" class="icon-close" id="close-checkout-btn" aria-label="Close checkout">&times;</button>
          </div>
          <div id="checkout-content"></div>
        </div>
      </div>
    `;
    document.body.appendChild(wrapper);

    document.getElementById("drawer-backdrop").addEventListener("click", closeAllOverlays);
    document.getElementById("close-cart-btn").addEventListener("click", closeAllOverlays);
    document.getElementById("close-checkout-btn").addEventListener("click", closeAllOverlays);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllOverlays();
    });
  }

  function openCart() {
    mountOverlays();
    renderCart();
    document.getElementById("drawer-backdrop").classList.add("open");
    const drawer = document.getElementById("cart-drawer");
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }

  function openCheckout() {
    if (state.cart.length === 0) return;
    document.getElementById("cart-drawer").classList.remove("open");
    const modal = document.getElementById("checkout-modal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.getElementById("drawer-backdrop").classList.add("open");
    renderCheckoutForm();
  }

  function closeAllOverlays() {
    const backdrop = document.getElementById("drawer-backdrop");
    const drawer = document.getElementById("cart-drawer");
    const modal = document.getElementById("checkout-modal");
    if (backdrop) backdrop.classList.remove("open");
    if (drawer) {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    }
    if (modal) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }
  }

  function renderCart() {
    const { subtotalEUR, discountEUR, shippingEUR, totalEUR, itemCount } = getTotals();
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = String(itemCount);
    });

    const itemsEl = document.getElementById("cart-items-container");
    const footerEl = document.getElementById("cart-footer");
    if (!itemsEl || !footerEl) return;

    if (state.cart.length === 0) {
      itemsEl.innerHTML = `
        <div style="text-align:center;padding:48px 16px;color:var(--ink-muted);">
          <p style="font-family:var(--font-serif);font-size:1.45rem;color:var(--ink);margin-bottom:8px;">Your bag is currently empty</p>
          <p style="font-size:0.9rem;margin-bottom:22px;">Explore wild-harvested Sanaag frankincense, small-batch xawaash, silk diracs, and handwoven crafts.</p>
          <a href="shop.html" class="btn btn-dark btn-sm">Explore Collection</a>
        </div>
      `;
      footerEl.innerHTML = "";
      return;
    }

    itemsEl.innerHTML = state.cart
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${escapeHtml(item.name)}" width="72" height="72">
        <div>
          <div class="cart-item-title">${escapeHtml(item.name)}</div>
          <div class="cart-item-meta">${escapeHtml(item.variant)} · ${formatMoney(item.priceEUR)}</div>
          <div class="cart-item-controls">
            <div class="cart-mini-qty">
              <button type="button" data-qty-minus="${escapeAttr(item.key)}" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-plus="${escapeAttr(item.key)}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-link" data-remove-key="${escapeAttr(item.key)}">Remove</button>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    const remaining = Math.max(0, STORE.freeShippingThresholdEUR - (subtotalEUR - discountEUR));
    const meterText =
      remaining > 0
        ? `Add <strong>${formatMoney(remaining)}</strong> more for complimentary EU &amp; international shipping.`
        : `<strong>Complimentary tracked shipping unlocked.</strong>`;

    footerEl.innerHTML = `
      <div class="shipping-meter">${meterText}</div>
      <div class="summary-row"><span>Subtotal</span><span>${formatMoney(subtotalEUR)}</span></div>
      ${discountEUR > 0 ? `<div class="summary-row" style="color:var(--olive);"><span>Promo (${escapeHtml(state.promoCode)})</span><span>−${formatMoney(discountEUR)}</span></div>` : ""}
      <div class="summary-row"><span>Tracked Shipping</span><span>${shippingEUR === 0 ? "Free" : formatMoney(shippingEUR)}</span></div>
      <div class="summary-row total"><span>Estimated Total</span><span>${formatMoney(totalEUR)}</span></div>
      <button type="button" class="btn btn-primary" id="open-checkout-btn" style="width:100%;">Proceed to Checkout</button>
    `;

    itemsEl.querySelectorAll("[data-qty-minus]").forEach((btn) =>
      btn.addEventListener("click", () => updateQty(btn.getAttribute("data-qty-minus"), -1))
    );
    itemsEl.querySelectorAll("[data-qty-plus]").forEach((btn) =>
      btn.addEventListener("click", () => updateQty(btn.getAttribute("data-qty-plus"), 1))
    );
    itemsEl.querySelectorAll("[data-remove-key]").forEach((btn) =>
      btn.addEventListener("click", () => removeItem(btn.getAttribute("data-remove-key")))
    );
    document.getElementById("open-checkout-btn").addEventListener("click", openCheckout);
  }

  function renderCheckoutForm() {
    const content = document.getElementById("checkout-content");
    const { subtotalEUR, discountEUR, shippingEUR, totalEUR, itemCount } = getTotals();

    content.innerHTML = `
      <p style="font-size:0.88rem;color:var(--ink-muted);margin-bottom:18px;">
        ${itemCount} item${itemCount === 1 ? "" : "s"} · Total <strong>${formatMoney(totalEUR)}</strong>
        ${shippingEUR === 0 ? "(Free tracked shipping)" : `(Includes ${formatMoney(shippingEUR)} shipping)`}
      </p>
      <form id="checkout-form" class="form-grid">
        <div class="form-row-2">
          <div class="field-group">
            <label for="co-name">Full Name</label>
            <input id="co-name" class="input-field" required placeholder="Amina Hassan">
          </div>
          <div class="field-group">
            <label for="co-email">Email Address</label>
            <input id="co-email" type="email" class="input-field" required placeholder="you@example.com">
          </div>
        </div>
        <div class="field-group">
          <label for="co-address">Street Address</label>
          <input id="co-address" class="input-field" required placeholder="Friedrichstraße 42">
        </div>
        <div class="form-row-2">
          <div class="field-group">
            <label for="co-city">City &amp; Postal Code</label>
            <input id="co-city" class="input-field" required placeholder="10117 Berlin">
          </div>
          <div class="field-group">
            <label for="co-country">Destination</label>
            <select id="co-country" class="select-field">
              <option value="DE">Germany (EU — 2–4 business days)</option>
              <option value="EU">European Union (3–5 business days)</option>
              <option value="UK">United Kingdom (3–6 business days)</option>
              <option value="US">United States &amp; Canada (5–8 business days)</option>
              <option value="GLOBAL">International Express (6–10 business days)</option>
            </select>
          </div>
        </div>
        <div style="display:flex;gap:8px;align-items:flex-end;">
          <div class="field-group" style="flex:1;">
            <label for="co-promo">Promo Code (Try HIBO10)</label>
            <input id="co-promo" class="input-field" value="${escapeAttr(state.promoCode)}" placeholder="HIBO10">
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="apply-promo-btn" style="height:42px;">Apply</button>
        </div>
        <div style="background:var(--bg-alt);padding:14px;border-radius:var(--radius-sm);font-size:0.86rem;">
          <div class="summary-row"><span>Subtotal</span><span>${formatMoney(subtotalEUR)}</span></div>
          ${discountEUR > 0 ? `<div class="summary-row" style="color:var(--olive);"><span>Promo (${escapeHtml(state.promoCode)})</span><span>−${formatMoney(discountEUR)}</span></div>` : ""}
          <div class="summary-row"><span>Tracked Shipping</span><span>${shippingEUR === 0 ? "Free" : formatMoney(shippingEUR)}</span></div>
          <div class="summary-row total" style="margin-bottom:0;"><span>Order Total</span><span>${formatMoney(totalEUR)}</span></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Submit Order Inquiry · ${formatMoney(totalEUR)}</button>
        <p style="font-size:0.76rem;color:var(--ink-subtle);margin:0;text-align:center;">
          Order confirmations and secure payment links are dispatched directly from ${STORE.email}.
        </p>
      </form>
    `;

    document.getElementById("apply-promo-btn").addEventListener("click", () => {
      const code = document.getElementById("co-promo").value.trim().toUpperCase();
      if ((code === "HIBO10" || code === "HIBO10")) {
        state.promoCode = "HIBO10";
        state.promoDiscount = 0.1;
        renderCart();
        renderCheckoutForm();
        showToast("Promo code HIBO10 applied (10% off)");
      } else {
        showToast("Invalid promo code — try HIBO10");
      }
    });

    document.getElementById("checkout-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("co-name").value.trim();
      const email = document.getElementById("co-email").value.trim();
      const orderRef = "SCS-" + Math.floor(100000 + Math.random() * 900000);
      const totals = getTotals();

      state.cart = [];
      state.promoCode = "";
      state.promoDiscount = 0;
      saveCart();
      renderCart();

      content.innerHTML = `
        <div style="text-align:center;padding:18px 8px;">
          <span class="eyebrow">Order Received</span>
          <h3 style="font-size:2rem;margin-bottom:10px;">Mahadsanid, ${escapeHtml(name)}</h3>
          <p style="color:var(--ink-muted);font-size:0.94rem;margin-bottom:20px;">
            Your order reference is <strong>${orderRef}</strong> (${formatMoney(totals.totalEUR)}).
            We have prepared your invoice summary for <strong>${escapeHtml(email)}</strong> and will follow up with tracked dispatch details from <strong>${STORE.email}</strong>.
          </p>
          <button type="button" class="btn btn-dark" id="done-order-btn">Continue Exploring</button>
        </div>
      `;
      document.getElementById("done-order-btn").addEventListener("click", closeAllOverlays);
    });
  }

  function loc(p) {
    return window.HIBO_I18N ? window.HIBO_I18N.localizeProduct(p) : p;
  }

  function tr(key, vars, fallback) {
    if (window.HIBO_I18N) {
      const val = window.HIBO_I18N.t(key, vars);
      if (val) return val;
    }
    return fallback;
  }

  /* ---- Dynamic Product Card Renderer ---- */
  function productCardHTML(rawProduct) {
    const product = loc(rawProduct);
    return `
      <article class="product-card" data-product-id="${product.id}">
        <a href="product.html?id=${product.id}" class="product-media">
          <picture>
            <source srcset="${product.image}" type="image/webp">
            <img src="${product.fallback}" alt="${escapeAttr(product.name)}" loading="lazy" width="500" height="500">
          </picture>
          ${product.badge ? `<span class="product-tag">${escapeHtml(product.badge)}</span>` : ""}
        </a>
        <div class="product-body">
          <span class="product-cat">${escapeHtml(product.category)}</span>
          <h3 class="product-title"><a href="product.html?id=${product.id}">${escapeHtml(product.name)}</a></h3>
          <p class="product-short">${escapeHtml(product.shortDesc)}</p>
          <div class="product-footer">
            <div class="product-price" data-price-eur="${product.priceEUR}">
              <span class="price-val">${formatMoney(product.priceEUR)}</span>
              <span class="unit">${escapeHtml(product.unit)}</span>
            </div>
            <button type="button" class="btn btn-dark btn-sm" data-add-to-cart="${product.id}">${escapeHtml(tr("shop.addToBag", null, "Add to Bag"))}</button>
          </div>
        </div>
      </article>
    `;
  }

  function bindAddButtons(root = document) {
    root.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
      if (btn._scsBound) return;
      btn._scsBound = true;
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-add-to-cart");
        addToCart(id, 0, 1);
      });
    });
  }

  function refreshVisiblePrices() {
    document.querySelectorAll("[data-price-eur]").forEach((el) => {
      const eur = parseFloat(el.getAttribute("data-price-eur"));
      if (!Number.isNaN(eur)) {
        const valSpan = el.querySelector(".price-val");
        if (valSpan) valSpan.textContent = formatMoney(eur);
        else el.textContent = formatMoney(eur);
      }
    });
    renderCart();
  }

  /* ---- Shop Page Interactive Catalog ---- */
  function initShopPage() {
    const grid = document.getElementById("shop-product-grid");
    if (!grid) return;

    const searchInput = document.getElementById("shop-search");
    const sortSelect = document.getElementById("shop-sort");
    const countLabel = document.getElementById("shop-result-count");
    const tabs = document.querySelectorAll("[data-category-filter]");

    const params = new URLSearchParams(window.location.search);
    let activeCat = params.get("category") || "all";

    tabs.forEach((t) => {
      const cat = t.getAttribute("data-category-filter");
      t.classList.toggle("active", cat === activeCat);
      t.addEventListener("click", () => {
        activeCat = cat;
        tabs.forEach((btn) => btn.classList.toggle("active", btn === t));
        renderShop();
      });
    });

    function renderShop() {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const sort = sortSelect ? sortSelect.value : "featured";

      let items = STORE.products.filter((raw) => {
        const p = loc(raw);
        const catOk = activeCat === "all" || raw.categorySlug === activeCat;
        const textOk =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          raw.name.toLowerCase().includes(q);
        return catOk && textOk;
      });

      if (sort === "price-asc") items = [...items].sort((a, b) => a.priceEUR - b.priceEUR);
      if (sort === "price-desc") items = [...items].sort((a, b) => b.priceEUR - a.priceEUR);
      if (sort === "name") items = [...items].sort((a, b) => loc(a).name.localeCompare(loc(b).name));

      if (countLabel) {
        countLabel.textContent = tr("shop.showing", { n: items.length, total: STORE.products.length }, `Showing ${items.length} of ${STORE.products.length} curated pieces`);
      }

      if (items.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px 16px;color:var(--ink-muted);">No items matched your filter. Try clearing your search or selecting All Collections.</div>`;
        return;
      }

      grid.innerHTML = items.map(productCardHTML).join("");
      bindAddButtons(grid);
    }

    if (searchInput) searchInput.addEventListener("input", renderShop);
    if (sortSelect) sortSelect.addEventListener("change", renderShop);
    window.addEventListener("hibo:langchange", renderShop);
    renderShop();
  }

  /* ---- Product Detail Page ---- */
  function initProductDetailPage() {
    const root = document.getElementById("product-detail-root");
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const product = getProductById(params.get("id") || "frankincense");
    let selectedVariantIdx = 0;
    let qty = 1;

    document.title = `${product.name} — ${STORE.brand}`;
    const crumb = document.getElementById("product-breadcrumb-title");
    if (crumb) crumb.textContent = product.name;

    function renderDetail() {
      const v = product.variants[selectedVariantIdx] || product.variants[0];
      root.innerHTML = `
        <div class="product-detail-grid">
          <div class="product-detail-media">
            <picture>
              <source srcset="${product.image}" type="image/webp">
              <img src="${product.fallback}" alt="${escapeAttr(product.name)}" width="800" height="800">
            </picture>
          </div>
          <div>
            <span class="eyebrow">${escapeHtml(product.category)}</span>
            <h1>${escapeHtml(product.name)}</h1>
            <div style="font-size:1.55rem;font-weight:600;margin-bottom:18px;" data-price-eur="${v.priceEUR}">${formatMoney(v.priceEUR)}</div>
            <p class="lead" style="margin-bottom:24px;">${escapeHtml(product.description)}</p>

            <div class="variant-group">
              <span class="variant-label">Select Option</span>
              <div class="variant-options">
                ${product.variants
                  .map(
                    (opt, idx) => `
                  <button type="button" class="variant-btn ${idx === selectedVariantIdx ? "active" : ""}" data-variant-idx="${idx}">
                    ${escapeHtml(opt.label)} — ${formatMoney(opt.priceEUR)}
                  </button>
                `
                  )
                  .join("")}
              </div>
            </div>

            <div class="qty-row">
              <div class="qty-stepper" aria-label="Quantity">
                <button type="button" id="pd-qty-minus" aria-label="Decrease quantity">−</button>
                <span id="pd-qty-val">${qty}</span>
                <button type="button" id="pd-qty-plus" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="btn btn-primary" id="pd-add-btn" style="flex:1;min-width:210px;">
                Add to Bag · ${formatMoney(v.priceEUR * qty)}
              </button>
            </div>

            <p style="font-size:0.84rem;color:var(--ink-muted);margin-bottom:8px;">
              Complimentary tracked EU &amp; international shipping on orders over ${formatMoney(STORE.freeShippingThresholdEUR)}.
            </p>

            <table class="specs-table" aria-label="Product provenance and specifications">
              <tbody>
                ${Object.entries(product.specs)
                  .map(([k, val]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(val)}</td></tr>`)
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;

      root.querySelectorAll("[data-variant-idx]").forEach((btn) =>
        btn.addEventListener("click", () => {
          selectedVariantIdx = parseInt(btn.getAttribute("data-variant-idx"), 10);
          renderDetail();
        })
      );
      document.getElementById("pd-qty-minus").addEventListener("click", () => {
        qty = Math.max(1, qty - 1);
        renderDetail();
      });
      document.getElementById("pd-qty-plus").addEventListener("click", () => {
        qty = Math.min(20, qty + 1);
        renderDetail();
      });
      document.getElementById("pd-add-btn").addEventListener("click", () => {
        addToCart(product.id, selectedVariantIdx, qty);
        openCart();
      });
    }

    renderDetail();

    const relatedGrid = document.getElementById("related-products-grid");
    if (relatedGrid) {
      const related = STORE.products.filter((p) => p.id !== product.id).slice(0, 4);
      relatedGrid.innerHTML = related.map(productCardHTML).join("");
      bindAddButtons(relatedGrid);
    }
  }

  /* ---- Newsletter & Contact Forms ---- */
  function initForms() {
    document.querySelectorAll("[data-newsletter-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = form.querySelector("input[type='email']");
        if (emailInput && emailInput.value.trim()) {
          showToast("Welcome to Hibo Online Shop — check your inbox for 10% off (HIBO10).");
          emailInput.value = "";
        }
      });
    });

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const statusEl = document.getElementById("contact-status");
        const name = contactForm.querySelector("#contact-name").value.trim();
        if (statusEl) {
          statusEl.textContent = `Thank you, ${name}. Your message has been recorded — our team responds within 24 hours from ${STORE.email}.`;
          statusEl.style.display = "block";
        }
        contactForm.reset();
        showToast("Message sent successfully");
      });
    }
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function escapeAttr(str) {
    return escapeHtml(str);
  }

  /* ---- Boot ---- */
  document.addEventListener("DOMContentLoaded", () => {
    mountOverlays();

    // Header scroll shadow
    const header = document.querySelector(".site-header");
    if (header) {
      window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 12), { passive: true });
    }

    // Mobile menu toggle
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileNav = document.getElementById("mobile-nav");
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    // Cart button
    document.querySelectorAll("[data-open-cart]").forEach((btn) => btn.addEventListener("click", openCart));

    // Currency selector
    document.querySelectorAll("[data-currency-select]").forEach((sel) => {
      sel.value = state.currency;
      sel.addEventListener("change", (e) => {
        state.currency = e.target.value;
        try {
          localStorage.setItem(CURRENCY_KEY, state.currency);
        } catch (_) {}
        document.querySelectorAll("[data-currency-select]").forEach((s) => (s.value = state.currency));
        refreshVisiblePrices();
        initProductDetailPage();
      });
    });

    bindAddButtons(document);
    renderCart();
    initHomeFilter();
    initShopPage();
    initProductDetailPage();
    initForms();
    initScrollReveal();
    if (state.currency !== "EUR") refreshVisiblePrices();
  });

  function initHomeFilter() {
    const grid = document.getElementById("home-product-grid");
    const buttons = document.querySelectorAll("[data-home-filter]");
    if (!grid || !buttons.length) return;
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const slug = btn.getAttribute("data-home-filter");
        buttons.forEach((b) => b.classList.toggle("active", b === btn));
        grid.querySelectorAll(".product-card").forEach((card) => {
          const addBtn = card.querySelector("[data-add-to-cart]");
          const id = addBtn ? addBtn.getAttribute("data-add-to-cart") : "";
          const prod = STORE.products.find((p) => p.id === id);
          const show = slug === "all" || (prod && prod.categorySlug === slug);
          card.style.display = show ? "" : "none";
        });
      });
    });
  }

  function initScrollReveal() {
    if (!("IntersectionObserver" in window)) return;
    const targets = document.querySelectorAll(".section-header, .editorial-split, .bento-collections .category-card, .review-card, .newsletter-box");
    targets.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    targets.forEach((el) => io.observe(el));
  }
})();
