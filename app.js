/* ============================================================
   ViFIT by Viettien — O2O Customer Journey & IMC Prototype
   Big Idea: "ViFIT — Chỉn chu cho mọi bước tiến"
   Tagline:  "Vừa dáng nàng, vững vàng vị thế"
   ============================================================ */

const HUB_FREE_THRESHOLD = 550000;
const HUB_FEE_DELIVERY = 70000;
const HUB_FEE_PICKUP = 50000;

const PRODUCTS = [
  {
    id: 'VF-SH-01',
    category: 'shirt',
    categoryLabel: 'Áo Sơ Mi',
    name: 'Sơ Mi Anti-Gape Structured',
    price: 490000,
    image: 'images/prod-shirt.jpg',
    shortNote: 'Chống hở ngực · Vải Bamboo ít nhăn',
    description: 'Nẹp nút ẩn chống hở ngực khi ngồi làm việc 8 tiếng. Vải Bamboo-Cotton chuẩn di sản Việt Tiến thoáng khí, giữ phom cổ áo suốt ngày dài.',
    colors: [
      { name: 'Trắng Ngà', hex: '#f8f7f2' },
      { name: 'Xanh Pastel', hex: '#d8e4f0' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },
  {
    id: 'VF-TR-02',
    category: 'trousers',
    categoryLabel: 'Quần Tây',
    name: 'Quần Tây Cạp Ôm Eo',
    price: 550000,
    image: 'images/prod-trousers.jpg',
    shortNote: 'Ôm eo chống hở lưng · Miễn phí IFIT 24–48h',
    description: 'Cạp cong Waist-Contoured ôm gọn vòng eo nữ Việt, không cấn bụng khi ngồi. Đạt ngưỡng 550.000đ: miễn phí vi chỉnh IFIT tại Hub 24–48h.',
    colors: [
      { name: 'Deep Navy', hex: '#132547' },
      { name: 'Đen', hex: '#1d1f24' },
      { name: 'Ghi Xám', hex: '#6c727f' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },
  {
    id: 'VF-SK-03',
    category: 'skirt',
    categoryLabel: 'Chân Váy',
    name: 'Chân Váy Chữ A Midi',
    price: 480000,
    image: 'images/prod-skirt.jpg',
    shortNote: 'Chiều dài chuẩn dáng Việt · Có túi sườn',
    description: 'Tỷ lệ qua gối thanh thoát cho vóc dáng 1m52–1m68, chất tuýt-si co giãn nhẹ, ít nhăn.',
    colors: [
      { name: 'Be Cát', hex: '#d7c7b2' },
      { name: 'Xám Than', hex: '#464b54' },
      { name: 'Deep Navy', hex: '#132547' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },
  {
    id: 'VF-BL-04',
    category: 'blazer',
    categoryLabel: 'Blazer',
    name: 'Blazer Deep Navy Structured',
    price: 750000,
    image: 'images/prod-blazer.jpg',
    shortNote: 'Cắt vai chuẩn dáng nữ · Miễn phí IFIT 24–48h',
    description: 'Cầu vai dựng nhẹ tôn dáng, ve áo thẳng sắc nét cho các buổi họp và thuyết trình. Miễn phí thu tay áo/eo tại Xưởng Vùng 24–48h.',
    colors: [
      { name: 'Deep Navy', hex: '#132547' },
      { name: 'Đen', hex: '#1c1e22' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },
  {
    id: 'VF-BS-05',
    category: 'blouse',
    categoryLabel: 'Áo Blouse',
    name: 'Blouse Modal Thoáng Khí',
    price: 460000,
    image: 'images/prod-blouse.jpg',
    shortNote: 'Sợi Modal mềm mát · Ít nhăn',
    description: 'Cổ xếp ly tinh tế, mềm mát suốt 8–10 giờ làm việc từ văn phòng đến gặp gỡ khách hàng.',
    colors: [
      { name: 'Kem Champagne', hex: '#efe5d4' },
      { name: 'Trắng Sữa', hex: '#f8f8f6' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },
  {
    id: 'VF-CB-06',
    category: 'combo',
    categoryLabel: 'Combo Phỏng Vấn',
    name: 'Combo Sẵn Sàng Phỏng Vấn',
    price: 990000,
    image: 'images/packaging-box.jpg',
    shortNote: 'Sơ mi Anti-Gape + Quần tây + Hộp Deep Navy',
    description: 'Bộ trang phục phỏng vấn hoàn chỉnh kèm Hộp cứng Deep Navy và miễn phí vi chỉnh IFIT giao Hub 24–48h.',
    colors: [
      { name: 'Trắng + Navy', hex: '#132547' },
      { name: 'Trắng + Đen', hex: '#1d1f24' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  }
];

const DEMO_MINH_ANH = {
  id: 'VF-2027-8842',
  name: 'Nguyễn Minh Anh',
  phone: '0908 412 889',
  height: 158,
  weight: 49,
  waist: 64,
  hip: 90,
  fitPref: 'Vừa vặn',
  nextRemeasureDate: '07/06/2027',
  tier: 'Bước Tiến'
};

const MINIGAME_PRIZES = [
  { label: 'Voucher giảm 20% ViFIT', detail: 'Áp dụng cho đơn ViFIT tiếp theo', code: 'MINIGAME20' },
  { label: 'Miễn phí 1 lượt vi chỉnh IFIT', detail: 'Miễn phí sửa Hub ngay cả đơn dưới 550K', code: 'FREEIFIT' },
  { label: 'Voucher 100.000đ', detail: 'Áp dụng cho đơn hàng từ 550.000đ', code: 'VIFIT100K' },
  { label: 'Túi Tote Deep Navy ViFIT', detail: 'Nhận kèm đơn hàng hoặc tại 15 Viettien House', code: 'TOTE0803' },
  { label: 'Bình nước công sở ViFIT', detail: 'Quà tặng phiên bản giới hạn 08/03', code: 'BOTTLE0803' },
  { label: '1 Bộ trang phục ViFIT hoàn chỉnh', detail: '1 trong 20 giải đặc biệt 08/03', code: 'FULLOUTFIT' }
];

let state = {
  activeCategory: 'all',
  fitProfile: null,
  cart: [],
  currentPdpId: null,
  selectedColor: null,
  selectedSize: null,
  selectedOccasion: 'Phỏng vấn sau Tết',
  zaloTab: 'profile',
  paydayActive: false,
  spinsLeft: 1,
  wheelAngle: 0,
  isSpinning: false,
  fitIdSpinAwarded: false,
  apptSpinAwarded: false,
  wonPrizes: [],
  giftDenom: 500000,
  giftQty: 1,
  orders: [
    {
      code: 'VF-270308',
      itemsSummary: 'Quần Tây Cạp Ôm Eo (Size S · Lên lai -2.5cm)',
      statusStep: 2
    }
  ],
  appointments: []
};

function formatVND(amount) {
  return Math.round(amount).toLocaleString('vi-VN') + 'đ';
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 3000);
}

/* ============================================================
   FIT MATCH ENGINE
   ============================================================ */
function computeSkuFitMatch(product, profile) {
  if (!profile) return null;

  let size = 'M';
  if (profile.weight <= 45 && profile.waist <= 62) size = 'XS';
  else if (profile.weight <= 52 && profile.waist <= 67) size = 'S';
  else if (profile.weight <= 58 && profile.waist <= 73) size = 'M';
  else if (profile.weight <= 65 && profile.waist <= 79) size = 'L';
  else size = 'XL';

  let alterationNote = 'Vừa chuẩn theo FIT ID · Không cần sửa';
  if (product.category === 'trousers' || product.category === 'combo') {
    if (profile.height < 162) {
      const cm = Math.max(1.5, Math.round((163 - profile.height) * 0.5 * 2) / 2);
      alterationNote = `Lên lai -${cm}cm (Giữ gấu gốc)`;
    }
  } else if (product.category === 'blazer' && profile.height < 161) {
    alterationNote = 'Thu tay áo -1.5cm (Hub 24–48h)';
  } else if (product.category === 'skirt' && profile.height < 158) {
    alterationNote = 'Rút lai váy -2cm';
  } else if (product.category === 'shirt' && profile.waist <= 65) {
    alterationNote = 'Bóp nhẹ eo -1cm (Hub 24–48h)';
  }

  return { recommendedSize: size, alterationNote };
}

/* ============================================================
   CATALOG, FIT ID TOGGLE & PAYDAY VOUCHER
   ============================================================ */
function toggleDemoProfile() {
  if (state.fitProfile) {
    state.fitProfile = null;
    showToast('Đã tắt FIT ID — Xem như khách mới');
  } else {
    state.fitProfile = { ...DEMO_MINH_ANH };
    if (!state.fitIdSpinAwarded) {
      state.fitIdSpinAwarded = true;
      state.spinsLeft += 1;
      updateSpinCountUI();
      showToast('✓ Đã bật FIT ID Minh Anh (+1 lượt quay Minigame 08/03)');
    } else {
      showToast('✓ Đã bật FIT ID: Minh Anh (1m58 · 49kg)');
    }
  }
  updateFitIdUI();
  updatePaydayUI();
  renderProducts();
}

function togglePaydayVoucher() {
  state.paydayActive = !state.paydayActive;
  updatePaydayUI();
  if (state.paydayActive) {
    const rate = state.fitProfile ? '25% (FIT ID)' : '15% (Khách mới)';
    showToast(`✓ Đã bật ưu đãi Lương Về Tay: Giảm ${rate}`);
  } else {
    showToast('Đã tắt ưu đãi Payday');
  }
  if (document.getElementById('cartDrawer').classList.contains('open')) {
    renderCart();
  }
}

function updatePaydayUI() {
  const btn = document.getElementById('paydayRibbonBtn');
  if (!btn) return;
  if (state.paydayActive) {
    btn.classList.add('active');
    btn.textContent = state.fitProfile ? '✓ Đang áp dụng -25% (FIT ID)' : '✓ Đang áp dụng -15% (Khách mới)';
  } else {
    btn.classList.remove('active');
    btn.textContent = 'Áp dụng ưu đãi Payday';
  }
}

function updateSpinCountUI() {
  const el = document.getElementById('cardSpinCount');
  if (el) el.textContent = state.spinsLeft;
}

function updateFitIdUI() {
  const pill = document.getElementById('headerFitIdBtn');
  const pillText = document.getElementById('headerFitIdText');
  const toggleBtn = document.getElementById('quickFitToggleBtn');

  if (state.fitProfile) {
    pill.classList.add('active');
    pillText.textContent = `${state.fitProfile.name.split(' ').slice(-2).join(' ')} ✓`;
    toggleBtn.classList.add('active');
    toggleBtn.textContent = `✓ FIT ID: ${state.fitProfile.name.split(' ').slice(-2).join(' ')} (Tắt)`;
  } else {
    pill.classList.remove('active');
    pillText.textContent = 'FIT ID';
    toggleBtn.classList.remove('active');
    toggleBtn.textContent = 'Bật FIT ID mẫu (Minh Anh)';
  }
  updateAppointmentStockPreview();
}

function filterProducts(cat) {
  state.activeCategory = cat;
  document.querySelectorAll('#categoryFilters .filter-pill').forEach((b) => {
    b.classList.toggle('active', b.dataset.cat === cat);
  });
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  const list =
    state.activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === state.activeCategory);

  grid.innerHTML = list
    .map((p) => {
      const fit = computeSkuFitMatch(p, state.fitProfile);
      return `
        <article class="product-card" onclick="openPdpModal('${p.id}')">
          <div class="product-media">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
            ${fit ? `<span class="badge-fit">✓ Size ${fit.recommendedSize}</span>` : ''}
            <div class="product-hover-bar">
              <span>XS · S · M · L · XL</span>
              <span>Xem nhanh →</span>
            </div>
          </div>
          <div class="product-meta-row">
            <div class="product-title">${p.name}</div>
            <div class="product-price">${formatVND(p.price)}</div>
          </div>
          ${fit ? `<div class="product-fit-line">✦ ${fit.alterationNote}</div>` : `<div style="font-size:11.5px; color:var(--text-muted); margin-top:3px;">${p.shortNote}</div>`}
        </article>
      `;
    })
    .join('');
}

/* ============================================================
   PRODUCT DETAIL MODAL (WITH 2-TIER 550K HUB POLICY)
   ============================================================ */
function openPdpModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  state.currentPdpId = id;
  state.selectedColor = p.colors[0].name;
  const fit = computeSkuFitMatch(p, state.fitProfile);
  state.selectedSize = fit ? fit.recommendedSize : 'S';
  renderPdp();
  document.getElementById('pdpModal').classList.add('open');
}

function renderPdp() {
  const p = PRODUCTS.find((x) => x.id === state.currentPdpId);
  if (!p) return;
  const fit = computeSkuFitMatch(p, state.fitProfile);
  const qualifiesFreeHub = p.price >= HUB_FREE_THRESHOLD;
  const hasFreeIfitPrize = state.wonPrizes.some((w) => w.code === 'FREEIFIT');
  const hubFeeLabel = qualifiesFreeHub
    ? 'Miễn phí (đơn từ 550.000đ)'
    : hasFreeIfitPrize
      ? 'Miễn phí (Quà Minigame 08/03)'
      : `+${formatVND(HUB_FEE_DELIVERY)} giao tận nơi / ${formatVND(HUB_FEE_PICKUP)} nhận tại tiệm`;

  const colorBtns = p.colors
    .map(
      (c) => `
      <button type="button" class="color-btn ${state.selectedColor === c.name ? 'active' : ''}" onclick="state.selectedColor='${c.name}'; renderPdp();">
        <span class="swatch" style="background:${c.hex}"></span>${c.name}
      </button>`
    )
    .join('');

  const sizeBtns = p.sizes
    .map((sz) => {
      const rec = fit && fit.recommendedSize === sz;
      return `<button type="button" class="size-btn ${state.selectedSize === sz ? 'active' : ''} ${rec ? 'recommended' : ''}" onclick="state.selectedSize='${sz}'; renderPdp();">${sz}${rec ? '★' : ''}</button>`;
    })
    .join('');

  const fitBox = fit
    ? `
      <div class="fit-box matched">
        <div style="font-size:13px; font-weight:700; color:var(--success); margin-bottom:4px;">
          ✓ FIT MATCH (${state.fitProfile.name}): Size ${fit.recommendedSize}
        </div>
        <div style="font-size:13px; color:var(--ink-900); margin-bottom:6px;">
          Đề xuất: <strong>${fit.alterationNote}</strong>
        </div>
        <label class="checkbox-row">
          <input type="checkbox" id="pdpFitAnywhere" checked />
          <span>Vi chỉnh IFIT tại Hub 24–48h (${hubFeeLabel})</span>
        </label>
        <label class="checkbox-row">
          <input type="checkbox" id="pdpFormalBox" ${p.price >= 750000 ? 'checked' : ''} />
          <span>Kèm Hộp cứng Deep Navy (${p.price >= 750000 ? 'Miễn phí' : '+35.000đ'})</span>
        </label>
      </div>
    `
    : `
      <div class="fit-box">
        <div style="font-size:13px; font-weight:700; color:var(--ink-900); margin-bottom:6px;">
          Chưa chắc size? Dùng VIETTIEN FIT ID
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
          <button type="button" class="btn btn-zalo btn-sm" onclick="toggleDemoProfile(); openPdpModal('${p.id}');">Dùng mẫu Minh Anh</button>
          <button type="button" class="btn btn-outline btn-sm" onclick="closeModal('pdpModal'); openFitIdModal('profile');">Nhập số đo</button>
        </div>
        <label class="checkbox-row">
          <input type="checkbox" id="pdpPinStore" />
          <span>Đo FIT ID 15 phút &amp; chỉnh sửa tại 15 Viettien House</span>
        </label>
        <label class="checkbox-row">
          <input type="checkbox" id="pdpFormalBox" ${p.price >= 750000 ? 'checked' : ''} />
          <span>Kèm Hộp cứng Deep Navy (${p.price >= 750000 ? 'Miễn phí' : '+35.000đ'})</span>
        </label>
      </div>
    `;

  document.getElementById('pdpContent').innerHTML = `
    <div class="pdp-media"><img src="${p.image}" alt="${p.name}" /></div>
    <div class="pdp-info">
      <div class="section-eyebrow" style="margin-bottom:2px;">${p.categoryLabel}</div>
      <h2 class="pdp-title">${p.name}</h2>
      <div class="pdp-price">${formatVND(p.price)}</div>
      <p class="pdp-desc">${p.description}</p>

      <div class="option-label"><span>Màu: ${state.selectedColor}</span></div>
      <div class="color-row">${colorBtns}</div>

      <div class="option-label">
        <span>Size: ${state.selectedSize}</span>
        ${fit ? `<span style="color:var(--success);">★ Gợi ý FIT ID</span>` : ''}
      </div>
      <div class="size-row">${sizeBtns}</div>

      ${fitBox}

      <button type="button" class="btn btn-primary btn-block" onclick="addPdpToCart()">
        Thêm vào giỏ — ${formatVND(p.price)}
      </button>
    </div>
  `;
}

function addPdpToCart() {
  const p = PRODUCTS.find((x) => x.id === state.currentPdpId);
  if (!p) return;
  const fit = computeSkuFitMatch(p, state.fitProfile);
  const fitAnywhere = document.getElementById('pdpFitAnywhere')?.checked || false;
  const pinStore = document.getElementById('pdpPinStore')?.checked || false;
  const formalBox = document.getElementById('pdpFormalBox')?.checked || false;
  const boxFee = formalBox && p.price < 750000 ? 35000 : 0;

  let fitNote = 'Chuẩn may sẵn';
  let needsHub = false;
  if (fit && fitAnywhere) {
    fitNote = `IFIT Hub 24–48h: ${fit.alterationNote}`;
    needsHub = true;
  } else if (pinStore) {
    fitNote = 'Đo FIT ID 15p tại Viettien House';
  }

  state.cart.push({
    cartId: Date.now() + Math.random(),
    name: p.name,
    image: p.image,
    price: p.price,
    color: state.selectedColor,
    size: state.selectedSize,
    fitNote,
    boxFee,
    formalBox,
    needsHub,
    isGiftCard: false
  });

  updateCartBadge();
  closeModal('pdpModal');
  openCartDrawer();
}

/* ============================================================
   CART & CHECKOUT (PAYDAY VOUCHER + 2-TIER 550K HUB FEE)
   ============================================================ */
function computeCartTotals() {
  const merchandiseSubtotal = state.cart.reduce((s, i) => s + i.price, 0);
  const boxTotal = state.cart.reduce((s, i) => s + i.boxFee, 0);
  const hasHubItem = state.cart.some((i) => i.needsHub);
  const hasFreeIfitPrize = state.wonPrizes.some((w) => w.code === 'FREEIFIT');
  const hubFee = hasHubItem && merchandiseSubtotal < HUB_FREE_THRESHOLD && !hasFreeIfitPrize ? HUB_FEE_DELIVERY : 0;

  let discount = 0;
  let discountLabel = '';
  const nonGiftSubtotal = state.cart.filter((i) => !i.isGiftCard).reduce((s, i) => s + i.price, 0);

  if (state.paydayActive && nonGiftSubtotal > 0) {
    const rate = state.fitProfile ? 0.25 : 0.15;
    discount = Math.round(nonGiftSubtotal * rate);
    discountLabel = state.fitProfile ? 'Payday FIT ID (-25%)' : 'Payday Khách mới (-15%)';
  }

  const grandTotal = Math.max(0, merchandiseSubtotal + boxTotal + hubFee - discount);
  return { merchandiseSubtotal, boxTotal, hubFee, discount, discountLabel, grandTotal, hasHubItem };
}

function updateCartBadge() {
  document.getElementById('cartCountBadge').textContent = state.cart.length;
  document.getElementById('drawerCartCount').textContent = state.cart.length;
}

function openCartDrawer() {
  renderCart();
  document.getElementById('cartDrawer').classList.add('open');
}

function closeCartDrawer() {
  document.getElementById('cartDrawer').classList.remove('open');
}

function renderCart() {
  const box = document.getElementById('cartItemsContainer');
  const foot = document.getElementById('cartFooterContainer');

  if (!state.cart.length) {
    box.innerHTML = `<div style="text-align:center; padding:48px 12px; color:var(--text-muted);">Giỏ hàng đang trống.</div>`;
    foot.innerHTML = '';
    return;
  }

  box.innerHTML = state.cart
    .map(
      (i) => `
      <div class="cart-item">
        <img src="${i.image}" alt="${i.name}" />
        <div style="flex:1;">
          <div style="display:flex; justify-content:space-between; gap:8px;">
            <strong style="font-size:14px; color:var(--ink-900);">${i.name}</strong>
            <button style="color:var(--text-muted);" onclick="state.cart=state.cart.filter(x=>x.cartId!==${i.cartId}); updateCartBadge(); renderCart();">&times;</button>
          </div>
          <div style="font-size:12px; color:var(--text-secondary);">${i.color}${i.size ? ` · Size ${i.size}` : ''}${i.formalBox ? ' · Hộp Deep Navy' : ''}</div>
          <div class="cart-item-fit">✦ ${i.fitNote}</div>
          <div style="font-weight:700; font-size:14px; margin-top:4px;">${formatVND(i.price + i.boxFee)}</div>
        </div>
      </div>`
    )
    .join('');

  const t = computeCartTotals();
  const missingForFreeHub = Math.max(0, HUB_FREE_THRESHOLD - t.merchandiseSubtotal);

  foot.innerHTML = `
    <div class="voucher-pill-row">
      <span><strong>Lương Về Tay</strong> (${state.fitProfile ? '-25% FIT ID' : '-15% Khách mới'})</span>
      <button type="button" class="btn btn-sm ${state.paydayActive ? 'btn-primary' : 'btn-outline'}" onclick="togglePaydayVoucher()">
        ${state.paydayActive ? 'Đang bật' : 'Áp dụng'}
      </button>
    </div>
    ${t.hasHubItem && missingForFreeHub > 0 && t.hubFee > 0 ? `<div style="font-size:11.5px; color:var(--gold-dark); margin-bottom:8px;">Thêm ${formatVND(missingForFreeHub)} để đạt 550.000đ và miễn phí vi chỉnh IFIT 24–48h.</div>` : ''}
    <div class="summary-row">
      <span>Vi chỉnh IFIT Hub 24–48h</span>
      <strong style="color:${t.hubFee === 0 ? 'var(--success)' : 'var(--navy)'};">${t.hubFee === 0 ? 'Miễn phí' : formatVND(t.hubFee)}</strong>
    </div>
    ${t.discount > 0 ? `<div class="summary-row"><span>${t.discountLabel}</span><strong style="color:var(--success);">-${formatVND(t.discount)}</strong></div>` : ''}
    <div class="summary-row total"><span>Tổng cộng</span><span>${formatVND(t.grandTotal)}</span></div>
    <button class="btn btn-primary btn-block" style="margin-top:12px;" onclick="openCheckoutModal()">Đặt hàng</button>
  `;
}

function openCheckoutModal() {
  closeCartDrawer();
  const t = computeCartTotals();
  document.getElementById('checkoutBody').innerHTML = `
    <h3 style="font-family:var(--font-display); font-size:24px; color:var(--ink-900); margin-bottom:14px;">Xác nhận đơn hàng</h3>
    <form onsubmit="submitOrder(event)">
      <div class="form-group">
        <label>Họ tên</label>
        <input class="form-control" value="${state.fitProfile ? state.fitProfile.name : ''}" placeholder="Nguyễn Minh Anh" required />
      </div>
      <div class="form-group">
        <label>Số Zalo nhận thông báo ZNS</label>
        <input class="form-control" value="${state.fitProfile ? state.fitProfile.phone : ''}" placeholder="090x xxx xxx" required />
      </div>
      <div class="form-group">
        <label>Hình thức nhận</label>
        <select class="form-control">
          <option>Vi chỉnh Xưởng Vùng &amp; Giao hộp Deep Navy (24–48h)</option>
          <option>Đo FIT ID &amp; nhận tại 15 Viettien House</option>
        </select>
      </div>
      <div class="form-group">
        <label>Địa chỉ</label>
        <input class="form-control" value="65 Lê Lợi, Q.1, TP.HCM" required />
      </div>
      <button type="submit" class="btn btn-primary btn-block">Hoàn tất — ${formatVND(t.grandTotal)}</button>
    </form>
  `;
  document.getElementById('checkoutModal').classList.add('open');
}

function submitOrder(e) {
  e.preventDefault();
  const t = computeCartTotals();
  const code = 'VF-' + Math.floor(100000 + Math.random() * 900000);
  const earnedSpin = t.merchandiseSubtotal >= HUB_FREE_THRESHOLD;
  if (earnedSpin) {
    state.spinsLeft += 1;
    updateSpinCountUI();
  }

  state.orders.unshift({
    code,
    itemsSummary: state.cart.map((i) => `${i.name}${i.size ? ` (${i.size})` : ''}`).join(', '),
    statusStep: 1
  });
  state.cart = [];
  updateCartBadge();

  document.getElementById('checkoutBody').innerHTML = `
    <div style="text-align:center; padding:8px 0;">
      <div style="font-size:36px; color:var(--success); margin-bottom:8px;">✓</div>
      <h3 style="font-family:var(--font-display); font-size:24px; color:var(--ink-900); margin-bottom:6px;">Đặt hàng thành công!</h3>
      <p style="font-size:13.5px; color:var(--text-secondary); margin-bottom:14px;">
        Mã đơn <strong>${code}</strong> đã gửi về Xưởng Vùng. Thông báo tiến độ sẽ gửi tự động qua Zalo ZNS.
        ${earnedSpin ? '<br/><strong style="color:var(--success);">Đơn từ 550.000đ: Bạn nhận thêm +1 lượt quay Minigame 08/03!</strong>' : ''}
      </p>
      <div style="display:flex; gap:8px; flex-direction:column;">
        <button class="btn btn-zalo btn-block" onclick="closeModal('checkoutModal'); openFitIdModal('tracker');">
          Theo dõi tiến độ trên Zalo OA
        </button>
        ${earnedSpin ? `<button class="btn btn-outline btn-block" onclick="closeModal('checkoutModal'); openMinigameModal();">Quay quà "Đo đúng dáng, quay đúng quà"</button>` : ''}
      </div>
    </div>
  `;
}

/* ============================================================
   PHASE 2 MINIGAME ("ĐO ĐÚNG DÁNG, QUAY ĐÚNG QUÀ")
   ============================================================ */
function openMinigameModal() {
  renderMinigameBody();
  document.getElementById('minigameModal').classList.add('open');
}

function renderMinigameBody(latestPrize = null) {
  const body = document.getElementById('minigameBody');
  const prizeLegend = MINIGAME_PRIZES.map((p) => `<div class="wheel-legend-item">${p.label}</div>`).join('');

  body.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; font-size:12.5px; margin-bottom:8px;">
      <span>Lượt quay hiện có: <strong style="color:var(--navy);">${state.spinsLeft} lượt</strong></span>
      <span style="color:var(--text-muted);">100% trúng quà</span>
    </div>
    <div class="wheel-stage">
      <div class="wheel-pointer"></div>
      <div id="wheelDisc" class="wheel-disc" style="transform: rotate(${state.wheelAngle}deg);">
        <div class="wheel-center">ViFIT</div>
      </div>
    </div>
    ${
      latestPrize
        ? `<div class="wheel-result">
            <strong>Chúc mừng! Bạn trúng: ${latestPrize.label}</strong><br/>
            <span>${latestPrize.detail} (Mã: <strong>${latestPrize.code}</strong>)</span>
          </div>`
        : ''
    }
    <div class="wheel-legend">${prizeLegend}</div>
    <button type="button" class="btn btn-primary btn-block" onclick="spinWheel()" ${state.spinsLeft <= 0 || state.isSpinning ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>
      ${state.isSpinning ? 'Đang quay...' : state.spinsLeft > 0 ? 'Quay ngay' : 'Hết lượt (Đặt lịch đo hoặc bật FIT ID để nhận thêm)'}
    </button>
    <p style="font-size:11.5px; color:var(--text-muted); margin-top:10px; text-align:center;">
      +1 lượt khi đặt lịch đo FIT ID · +1 lượt khi kích hoạt FIT ID · +1 lượt cho đơn từ 550.000đ.
    </p>
  `;
}

function spinWheel() {
  if (state.isSpinning || state.spinsLeft <= 0) return;
  state.isSpinning = true;
  state.spinsLeft -= 1;
  updateSpinCountUI();

  const prizeIndex = Math.floor(Math.random() * MINIGAME_PRIZES.length);
  const segmentAngle = 360 / MINIGAME_PRIZES.length;
  const targetOffset = 360 - (prizeIndex * segmentAngle + segmentAngle / 2);
  state.wheelAngle += 1440 + targetOffset - (state.wheelAngle % 360);

  const disc = document.getElementById('wheelDisc');
  if (disc) disc.style.transform = `rotate(${state.wheelAngle}deg)`;

  setTimeout(() => {
    state.isSpinning = false;
    const prize = MINIGAME_PRIZES[prizeIndex];
    state.wonPrizes.unshift(prize);
    renderMinigameBody(prize);
    showToast(`✓ Bạn vừa trúng: ${prize.label}`);
  }, 3250);
}

/* ============================================================
   PHASE 4 "VỪA DÁNG" GIFT CARD MODAL (OCT 20)
   ============================================================ */
function openGiftCardModal() {
  renderGiftCardBody();
  document.getElementById('giftCardModal').classList.add('open');
}

function renderGiftCardBody() {
  const isCorporate = state.giftQty >= 10;
  const rawTotal = state.giftDenom * state.giftQty;
  const finalTotal = isCorporate ? Math.round(rawTotal * 0.9) : rawTotal;

  document.getElementById('giftCardBody').innerHTML = `
    <p style="font-size:13px; color:var(--text-secondary);">
      Món quà 20/10 tinh tế bao gồm trải nghiệm đo FIT ID 15 phút và mua sắm trang phục ViFIT. Doanh nghiệp đặt từ <strong>10 thẻ</strong> được giảm ngay <strong>10%</strong>.
    </p>
    <div class="gift-option-grid">
      <button type="button" class="gift-option ${state.giftDenom === 500000 ? 'active' : ''}" onclick="state.giftDenom=500000; renderGiftCardBody();">
        <div style="font-size:11px; color:var(--gold-dark); font-weight:600;">MỆNH GIÁ</div>
        <strong style="font-size:17px; color:var(--navy);">500.000đ</strong>
      </button>
      <button type="button" class="gift-option ${state.giftDenom === 1000000 ? 'active' : ''}" onclick="state.giftDenom=1000000; renderGiftCardBody();">
        <div style="font-size:11px; color:var(--gold-dark); font-weight:600;">MỆNH GIÁ</div>
        <strong style="font-size:17px; color:var(--navy);">1.000.000đ</strong>
      </button>
    </div>
    <div class="form-group">
      <label for="giftQtyInput">Số lượng thẻ (từ 10 thẻ giảm 10%)</label>
      <input id="giftQtyInput" type="number" min="1" max="100" class="form-control" value="${state.giftQty}" oninput="state.giftQty=Math.max(1, Number(this.value)||1); renderGiftCardBody();" />
    </div>
    <div class="stock-pill" style="margin-top:8px;">
      ${isCorporate ? `✓ Áp dụng ưu đãi doanh nghiệp -10% (${state.giftQty} thẻ): ${formatVND(finalTotal)}` : `Tổng cộng (${state.giftQty} thẻ kèm phong bì Deep Navy): ${formatVND(finalTotal)}`}
    </div>
    <button type="button" class="btn btn-primary btn-block" onclick="addGiftCardToCart()">
      Thêm Thẻ quà tặng vào giỏ — ${formatVND(finalTotal)}
    </button>
  `;
}

function addGiftCardToCart() {
  const isCorporate = state.giftQty >= 10;
  const rawTotal = state.giftDenom * state.giftQty;
  const finalTotal = isCorporate ? Math.round(rawTotal * 0.9) : rawTotal;

  state.cart.push({
    cartId: Date.now() + Math.random(),
    name: `Thẻ quà tặng "Vừa Dáng" (${formatVND(state.giftDenom)} × ${state.giftQty})`,
    image: 'images/packaging-box.jpg',
    price: finalTotal,
    color: isCorporate ? 'Doanh nghiệp (-10%)' : 'Hộp quà 20/10 Deep Navy',
    size: '',
    fitNote: 'Bao gồm 15p đo FIT ID + mua sắm ViFIT',
    boxFee: 0,
    formalBox: true,
    needsHub: false,
    isGiftCard: true
  });

  updateCartBadge();
  closeModal('giftCardModal');
  openCartDrawer();
}

/* ============================================================
   ZALO OA FIT ID + CAREER CLUB + ZNS TRACKER MODAL
   ============================================================ */
function openFitIdModal(tab = 'profile') {
  state.zaloTab = tab;
  document.getElementById('zaloTabProfile').classList.toggle('active', tab === 'profile');
  document.getElementById('zaloTabClub').classList.toggle('active', tab === 'club');
  document.getElementById('zaloTabTracker').classList.toggle('active', tab === 'tracker');
  renderZaloBody();
  document.getElementById('fitIdModal').classList.add('open');
}

function switchZaloTab(tab) {
  openFitIdModal(tab);
}

function copyReferralCode(code) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).catch(() => {});
  }
  showToast(`✓ Đã sao chép mã giới thiệu ${code}`);
}

function renderZaloBody() {
  const body = document.getElementById('zaloModalBody');

  if (state.zaloTab === 'profile') {
    if (state.fitProfile) {
      const p = state.fitProfile;
      body.innerHTML = `
        <div class="fit-id-card-visual">
          <div style="font-size:11px; color:var(--gold-light); font-weight:600; letter-spacing:0.12em;">FIT ID · CẬP NHẬT DÁNG NÀNG (6 THÁNG)</div>
          <div style="font-size:18px; font-weight:800; margin-top:2px;">${p.name}</div>
          <div style="font-size:12px; opacity:0.8;">${p.id} · Nhắc đo lại: ${p.nextRemeasureDate}</div>
          <div class="fit-card-stats">
            <div><span>Cao</span><strong>${p.height}cm</strong></div>
            <div><span>Nặng</span><strong>${p.weight}kg</strong></div>
            <div><span>Eo</span><strong>${p.waist}cm</strong></div>
            <div><span>Hông</span><strong>${p.hip}cm</strong></div>
          </div>
        </div>
        <div class="stock-pill" style="margin-bottom:12px;">
          Nhắc lịch 6 tháng "Cập nhật dáng nàng": Đo lại miễn phí + nhận voucher cho đơn kế tiếp.
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-primary btn-sm" style="flex:1;" onclick="renderProfileForm()">Cập nhật số đo</button>
          <button class="btn btn-outline btn-sm" onclick="state.fitProfile=null; updateFitIdUI(); updatePaydayUI(); renderProducts(); renderZaloBody();">Xóa hồ sơ</button>
        </div>
      `;
    } else {
      renderProfileForm();
    }
  } else if (state.zaloTab === 'club') {
    const activeTier = state.fitProfile ? state.fitProfile.tier : 'Tân Binh';
    const refCode = state.fitProfile ? `FIT-${state.fitProfile.id.slice(-4)}` : 'FIT-NEW27';
    body.innerHTML = `
      <div style="font-size:11px; color:var(--gold-dark); font-weight:600; letter-spacing:0.14em; text-transform:uppercase;">VIFIT CAREER CLUB</div>
      <h4 style="font-family:var(--font-display); font-size:22px; color:var(--navy); margin-bottom:4px;">Cùng nàng tiến bước</h4>
      <p style="font-size:12.5px; color:var(--text-secondary);">
        Hạng hiện tại: <strong style="color:var(--navy);">${activeTier}</strong> · Đặc quyền miễn phí vi chỉnh IFIT, mở sớm BST mới, quà sinh nhật và ưu đãi riêng 11.11 – 12.12.
      </p>
      <div class="club-tiers">
        <div class="club-tier ${activeTier === 'Tân Binh' ? 'active' : ''}">
          <strong>Tân Binh</strong>
          <span>Rookie</span>
        </div>
        <div class="club-tier ${activeTier === 'Bước Tiến' ? 'active' : ''}">
          <strong>Bước Tiến</strong>
          <span>Rising</span>
        </div>
        <div class="club-tier ${activeTier === 'Vững Vàng' ? 'active' : ''}">
          <strong>Vững Vàng</strong>
          <span>Giao nhanh</span>
        </div>
      </div>

      <div class="referral-box">
        <strong style="font-size:13px; color:var(--navy);">Fit cùng bạn thân (Referral)</strong>
        <p style="font-size:12px; color:var(--text-secondary); margin-top:3px;">
          Chia sẻ mã cho đồng nghiệp: khi bạn mua đơn từ 550.000đ, cả hai cùng nhận quà từ ViFIT.
        </p>
        <div class="referral-code-row">
          <span class="referral-code">${refCode}</span>
          <button type="button" class="btn btn-primary btn-sm" onclick="copyReferralCode('${refCode}')">Sao chép mã</button>
        </div>
      </div>

      <div class="referral-box">
        <strong style="font-size:13px; color:var(--navy);">Bước tiến mới (#BuocTienCungVIFIT)</strong>
        <p style="font-size:12px; color:var(--text-secondary); margin-top:3px;">
          Chia sẻ cột mốc thăng chức cùng trang phục ViFIT trên LinkedIn/Facebook để nhận voucher + 1 lượt vi chỉnh miễn phí. Top 3 bài viết mỗi tháng nhận trọn 1 bộ trang phục mới.
        </p>
      </div>
    `;
  } else {
    const steps = ['1. Tiếp nhận & Ghim số đo FIT ID', '2. Vi chỉnh IFIT tại Xưởng Vùng', '3. Đóng hộp Deep Navy', '4. Giao tận nơi (24–48h)'];
    const prizesHtml = state.wonPrizes.length
      ? `<div style="background:var(--success-bg); padding:12px; margin-bottom:12px; font-size:12.5px;">
          <strong style="color:var(--success);">Quà Minigame 08/03 đã trúng:</strong><br/>
          ${state.wonPrizes.map((w) => `• ${w.label} (Mã: <strong>${w.code}</strong>)`).join('<br/>')}
        </div>`
      : '';

    const appts = state.appointments
      .map(
        (a) => `<div style="background:var(--bg-alabaster); border:1px solid var(--border); padding:12px; margin-bottom:12px; font-size:12.5px;">
          <strong>Lịch đo FIT ID ${a.code}</strong> · ${a.occasion} (${a.date})<br/>${a.store}
        </div>`
      )
      .join('');

    const orders = state.orders
      .map(
        (o, idx) => `
        <div style="border:1px solid var(--border); padding:14px; margin-bottom:12px;">
          <div style="font-weight:700; font-size:13.5px; color:var(--ink-900);">Đơn ${o.code}</div>
          <div style="font-size:12px; color:var(--text-secondary);">${o.itemsSummary}</div>
          <div class="zns-timeline">
            ${steps
              .map((s, i) => `<div class="zns-step ${i < o.statusStep ? 'done' : i === o.statusStep ? 'current' : ''}">${i < o.statusStep ? '✓ ' : ''}${s}</div>`)
              .join('')}
          </div>
          ${o.statusStep < 3 ? `<button class="btn btn-zalo btn-sm btn-block" style="margin-top:10px;" onclick="state.orders[${idx}].statusStep++; renderZaloBody();">Cập nhật bước tiếp theo →</button>` : ''}
        </div>`
      )
      .join('');

    body.innerHTML = prizesHtml + appts + orders;
  }
}

function renderProfileForm() {
  const p = state.fitProfile || { name: '', phone: '', height: 158, weight: 49, waist: 64, hip: 90 };
  document.getElementById('zaloModalBody').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
      <strong style="font-size:14px;">Số đo FIT ID</strong>
      <button type="button" class="btn btn-zalo btn-sm" onclick="toggleDemoProfile(); renderZaloBody();">Điền mẫu Minh Anh</button>
    </div>
    <form onsubmit="saveProfile(event)">
      <div class="form-grid">
        <div class="form-group"><label>Họ tên</label><input id="fpName" class="form-control" value="${p.name}" placeholder="Nguyễn Minh Anh" required /></div>
        <div class="form-group"><label>Số Zalo</label><input id="fpPhone" class="form-control" value="${p.phone}" placeholder="090x xxx xxx" required /></div>
        <div class="form-group"><label>Cao (cm)</label><input id="fpHeight" type="number" class="form-control" value="${p.height}" required /></div>
        <div class="form-group"><label>Nặng (kg)</label><input id="fpWeight" type="number" class="form-control" value="${p.weight}" required /></div>
        <div class="form-group"><label>Eo (cm)</label><input id="fpWaist" type="number" class="form-control" value="${p.waist}" required /></div>
        <div class="form-group"><label>Hông (cm)</label><input id="fpHip" type="number" class="form-control" value="${p.hip}" required /></div>
      </div>
      <label class="checkbox-row" style="margin-bottom:12px;">
        <input type="checkbox" checked required />
        <span style="font-size:12px; color:var(--text-secondary);">Đồng ý lưu bảo mật trên Zalo OA và nhận nhắc lịch "Cập nhật dáng nàng" miễn phí sau 6 tháng.</span>
      </label>
      <button type="submit" class="btn btn-primary btn-block">Lưu FIT ID (+1 lượt quay 08/03)</button>
    </form>
  `;
}

function saveProfile(e) {
  e.preventDefault();
  state.fitProfile = {
    id: 'VF-2027-' + Math.floor(1000 + Math.random() * 9000),
    name: document.getElementById('fpName').value.trim(),
    phone: document.getElementById('fpPhone').value.trim(),
    height: Number(document.getElementById('fpHeight').value),
    weight: Number(document.getElementById('fpWeight').value),
    waist: Number(document.getElementById('fpWaist').value),
    hip: Number(document.getElementById('fpHip').value),
    fitPref: 'Vừa vặn',
    nextRemeasureDate: '07/06/2027',
    tier: 'Tân Binh'
  };
  if (!state.fitIdSpinAwarded) {
    state.fitIdSpinAwarded = true;
    state.spinsLeft += 1;
    updateSpinCountUI();
  }
  updateFitIdUI();
  updatePaydayUI();
  renderProducts();
  renderZaloBody();
  showToast('✓ Đã lưu hồ sơ FIT ID & tự động ghi danh Career Club');
}

/* ============================================================
   FREE 15-MIN FIT ID BOOKING (READY APPOINTMENT)
   ============================================================ */
function selectOccasion(btn) {
  document.querySelectorAll('#milestoneChips .milestone-chip').forEach((c) => c.classList.remove('active'));
  btn.classList.add('active');
  state.selectedOccasion = btn.dataset.occasion;
}

function updateAppointmentStockPreview() {
  const store = document.getElementById('raStore')?.value || 'Lê Lợi, Q.1 (TP.HCM)';
  const size = state.fitProfile ? `Size ${computeSkuFitMatch(PRODUCTS[0], state.fitProfile).recommendedSize}` : 'đủ size XS–XL';
  const el = document.getElementById('raStockText');
  if (el) el.textContent = `✓ Miễn phí đo FIT ID 15 phút (${size}) tại ${store} · +1 lượt quay Minigame 08/03.`;
}

function submitReadyAppointment(e) {
  e.preventDefault();
  const code = 'FIT-' + Math.floor(1000 + Math.random() * 9000);
  const store = document.getElementById('raStore').value;
  const date = document.getElementById('raDate').value;
  state.appointments.unshift({ code, store, date, occasion: state.selectedOccasion });
  if (!state.apptSpinAwarded) {
    state.apptSpinAwarded = true;
    state.spinsLeft += 1;
    updateSpinCountUI();
  }
  document.getElementById('raConfirmDetail').textContent = `Mã ${code} · ${state.selectedOccasion} (${date}) tại ${store}.`;
  document.getElementById('raConfirmationBox').style.display = 'block';
  showToast(`✓ Đã đặt lịch đo FIT ID ${code} (+1 lượt quay 08/03)`);
}

/* ============================================================
   HELPERS & INIT
   ============================================================ */
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
function backdropClose(e, id) { if (e.target.id === id) document.getElementById(id).classList.remove('open'); }

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const d = new Date();
  d.setDate(d.getDate() + 5);
  const dateInput = document.getElementById('raDate');
  if (dateInput) dateInput.value = d.toISOString().split('T')[0];
  updateFitIdUI();
  updatePaydayUI();
  updateSpinCountUI();
  renderProducts();
  updateCartBadge();
});
