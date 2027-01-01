// ============================================================================
// SULTAN BURGER — Interaktiv Link-in-Bio Ilova Logikasi
// 58 ta alohida mahsulot kartochkasi, o'lcham variantlari va chegirmalar
// ============================================================================

(function () {
  const brand = window.BRAND_DATA;
  const heroSlides = window.HERO_SLIDES;
  const storyCats = window.STORY_CATEGORIES;
  const categories = window.MENU_CATEGORIES;
  const menuItems = window.MENU_ITEMS;

  // State
  let activeSlide = 0;
  let slideTimer = null;
  let isCarouselPaused = false;
  let activeCategory = "all";
  let searchQuery = "";
  let currentModalItemId = null;
  let currentVariantIndex = 0;
  let cart = loadCart();

  // Helpers
  const fmtPrice = (num) => num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
  const $ = (sel) => document.querySelector(sel);

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem("sultan_burger_cart_v2") || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    localStorage.setItem("sultan_burger_cart_v2", JSON.stringify(cart));
  }

  let toastTimeout = null;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.classList.remove("is-show"), 1900);
  }

  // ==================== HERO STORY BARS + CAROUSEL ====================
  function renderHero() {
    const barsEl = $("#story-bars");
    const trackEl = $("#hero-track");
    const dotsEl = $("#hero-dots");

    barsEl.innerHTML = heroSlides
      .map((_, i) => `<div class="story-bar-track" data-bar="${i}"><div class="story-bar-fill"></div></div>`)
      .join("");

    trackEl.innerHTML = heroSlides
      .map(
        (s, i) => `
      <article class="hero-card" data-slide="${i}" data-category="${s.category}" role="group" aria-label="${s.title}">
        <span class="hero-card-crown">👑 ${s.tag}</span>
        <img src="${s.image}" alt="${s.title}" />
      </article>`
      )
      .join("");

    dotsEl.innerHTML = heroSlides
      .map(
        (s, i) =>
          `<button type="button" class="hero-dot" data-dot="${i}" role="tab" aria-label="${s.title}"></button>`
      )
      .join("");

    trackEl.addEventListener("click", (e) => {
      const card = e.target.closest(".hero-card");
      if (!card) return;
      const idx = Number(card.dataset.slide);
      if (idx === activeSlide) {
        const slide = heroSlides[idx];
        const found = menuItems.find((m) => m.id === slide.id);
        if (found) openItemModal(found.id);
        else openMenuView(slide.category);
      } else {
        goToSlide(idx);
      }
    });

    dotsEl.addEventListener("click", (e) => {
      const dot = e.target.closest(".hero-dot");
      if (dot) goToSlide(Number(dot.dataset.dot));
    });

    $("#hero-prev").addEventListener("click", () => goToSlide(activeSlide - 1));
    $("#hero-next").addEventListener("click", () => goToSlide(activeSlide + 1));

    const stage = $("#hero-carousel");
    let startX = 0;
    let swiping = false;

    stage.addEventListener(
      "touchstart",
      (e) => {
        startX = e.touches[0].clientX;
        swiping = true;
        setCarouselPaused(true);
      },
      { passive: true }
    );

    stage.addEventListener(
      "touchend",
      (e) => {
        if (!swiping) return;
        const dx = e.changedTouches[0].clientX - startX;
        swiping = false;
        setCarouselPaused(false);
        if (Math.abs(dx) > 42) {
          goToSlide(dx < 0 ? activeSlide + 1 : activeSlide - 1);
        }
      },
      { passive: true }
    );

    stage.addEventListener("mouseenter", () => setCarouselPaused(true));
    stage.addEventListener("mouseleave", () => setCarouselPaused(false));

    updateHeroClasses();
    restartSlideTimer();
  }

  function updateHeroClasses() {
    const total = heroSlides.length;
    const prevIdx = (activeSlide - 1 + total) % total;
    const nextIdx = (activeSlide + 1) % total;

    document.querySelectorAll(".hero-card").forEach((card, i) => {
      card.classList.remove("is-active", "is-prev", "is-next");
      if (i === activeSlide) card.classList.add("is-active");
      else if (i === prevIdx) card.classList.add("is-prev");
      else if (i === nextIdx) card.classList.add("is-next");
    });

    document.querySelectorAll(".hero-dot").forEach((dot, i) => {
      dot.classList.toggle("is-active", i === activeSlide);
    });

    document.querySelectorAll(".story-bar-track").forEach((bar, i) => {
      bar.classList.remove("is-active", "is-done");
      if (i < activeSlide) bar.classList.add("is-done");
      else if (i === activeSlide) {
        void bar.offsetWidth;
        bar.classList.add("is-active");
      }
    });

    const current = heroSlides[activeSlide];
    $("#hero-title").textContent = current.title;
    $("#hero-price").textContent = fmtPrice(current.price) + (current.priceSuffix || "");
    $("#hero-tag").textContent = current.tag;
    $("#hero-subtitle").textContent = current.subtitle;
  }

  function goToSlide(index) {
    const total = heroSlides.length;
    activeSlide = (index + total) % total;
    updateHeroClasses();
    restartSlideTimer();
  }

  function restartSlideTimer() {
    clearInterval(slideTimer);
    if (isCarouselPaused) return;
    slideTimer = setInterval(() => {
      const homeVisible = !$("#view-home").hidden;
      if (homeVisible && document.visibilityState === "visible") {
        goToSlide(activeSlide + 1);
      }
    }, 5000);
  }

  function setCarouselPaused(paused) {
    isCarouselPaused = paused;
    $("#story-bars").classList.toggle("carousel-paused", paused);
    if (paused) clearInterval(slideTimer);
    else restartSlideTimer();
  }

  // ==================== STORY CATEGORIES & HOME SECTIONS ====================
  function renderStoryCategories() {
    $("#story-cats").innerHTML = storyCats
      .map(
        (c) => `
      <button type="button" class="story-cat" data-open-menu="${c.filter || c.id}">
        <span class="story-ring ${c.ring === "fire" ? "story-ring--fire" : ""}">
          <img src="${c.image}" alt="${c.label}" />
        </span>
        <span>${c.label}</span>
      </button>`
      )
      .join("");
  }

  function renderHomeCardSections() {
    const hitIds = ["sultan-burger", "big-mag", "sultan-pitsa", "horse-burger"];
    const hits = hitIds.map((id) => menuItems.find((m) => m.id === id)).filter(Boolean);
    $("#hit-grid").innerHTML = hits.map(createFoodCardHTML).join("");

    const lunchboxes = menuItems.filter((m) => m.category === "lunchbox");
    $("#home-lunchbox-grid").innerHTML = lunchboxes.map(createFoodCardHTML).join("");

    const desserts = menuItems.filter((m) => m.category === "dessert");
    $("#home-dessert-grid").innerHTML = desserts.map(createFoodCardHTML).join("");
  }

  function renderBranches() {
    $("#branch-list").innerHTML = brand.branches
      .map(
        (b) => `
      <div class="branch-card">
        <div class="branch-info">
          <div class="branch-name">${b.name}</div>
          <div class="branch-addr">📍 ${b.address}</div>
          <div class="branch-meta">🕐 ${b.hours} · ${b.deliveryNote}</div>
        </div>
        <div class="branch-actions">
          <a href="${b.mapUrl}" target="_blank" rel="noopener noreferrer" class="circle-action" aria-label="${b.name} xaritada">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          </a>
          <a href="${b.phoneHref}" class="circle-action circle-action--call" aria-label="${b.name} ga qo'ng'iroq">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </a>
        </div>
      </div>`
      )
      .join("");

    const phoneButtonsHTML = brand.branches
      .map(
        (b, i) => `
      <a href="${b.phoneHref}" class="phone-cta ${i > 0 ? "phone-cta--secondary" : ""}">
        <span class="phone-cta-left">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          <span>${b.phoneDisplay}</span>
        </span>
        <span class="phone-cta-branch">${b.name.replace(" filiali", "")}</span>
      </a>`
      )
      .join("");

    $("#order-phones").innerHTML = phoneButtonsHTML;
    $("#call-branch-list").innerHTML = phoneButtonsHTML;
    $("#cart-call-actions").innerHTML = phoneButtonsHTML;
  }

  function updateFridayPromo() {
    if (new Date().getDay() === 5) {
      $("#promo-badge").textContent = "🔥 BUGUN 2+1 AKSIYA!";
    }
  }

  // ==================== CATALOG VIEW ====================
  function createFoodCardHTML(item) {
    const badgeHTML = item.badge
      ? `<span class="food-badge ${item.badgeType === "fire" ? "food-badge--fire" : ""}">${item.badge}</span>`
      : "";

    const hasVariants = Array.isArray(item.variants) && item.variants.length > 0;
    const minPrice = hasVariants ? Math.min(...item.variants.map((v) => v.price)) : item.price;

    const variantsHTML = hasVariants
      ? `<div class="food-variants-hint">${item.variants.map((v) => `<span class="mini-size-chip">${v.label}</span>`).join("")}</div>`
      : "";

    const oldPriceHTML = item.oldPrice
      ? `<span class="food-old-price">${fmtPrice(item.oldPrice)}</span>`
      : "";

    const priceLabel = hasVariants ? `${fmtPrice(minPrice).replace(" so'm", "")} so'm dan` : fmtPrice(item.price);

    return `
      <article class="food-card">
        <div class="food-img-wrap" data-item-detail="${item.id}">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          ${badgeHTML}
        </div>
        <div class="food-body">
          <h3 class="food-name" data-item-detail="${item.id}">${item.name}</h3>
          <span class="food-weight">${item.meta || ""}</span>
          ${variantsHTML}
          <div class="food-foot">
            <div class="food-price-col">
              ${oldPriceHTML}
              <span class="food-price">${priceLabel}</span>
            </div>
            <button type="button" class="quick-add" data-add-id="${item.id}" aria-label="${item.name} savatga qo'shish">+</button>
          </div>
        </div>
      </article>`;
  }

  function renderCategoryPills() {
    $("#cat-pills").innerHTML = categories
      .map(
        (c) => `
      <button type="button" class="cat-pill ${c.id === activeCategory ? "is-active" : ""}" data-cat="${c.id}">
        ${c.label}
      </button>`
      )
      .join("");
  }

  function renderCatalogItems() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = menuItems.filter((m) => {
      const catOk = activeCategory === "all" || m.category === activeCategory;
      const qOk =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        (m.meta && m.meta.toLowerCase().includes(q));
      return catOk && qOk;
    });

    $("#catalog-count").textContent = `${filtered.length} ta taom`;
    const groupsWrap = $("#catalog-groups");
    const empty = $("#empty-state");

    if (filtered.length === 0) {
      groupsWrap.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;

    // Show clean category-grouped individual product cards when viewing All
    if (activeCategory === "all" && !q) {
      groupsWrap.innerHTML = categories
        .filter((c) => c.id !== "all")
        .map((c) => {
          const items = filtered.filter((m) => m.category === c.id);
          if (items.length === 0) return "";
          return `
            <section class="catalog-group" aria-label="${c.label}">
              <div class="catalog-group-head">
                <h2 class="catalog-group-title">${c.label}</h2>
                <span class="catalog-group-count">${items.length} ta</span>
              </div>
              <div class="catalog-grid">
                ${items.map(createFoodCardHTML).join("")}
              </div>
            </section>`;
        })
        .join("");
    } else {
      groupsWrap.innerHTML = `<div class="catalog-grid">${filtered.map(createFoodCardHTML).join("")}</div>`;
    }
  }

  function openMenuView(category = "all") {
    activeCategory = category || "all";
    $("#view-home").hidden = true;
    $("#view-menu").hidden = false;
    $("#bnav-home").classList.remove("is-active");
    $("#bnav-menu").classList.add("is-active");
    renderCategoryPills();
    renderCatalogItems();
    window.scrollTo({ top: 0, behavior: "instant" });
    history.replaceState(null, "", "#menu");
  }

  function openHomeView() {
    $("#view-menu").hidden = true;
    $("#view-home").hidden = false;
    $("#bnav-menu").classList.remove("is-active");
    $("#bnav-home").classList.add("is-active");
    window.scrollTo({ top: 0, behavior: "instant" });
    history.replaceState(null, "", "#home");
  }

  // ==================== MODALS & SHEETS LIGHTBOX ====================
  function openModal(id) {
    $("#" + id).hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    $("#" + id).hidden = true;
    document.body.style.overflow = "";
  }

  function openItemModal(itemId) {
    const item = menuItems.find((m) => m.id === itemId);
    if (!item) return;
    currentModalItemId = item.id;
    currentVariantIndex = 0;

    $("#modal-item-img").src = item.image;
    $("#modal-item-img").alt = item.name;
    $("#modal-item-name").textContent = item.name;
    $("#modal-item-weight").textContent = item.meta || "";
    $("#modal-item-desc").textContent = item.description;

    const badge = $("#modal-item-badge");
    if (item.badge) {
      badge.textContent = item.badge;
      badge.className = "food-badge" + (item.badgeType === "fire" ? " food-badge--fire" : "");
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }

    const oldPriceEl = $("#modal-item-old-price");
    if (item.oldPrice) {
      oldPriceEl.textContent = fmtPrice(item.oldPrice);
      oldPriceEl.hidden = false;
    } else {
      oldPriceEl.hidden = true;
    }

    const variantsWrap = $("#modal-variants");
    const chipsEl = $("#modal-variant-chips");
    if (Array.isArray(item.variants) && item.variants.length > 0) {
      variantsWrap.hidden = false;
      chipsEl.innerHTML = item.variants
        .map(
          (v, idx) => `
        <button type="button" class="variant-chip ${idx === 0 ? "is-active" : ""}" data-variant-idx="${idx}">
          <strong>${v.label}</strong>
          <span>${fmtPrice(v.price)}</span>
        </button>`
        )
        .join("");
      $("#modal-item-price").textContent = fmtPrice(item.variants[0].price);
    } else {
      variantsWrap.hidden = true;
      chipsEl.innerHTML = "";
      $("#modal-item-price").textContent = fmtPrice(item.price);
    }

    openModal("item-modal");
  }

  // ==================== CART (WITH VARIANT KEYS) ====================
  function addToCart(itemId, variantIndex = null) {
    const item = menuItems.find((m) => m.id === itemId);
    if (!item) return;

    const hasVariants = Array.isArray(item.variants) && item.variants.length > 0;
    const chosenVariant = hasVariants ? item.variants[variantIndex ?? 0] : null;
    const key = chosenVariant ? `${item.id}::${chosenVariant.label}` : item.id;
    const price = chosenVariant ? chosenVariant.price : item.price;
    const label = chosenVariant ? `${item.name} (${chosenVariant.label})` : item.name;

    const existing = cart.find((c) => c.key === key);
    if (existing) existing.qty += 1;
    else cart.push({ key, id: item.id, variant: chosenVariant ? chosenVariant.label : null, price, qty: 1 });

    saveCart();
    updateCartBadges();
    showToast(`✓ ${label} savatga qo'shildi`);
  }

  function changeCartQty(key, delta) {
    const idx = cart.findIndex((c) => c.key === key);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveCart();
    updateCartBadges();
    renderCart();
  }

  function updateCartBadges() {
    const totalQty = cart.reduce((sum, c) => sum + c.qty, 0);
    [$("#header-cart-badge"), $("#bnav-cart-badge")].forEach((b) => {
      b.textContent = totalQty;
      b.hidden = totalQty === 0;
    });
  }

  function renderCart() {
    const listEl = $("#cart-list");
    const summaryEl = $("#cart-summary");

    if (cart.length === 0) {
      listEl.innerHTML = `<div class="cart-empty">Savatingiz hozircha bo'sh.<br/>Menyudan mazali taomlarni tanlang!</div>`;
      summaryEl.hidden = true;
      return;
    }

    summaryEl.hidden = false;
    let total = 0;

    listEl.innerHTML = cart
      .map((entry) => {
        const item = menuItems.find((m) => m.id === entry.id);
        if (!item) return "";
        const sub = entry.price * entry.qty;
        total += sub;
        const displayName = entry.variant ? `${item.name} (${entry.variant})` : item.name;
        return `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div class="cart-item-info">
            <div class="cart-item-name">${displayName}</div>
            <div class="cart-item-price">${fmtPrice(sub)}</div>
          </div>
          <div class="qty-control">
            <button type="button" class="qty-btn" data-qty-key="${entry.key}" data-delta="-1" aria-label="Kamaytirish">−</button>
            <span>${entry.qty}</span>
            <button type="button" class="qty-btn" data-qty-key="${entry.key}" data-delta="1" aria-label="Oshirish">+</button>
          </div>
        </div>`;
      })
      .join("");

    $("#cart-total").textContent = fmtPrice(total);
  }

  // ==================== GLOBAL EVENT DELEGATION ====================
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const openMenuBtn = e.target.closest("[data-open-menu]");
      if (openMenuBtn) {
        openMenuView(openMenuBtn.dataset.openMenu);
        return;
      }

      const variantChip = e.target.closest("[data-variant-idx]");
      if (variantChip) {
        const item = menuItems.find((m) => m.id === currentModalItemId);
        if (!item || !item.variants) return;
        currentVariantIndex = Number(variantChip.dataset.variantIdx);
        document.querySelectorAll(".variant-chip").forEach((el, idx) => {
          el.classList.toggle("is-active", idx === currentVariantIndex);
        });
        $("#modal-item-price").textContent = fmtPrice(item.variants[currentVariantIndex].price);
        return;
      }

      const navBtn = e.target.closest("[data-nav]");
      if (navBtn) {
        if (navBtn.dataset.nav === "home") openHomeView();
        else openMenuView(activeCategory);
        return;
      }

      if (e.target.closest("[data-open-call]")) {
        openModal("call-modal");
        return;
      }

      if (e.target.closest("[data-open-cart]") || e.target.closest("#catalog-cart-btn")) {
        renderCart();
        openModal("cart-modal");
        return;
      }

      const closeBtn = e.target.closest("[data-close-modal]");
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }

      if (e.target.classList.contains("sheet-backdrop")) {
        closeModal(e.target.id);
        return;
      }

      const addBtn = e.target.closest("[data-add-id]");
      if (addBtn) {
        const item = menuItems.find((m) => m.id === addBtn.dataset.addId);
        if (item && Array.isArray(item.variants) && item.variants.length > 0) {
          openItemModal(item.id);
        } else {
          addToCart(addBtn.dataset.addId);
        }
        return;
      }

      const detailTrigger = e.target.closest("[data-item-detail]");
      if (detailTrigger) {
        openItemModal(detailTrigger.dataset.itemDetail);
        return;
      }

      const catPill = e.target.closest("[data-cat]");
      if (catPill) {
        activeCategory = catPill.dataset.cat;
        renderCategoryPills();
        renderCatalogItems();
        return;
      }

      const qtyBtn = e.target.closest("[data-qty-key]");
      if (qtyBtn) {
        changeCartQty(qtyBtn.dataset.qtyKey, Number(qtyBtn.dataset.delta));
        return;
      }
    });

    $("#back-home-btn").addEventListener("click", openHomeView);

    $("#modal-add-btn").addEventListener("click", () => {
      if (currentModalItemId) {
        addToCart(currentModalItemId, currentVariantIndex);
        closeModal("item-modal");
      }
    });

    $("#clear-cart-btn").addEventListener("click", () => {
      cart = [];
      saveCart();
      updateCartBadges();
      renderCart();
      showToast("Savat tozalandi");
    });

    $("#menu-search").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderCatalogItems();
    });

    $("#reset-filter-btn").addEventListener("click", () => {
      searchQuery = "";
      $("#menu-search").value = "";
      activeCategory = "all";
      renderCategoryPills();
      renderCatalogItems();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        ["item-modal", "cart-modal", "call-modal"].forEach((id) => {
          if (!$("#" + id).hidden) closeModal(id);
        });
      }
    });
  }

  // ==================== INIT ====================
  function init() {
    renderHero();
    renderStoryCategories();
    renderHomeCardSections();
    renderBranches();
    updateFridayPromo();
    updateCartBadges();
    bindEvents();

    if (location.hash === "#menu") {
      openMenuView("all");
    }
  }

  init();
})();
