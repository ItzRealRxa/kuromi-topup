/* ==========================================================================
   Kuromi Topup — ROS RYO Single-Game Storefront (Pure Vanilla JavaScript)
   ========================================================================== */

(() => {
  'use strict';

  const PROMO_CODES = {
    KUROMI10: { rate: 0.1, label: '10% OFF (KUROMI10)' },
    WELCOME5: { rate: 0.05, label: '5% OFF (WELCOME5)' },
  };

  const PAYMENT_METHODS = [
    {
      id: 'khqr',
      name: 'KHQR / QR Pay',
      subtitle: 'ABA, ACLEDA, Wing & Bakong',
      icon: '📱',
      feeRate: 0,
      feeText: '0% Fee',
    },
  ];

  const GAME = {
    id: 'rosryo',
    name: 'ROS RYO',
    short: 'ROS',
    publisher: 'ROS RYO Official',
    gradient: 'linear-gradient(135deg, #9d4edd, #ff4da6)',
    currency: 'Diamonds & Bundles',
    helpText: 'Enter your ROS RYO Player ID and In-Game Name accurately for instant delivery.',
    fields: [
      {
        key: 'playerId',
        label: 'ROS RYO Player ID *',
        type: 'text',
        placeholder: 'e.g. 10482951',
        required: true,
        pattern: /^[A-Za-z0-9_-]{3,24}$/,
        errorMsg: 'Player ID must be 3–24 characters (letters, numbers, _ or -).',
      },
      {
        key: 'username',
        label: 'In-Game Name *',
        type: 'text',
        placeholder: 'e.g. KuromiROS',
        required: true,
        pattern: /^.{2,30}$/,
        errorMsg: 'In-Game Name must be 2–30 characters.',
      },
    ],
    packages: [
      {
        id: 'ros-5000',
        category: 'diamonds',
        name: '5,000',
        unit: 'Diamonds',
        image: 'image/daimond/5k.png',
        listPrice: 0.5,
        price: 0.45,
      },
      {
        id: 'ros-10000',
        category: 'diamonds',
        name: '10,000',
        unit: 'Diamonds',
        image: 'image/daimond/10k.png',
        listPrice: 1.0,
        price: 0.9,
      },
      {
        id: 'ros-15000',
        category: 'diamonds',
        name: '15,000',
        unit: 'Diamonds',
        image: 'image/daimond/15k.png',
        listPrice: 1.5,
        price: 1.35,
      },
      {
        id: 'ros-20000',
        category: 'diamonds',
        name: '20,000',
        unit: 'Diamonds',
        image: 'image/daimond/20k.png',
        listPrice: 2.0,
        price: 1.8,
      },
      {
        id: 'ros-25000',
        category: 'diamonds',
        name: '25,000',
        unit: 'Diamonds',
        image: 'image/daimond/25k.png',
        listPrice: 2.5,
        price: 2.25,
      },
      {
        id: 'ros-30000',
        category: 'diamonds',
        name: '30,000',
        unit: 'Diamonds',
        image: 'image/daimond/30k.png',
        listPrice: 3.0,
        price: 2.7,
      },
      {
        id: 'ros-50000',
        category: 'diamonds',
        name: '50,000',
        unit: 'Diamonds',
        image: 'image/daimond/50k.png',
        listPrice: 5.0,
        price: 4.5,
        badge: 'POPULAR',
      },
      {
        id: 'ros-100000',
        category: 'diamonds',
        name: '100,000',
        unit: 'Diamonds',
        image: 'image/daimond/100k.png',
        listPrice: 10.0,
        price: 9.0,
      },
      {
        id: 'ros-250000',
        category: 'diamonds',
        name: '250,000',
        unit: 'Diamonds',
        image: 'image/daimond/250k.png',
        listPrice: 25.0,
        price: 22.5,
      },
      {
        id: 'ros-500000',
        category: 'diamonds',
        name: '500,000',
        unit: 'Diamonds',
        image: 'image/daimond/500k.png',
        listPrice: 50.0,
        price: 45.0,
        badge: 'BEST VALUE',
      },
      {
        id: 'ros-diao-chan',
        category: 'bundles',
        isHeroEvent: true,
        gender: 'girl',
        genderLabel: '♀ Girl Set',
        name: 'DIAO CHAN',
        unit: '+ 100,000 Diamonds',
        modelImage: 'image/Event/KINGDOM/dc-model.png',
        setImage: 'image/Event/KINGDOM/dc-set.png',
        gunImage: 'image/Event/KINGDOM/pp19-water-shark.png',
        diamondImage: 'image/daimond/100k.png',
        image: 'image/Event/KINGDOM/dc-model.png',
        price: 4.5,
        badge: 'NEW',
      },
      {
        id: 'ros-lu-bu',
        category: 'bundles',
        isHeroEvent: true,
        gender: 'boy',
        genderLabel: '♂ Boy Set',
        name: 'LÜ BU',
        unit: '+ 100,000 Diamonds',
        modelImage: 'image/Event/KINGDOM/lb-model.png',
        setImage: 'image/Event/KINGDOM/lb-set.png',
        gunImage: 'image/Event/KINGDOM/pp19-water-shark.png',
        diamondImage: 'image/daimond/100k.png',
        image: 'image/Event/KINGDOM/lb-model.png',
        price: 4.5,
        badge: 'NEW',
      },
      {
        id: 'ros-invite-500k',
        category: 'bundles',
        name: '500,000',
        unit: 'Invite Code + Diamonds',
        image: 'image/daimond/500k.png',
        listPrice: 10.0,
        price: 9.0,
        badge: 'INVITE CODE',
      },
      {
        id: 'ros-invite-200k',
        category: 'bundles',
        name: '200,000',
        unit: 'Invite Code + Diamonds',
        image: 'image/daimond/250k.png',
        listPrice: 5.0,
        price: 4.5,
        badge: 'INVITE CODE',
      },
    ],
  };

  // Application State
  const state = {
    packageCategory: 'all',
    accountValues: {},
    selectedPackageId: null,
    selectedPaymentId: null,
    promoCode: null,
  };

  // DOM References
  const els = {
    selectedGameBanner: document.getElementById('selectedGameBanner'),
    accountHelpText: document.getElementById('accountHelpText'),
    accountInputs: document.getElementById('accountInputs'),
    verifyIdBtn: document.getElementById('verifyIdBtn'),
    verifyStatus: document.getElementById('verifyStatus'),
    pkgTabs: document.querySelectorAll('.pkg-tabs .cat-tab'),
    eventBundlesGrid: document.getElementById('eventBundlesGrid'),
    packagesGrid: document.getElementById('packagesGrid'),
    paymentsGrid: document.getElementById('paymentsGrid'),
    summaryGame: document.getElementById('summaryGame'),
    summaryPlayer: document.getElementById('summaryPlayer'),
    summaryPackage: document.getElementById('summaryPackage'),
    summaryPayment: document.getElementById('summaryPayment'),
    summarySubtotal: document.getElementById('summarySubtotal'),
    discountRow: document.getElementById('discountRow'),
    summaryDiscount: document.getElementById('summaryDiscount'),
    summaryFee: document.getElementById('summaryFee'),
    summaryTotal: document.getElementById('summaryTotal'),
    promoInput: document.getElementById('promoInput'),
    applyPromoBtn: document.getElementById('applyPromoBtn'),
    promoFeedback: document.getElementById('promoFeedback'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    heroQuickTopup: document.getElementById('heroQuickTopup'),
    eventBuyNowBtn: document.getElementById('eventBuyNowBtn'),
    eventCountdown: document.getElementById('eventCountdown'),
    checkoutModal: document.getElementById('checkoutModal'),
    checkoutModalBody: document.getElementById('checkoutModalBody'),
    closeCheckoutModal: document.getElementById('closeCheckoutModal'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileNav: document.getElementById('mobileNav'),
    toast: document.getElementById('toast'),
    currentYear: document.getElementById('currentYear'),
  };

  // Helpers
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatMoney(amount) {
    return `$${Number(amount).toFixed(2)}`;
  }

  function getSelectedPackage() {
    if (!state.selectedPackageId) return null;
    return GAME.packages.find((p) => p.id === state.selectedPackageId) || null;
  }

  function getSelectedPayment() {
    if (!state.selectedPaymentId) return null;
    return PAYMENT_METHODS.find((m) => m.id === state.selectedPaymentId) || null;
  }

  let toastTimer = null;
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 3000);
  }

  // Render ROS RYO Workspace
  function renderWorkspace() {
    els.selectedGameBanner.innerHTML = `
      <div class="banner-left">
        <div class="game-emblem" style="background: ${GAME.gradient};">${escapeHtml(GAME.short)}</div>
        <div>
          <h2>${escapeHtml(GAME.name)}</h2>
          <p>${escapeHtml(GAME.publisher)} • Direct ${escapeHtml(GAME.currency)} Top-Up</p>
        </div>
      </div>
      <div class="banner-badges">
        <span class="mini-badge">⚡ Instant Delivery</span>
        <span class="mini-badge">🛡️ ROS RYO Direct</span>
      </div>
    `;

    els.accountHelpText.textContent = GAME.helpText;
    renderAccountFields();
    renderPackages();
    renderPayments();
    updateSummary();
  }

  function renderAccountFields() {
    els.verifyStatus.textContent = '';
    els.verifyStatus.className = 'verify-status';

    els.accountInputs.innerHTML = GAME.fields
      .map((field) => {
        const existingVal = state.accountValues[field.key] ?? '';
        return `
          <div class="field-group">
            <label for="field-${escapeHtml(field.key)}">${escapeHtml(field.label)}</label>
            <input
              id="field-${escapeHtml(field.key)}"
              type="text"
              data-field-key="${escapeHtml(field.key)}"
              placeholder="${escapeHtml(field.placeholder || '')}"
              value="${escapeHtml(existingVal)}"
              ${field.required ? 'required' : ''}
              autocomplete="off"
            />
          </div>
        `;
      })
      .join('');
  }

  function renderEventBundles() {
    if (!els.eventBundlesGrid) return;
    const showBundles = state.packageCategory === 'all' || state.packageCategory === 'bundles';
    els.eventBundlesGrid.hidden = !showBundles;
    if (!showBundles) return;

    const eventPacks = GAME.packages.filter((pkg) => pkg.isHeroEvent);
    els.eventBundlesGrid.innerHTML = eventPacks
      .map((pkg) => {
        const selected = pkg.id === state.selectedPackageId;
        return `
          <button type="button" class="event-bundle-card ${selected ? 'selected' : ''}" data-package-id="${escapeHtml(pkg.id)}">
            <div class="eb-top">
              <span class="eb-new">● ${escapeHtml(pkg.badge || 'NEW')}</span>
              <span class="eb-gender ${escapeHtml(pkg.gender)}">${escapeHtml(pkg.genderLabel)}</span>
            </div>
            <div class="eb-visual">
              <img src="${escapeHtml(pkg.modelImage)}" alt="${escapeHtml(pkg.name)}" class="eb-model" loading="lazy" />
              <div class="eb-items">
                <div class="eb-item-set">
                  <img src="${escapeHtml(pkg.setImage)}" alt="${escapeHtml(pkg.name)} Outfit Set" loading="lazy" />
                </div>
                <div class="eb-item-mini">
                  <img src="${escapeHtml(pkg.gunImage)}" alt="PP19 Water Shark" loading="lazy" />
                  <span>PP19</span>
                </div>
                <div class="eb-item-mini">
                  <img src="${escapeHtml(pkg.diamondImage)}" alt="100K Diamonds" loading="lazy" />
                  <span>100K</span>
                </div>
              </div>
            </div>
            <span class="eb-title">${escapeHtml(pkg.name)}</span>
            <span class="eb-bonus">${escapeHtml(pkg.unit)}</span>
            <span class="eb-price-bar">${formatMoney(pkg.price)} <small>USD</small></span>
          </button>
        `;
      })
      .join('');
  }

  function renderPackages() {
    renderEventBundles();

    const regularPackages = GAME.packages.filter((pkg) => !pkg.isHeroEvent);
    const visiblePackages =
      state.packageCategory === 'all'
        ? regularPackages
        : regularPackages.filter((pkg) => pkg.category === state.packageCategory);

    els.packagesGrid.innerHTML = visiblePackages
      .map((pkg) => {
        const selected = pkg.id === state.selectedPackageId;
        const pctOff =
          pkg.listPrice && pkg.listPrice > pkg.price
            ? Math.round((1 - pkg.price / pkg.listPrice) * 100)
            : 0;
        return `
          <button type="button" class="package-card ${selected ? 'selected' : ''}" data-package-id="${escapeHtml(pkg.id)}">
            ${pkg.badge ? `<span class="pkg-badge">${escapeHtml(pkg.badge)}</span>` : ''}
            ${pctOff > 0 ? `<span class="pkg-discount-pill">-${pctOff}%</span>` : ''}
            <span class="pkg-radio" aria-hidden="true">✓</span>
            <div class="pkg-art">
              <img src="${escapeHtml(pkg.image)}" alt="${escapeHtml(pkg.name)} ${escapeHtml(pkg.unit)}" loading="lazy" />
            </div>
            <span class="pkg-name">${escapeHtml(pkg.name)}</span>
            <span class="pkg-bonus">${escapeHtml(pkg.unit)}</span>
            <div class="pkg-price-wrap">
              ${pctOff > 0 ? `<span class="pkg-old-price">${formatMoney(pkg.listPrice)}</span>` : ''}
              <span class="pkg-price">${formatMoney(pkg.price)}</span>
            </div>
          </button>
        `;
      })
      .join('');
  }

  function renderPayments() {
    els.paymentsGrid.innerHTML = PAYMENT_METHODS.map((pay) => {
      const selected = pay.id === state.selectedPaymentId;
      return `
        <button type="button" class="payment-card ${selected ? 'selected' : ''}" data-payment-id="${escapeHtml(pay.id)}">
          <div class="pay-left">
            <span class="pay-icon">${pay.icon}</span>
            <div>
              <strong>${escapeHtml(pay.name)}</strong>
              <small>${escapeHtml(pay.subtitle)}</small>
            </div>
          </div>
          <span class="pay-fee">${escapeHtml(pay.feeText)}</span>
        </button>
      `;
    }).join('');
  }

  function formatPlayerSummary() {
    const parts = GAME.fields
      .map((f) => (state.accountValues[f.key] || '').trim())
      .filter(Boolean);
    if (parts.length === 0) return 'Not entered';
    return parts.join(' • ');
  }

  function calculateTotals() {
    const pkg = getSelectedPackage();
    const payment = getSelectedPayment();
    const subtotal = pkg ? pkg.price : 0;
    const promo = state.promoCode ? PROMO_CODES[state.promoCode] : null;
    const discount = promo ? +(subtotal * promo.rate).toFixed(2) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const fee = payment ? +(afterDiscount * payment.feeRate).toFixed(2) : 0;
    const total = +(afterDiscount + fee).toFixed(2);

    return { subtotal, discount, fee, total };
  }

  function updateSummary() {
    const pkg = getSelectedPackage();
    const payment = getSelectedPayment();
    const { subtotal, discount, fee, total } = calculateTotals();

    els.summaryGame.textContent = GAME.name;
    els.summaryPlayer.textContent = formatPlayerSummary();
    els.summaryPackage.textContent = pkg ? `${pkg.name} ${pkg.unit}` : 'Select a package';
    els.summaryPayment.textContent = payment ? payment.name : 'Select payment';

    els.summarySubtotal.textContent = formatMoney(subtotal);
    if (discount > 0) {
      els.discountRow.hidden = false;
      els.summaryDiscount.textContent = `-${formatMoney(discount)}`;
    } else {
      els.discountRow.hidden = true;
    }
    els.summaryFee.textContent = formatMoney(fee);
    els.summaryTotal.textContent = formatMoney(total);
  }

  // Validate Player Fields
  function validateAccountFields() {
    for (const field of GAME.fields) {
      const value = (state.accountValues[field.key] || '').trim();
      if (field.required && !value) {
        return { valid: false, message: `Please enter your ${field.label}.` };
      }
      if (value && field.pattern && !field.pattern.test(value)) {
        return { valid: false, message: field.errorMsg || `Invalid ${field.label}.` };
      }
    }
    return { valid: true, message: 'Player ID & Name verified ✓' };
  }

  // Create & Show Receipt Modal
  function openCheckoutModal(order) {
    els.checkoutModalBody.innerHTML = `
      <div style="text-align: center;">
        <div class="receipt-success-icon">✓</div>
        <h3 id="modalTitle" style="margin: 0 0 6px; font-family: var(--font-display);">ROS RYO Top-Up Confirmed!</h3>
        <p style="margin: 0; color: var(--text-muted); font-size: 0.9rem;">
          Your top-up receipt is ready below.
        </p>
      </div>

      <div class="receipt-box">
        <div class="summary-row">
          <span>Order ID</span>
          <strong>${escapeHtml(order.id)}</strong>
        </div>
        <div class="summary-row">
          <span>Game</span>
          <strong>${escapeHtml(order.gameName)}</strong>
        </div>
        <div class="summary-row">
          <span>Account</span>
          <strong>${escapeHtml(order.playerSummary)}</strong>
        </div>
        <div class="summary-row">
          <span>Package</span>
          <strong>${escapeHtml(order.packageName)}</strong>
        </div>
        <div class="summary-row">
          <span>Payment</span>
          <strong>${escapeHtml(order.paymentName)}</strong>
        </div>
        <div class="summary-divider"></div>
        <div class="summary-row total-row">
          <span>Total Paid</span>
          <strong>${formatMoney(order.total)}</strong>
        </div>
      </div>

      <div class="modal-actions">
        <button type="button" class="btn btn-primary" style="flex: 1;" id="copyOrderIdBtn" data-copy-id="${escapeHtml(order.id)}">
          Copy Order ID
        </button>
        <button type="button" class="btn btn-outline" style="flex: 1;" id="doneModalBtn">
          Done
        </button>
      </div>
    `;
    els.checkoutModal.hidden = false;
  }

  // Event Bindings
  function bindEvents() {
    // Package Category Tabs
    els.pkgTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        state.packageCategory = tab.dataset.pkgCat;
        els.pkgTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderPackages();
      });
    });

    // Hero Quick Topup
    els.heroQuickTopup.addEventListener('click', () => {
      state.packageCategory = 'all';
      state.selectedPackageId = 'ros-5000';
      els.pkgTabs.forEach((t) => {
        const active = t.dataset.pkgCat === 'all';
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderPackages();
      updateSummary();
      document.getElementById('topup-workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast('Selected 5,000 Diamonds ($0.45)!');
    });

    // Three Kingdoms Event Banner Buy Now Button
    if (els.eventBuyNowBtn) {
      els.eventBuyNowBtn.addEventListener('click', () => {
        state.packageCategory = 'bundles';
        els.pkgTabs.forEach((t) => {
          const active = t.dataset.pkgCat === 'bundles';
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderPackages();
        updateSummary();
        document.getElementById('eventBundlesGrid').scrollIntoView({ behavior: 'smooth', block: 'center' });
        showToast('Choose DIAO CHAN (♀) or LÜ BU (♂) — $4.50!');
      });
    }

    // Event Bundle Cards in Step 2
    if (els.eventBundlesGrid) {
      els.eventBundlesGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.event-bundle-card');
        if (!card) return;
        state.selectedPackageId = card.dataset.packageId;
        renderPackages();
        updateSummary();
      });
    }

    // Account Field Inputs
    els.accountInputs.addEventListener('input', (e) => {
      const key = e.target.dataset.fieldKey;
      if (!key) return;
      state.accountValues[key] = e.target.value;
      els.verifyStatus.textContent = '';
      els.verifyStatus.className = 'verify-status';
      updateSummary();
    });

    // Verify Player ID
    els.verifyIdBtn.addEventListener('click', () => {
      const check = validateAccountFields();
      els.verifyStatus.textContent = check.message;
      els.verifyStatus.className = `verify-status ${check.valid ? 'ok' : 'err'}`;
    });

    // Package Selection
    els.packagesGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.package-card');
      if (!card) return;
      state.selectedPackageId = card.dataset.packageId;
      renderPackages();
      updateSummary();
    });

    // Payment Selection
    els.paymentsGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.payment-card');
      if (!card) return;
      state.selectedPaymentId = card.dataset.paymentId;
      renderPayments();
      updateSummary();
    });

    // Promo Code
    els.applyPromoBtn.addEventListener('click', () => {
      const code = els.promoInput.value.trim().toUpperCase();
      if (!code) {
        state.promoCode = null;
        els.promoFeedback.textContent = '';
        els.promoFeedback.className = 'promo-feedback';
        updateSummary();
        return;
      }

      if (PROMO_CODES[code]) {
        state.promoCode = code;
        els.promoFeedback.textContent = `Applied: ${PROMO_CODES[code].label}`;
        els.promoFeedback.className = 'promo-feedback ok';
        showToast(`Promo ${code} applied!`);
      } else {
        state.promoCode = null;
        els.promoFeedback.textContent = 'Invalid promo code. Try KUROMI10 or WELCOME5.';
        els.promoFeedback.className = 'promo-feedback err';
      }
      updateSummary();
    });

    // Checkout Submit
    els.checkoutBtn.addEventListener('click', () => {
      const check = validateAccountFields();
      if (!check.valid) {
        els.verifyStatus.textContent = check.message;
        els.verifyStatus.className = 'verify-status err';
        showToast(check.message);
        document.getElementById('topup-workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      const pkg = getSelectedPackage();
      if (!pkg) {
        showToast('Please select a package first.');
        document.getElementById('packagesGrid').scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      const payment = getSelectedPayment();
      if (!payment) {
        showToast('Please select KHQR payment method.');
        document.getElementById('paymentsGrid').scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      const { total } = calculateTotals();

      const orderId = `KRM-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      const newOrder = {
        id: orderId,
        gameId: GAME.id,
        gameName: GAME.name,
        packageName: `${pkg.name} ${pkg.unit}`,
        playerSummary: formatPlayerSummary(),
        paymentName: payment.name,
        promoCode: state.promoCode,
        total,
        status: 'Delivered',
        createdAt: new Date().toISOString(),
      };

      openCheckoutModal(newOrder);
      showToast(`Order ${orderId} completed!`);
    });

    // Modal Delegation & Closing
    els.checkoutModalBody.addEventListener('click', async (e) => {
      const copyBtn = e.target.closest('#copyOrderIdBtn');
      if (copyBtn) {
        const orderId = copyBtn.dataset.copyId;
        try {
          await navigator.clipboard.writeText(orderId);
          showToast(`Copied ${orderId}`);
        } catch {
          showToast(`Order ID: ${orderId}`);
        }
        return;
      }

      const doneBtn = e.target.closest('#doneModalBtn');
      if (doneBtn) {
        els.checkoutModal.hidden = true;
      }
    });

    els.closeCheckoutModal.addEventListener('click', () => {
      els.checkoutModal.hidden = true;
    });

    els.checkoutModal.addEventListener('click', (e) => {
      if (e.target === els.checkoutModal) els.checkoutModal.hidden = true;
    });

    // Mobile Navigation
    els.mobileMenuBtn.addEventListener('click', () => {
      const isHidden = els.mobileNav.hidden;
      els.mobileNav.hidden = !isHidden;
      els.mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
    });

    els.mobileNav.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        els.mobileNav.hidden = true;
        els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Escape closes open modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        els.checkoutModal.hidden = true;
      }
    });
  }

  // Event Countdown (18 Dec 2026 00:00 Cambodia Time UTC+7)
  function startEventCountdown() {
    if (!els.eventCountdown) return;
    const targetMs = Date.parse('2026-12-18T00:00:00+07:00');
    const pad = (n) => String(n).padStart(2, '0');

    const tick = () => {
      const diff = Math.max(0, targetMs - Date.now());
      if (diff === 0) {
        els.eventCountdown.textContent = 'Event Ended';
        return;
      }
      const totalSec = Math.floor(diff / 1000);
      const days = Math.floor(totalSec / 86400);
      const hrs = Math.floor((totalSec % 86400) / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      els.eventCountdown.textContent = `${days}d ${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
    };

    tick();
    setInterval(tick, 1000);
  }

  // Initialize
  function init() {
    if (els.currentYear) {
      els.currentYear.textContent = String(new Date().getFullYear());
    }
    renderWorkspace();
    bindEvents();
    startEventCountdown();
  }

  init();
})();
