/**
 * ĐÁ WEB — TẦNG LITE (Landing Page + Kho Dự Án Demo Google Sheets)
 * Chỉnh sửa thông tin thương hiệu & link API tại khối SITE_CONFIG bên dưới.
 */

// ==========================================================================
// 1. CẤU HÌNH THƯƠNG HIỆU & API (SỬA 1 CHỖ CẬP NHẬT TOÀN TRANG)
// ==========================================================================
const SITE_CONFIG = {
  // TODO: ĐIỀN THÔNG TIN THẬT CỦA BẠN TẠI ĐÂY
  brandName: 'ĐÁ WEB',
  founderName: 'Trần N Như Thạch',
  founderRole: 'Founder ĐÁ WEB · Web Developer & UI/UX',
  founderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  location: 'Phục vụ toàn quốc · Làm việc trực tiếp 1-1',
  zaloPhone: '0838939524',       // Chỉ nhập số (không dấu cách)
  phoneDisplay: '0838 939 524',  // Định dạng hiển thị đẹp
  email: 'tnn.thach297@gmail.com',
  workingHours: '08:00 – 21:00 (Thứ 2 – Chủ nhật)',

  // Giá tham khảo gói dịch vụ (có thể đổi thành "Liên hệ" nếu muốn)
  litePrice: '1.500.000đ',
  proPrice: '3.500.000đ',

  // TODO: DÁN LINK API GOOGLE APPS SCRIPT THẬT VÀO ĐÂY
  // Hướng dẫn lấy link trong file google-apps-script.js
  // Ví dụ: 'https://script.google.com/macros/s/AKfycb.../exec'
  apiURL: 'https://script.google.com/macros/s/AKfycbz0Gh0pUUW7f-LpH_vQyXKMyn2Ofr3HcvsHvLooPMhr3d9RH-zpMEDOwtnhBKKvPdaT/exec'
};

// ==========================================================================
// 2. DỮ LIỆU MẪU (FALLBACK KHI CHƯA DÁN LINK API GOOGLE SHEETS)
// Khớp đúng Schema chuẩn ĐÁ WEB: id, tenMon, giaBan, phanLoai, moTa, trangThai, linkAnh (+ linkDemo)
// ==========================================================================
const FALLBACK_DEMOS = [
  {
    id: 'demo-01',
    tenMon: 'Quán Cà Phê Rang Xay — Web App Đặt Món',
    giaBan: 'Gói PRO',
    phanLoai: 'Cà phê',
    moTa: 'Giao diện 4 tab như app di động, giỏ hàng 3 chạm, tích điểm SĐT và trang Admin có chuông báo đơn Real-time.',
    trangThai: 'Bán chạy',
    linkAnh: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
    linkDemo: 'https://example.com/demo-cafe'
  },
  {
    id: 'demo-02',
    tenMon: 'Tiệm Trà Sữa Pastel — Menu Online',
    giaBan: 'Gói PRO',
    phanLoai: 'Trà sữa',
    moTa: 'Thực đơn đọc từ Google Sheets, lọc topping & dòng trà cực nhanh, khách chọn món và chốt đơn thẳng qua Zalo.',
    trangThai: 'Món mới',
    linkAnh: 'https://ibb.co/PGdCXpDN',
    linkDemo: 'https://subin-cafe.vercel.app/'
  },
  {
    id: 'demo-03',
    tenMon: 'Tiệm Hoa Tươi Thủ Công — Kho Mẫu Đặt Nhanh',
    giaBan: 'Gói LITE',
    phanLoai: 'Tiệm hoa',
    moTa: 'Bố cục tôn ảnh hoa, lọc theo dịp tặng (Sinh nhật, Khai trương, Cưới), tự động dẫn khách sang Zalo gửi mẫu.',
    trangThai: 'Bán chạy',
    linkAnh: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=800&q=80',
    linkDemo: 'https://example.com/demo-hoa'
  },
  {
    id: 'demo-04',
    tenMon: 'Spa & Chăm Sóc Da — Bảng Giá & Đặt Lịch',
    giaBan: 'Gói LITE',
    phanLoai: 'Spa',
    moTa: 'Tông màu dịu mắt tạo niềm tin, niêm yết liệu trình rõ ràng kèm form đặt lịch gửi thẳng về email chủ tiệm.',
    trangThai: 'Có sẵn',
    linkAnh: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    linkDemo: 'https://example.com/demo-spa'
  },
  {
    id: 'demo-05',
    tenMon: 'Tiệm Bánh Ngọt & Bánh Kem — Đặt Trước',
    giaBan: 'Gói PRO',
    phanLoai: 'Bán hàng',
    moTa: 'Cho phép khách chọn size bánh, ghi chú chữ viết lên bánh và chủ tiệm nhận thông báo đơn mới tức thì.',
    trangThai: 'Món mới',
    linkAnh: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    linkDemo: 'https://example.com/demo-banh'
  },
  {
    id: 'demo-06',
    tenMon: 'Quán Ăn Địa Phương — Menu QR Tại Bàn',
    giaBan: 'Gói LITE',
    phanLoai: 'Cà phê',
    moTa: 'Khách quét mã QR tại bàn là xem ngay menu có ảnh rõ nét, không tốn tiền in lại menu giấy khi đổi giá.',
    trangThai: 'Có sẵn',
    linkAnh: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    linkDemo: 'https://example.com/demo-quanan'
  }
];

// Ảnh dự phòng gọn nhẹ dạng SVG khi link ảnh lỗi hoặc mất mạng
const PLACEHOLDER_IMG =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">' +
      '<rect width="800" height="600" fill="#F3F1EC"/>' +
      '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#71717A" font-family="sans-serif" font-size="28" font-weight="600">ĐÁ WEB DEMO</text>' +
    '</svg>'
  );

const FETCH_TIMEOUT_MS = 6000;
const FORM_TIMEOUT_MS = 10000;

// ==========================================================================
// 3. TRẠNG THÁI ỨNG DỤNG & HÀM TIỆN ÍCH AN TOÀN
// ==========================================================================
let allDemos = [];
let activeCategory = 'all';
let searchKeyword = '';
let isShowingFallbackNotice = false;

const menuListEl = document.getElementById('menu-list');
const filterBarEl = document.getElementById('category-filters');
const searchInputEl = document.getElementById('demo-search');
const catalogCountEl = document.getElementById('catalog-count');
const emptyStateEl = document.getElementById('empty-state');
const resetFilterBtn = document.getElementById('reset-filter-btn');

/**
 * Chỉ chấp nhận URL http:// hoặc https:// hợp lệ (chống javascript:, data:, XSS).
 */
function sanitizeHttpUrl(url) {
  const trimmed = String(url ?? '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
  } catch {
    return '';
  }
  return '';
}

/**
 * Tạo link Zalo an toàn, tự lọc bỏ dấu cách/ký tự định dạng trong zaloPhone.
 */
function getZaloBaseUrl() {
  const digits = String(SITE_CONFIG.zaloPhone ?? '').replace(/\D/g, '');
  return digits ? `https://zalo.me/${digits}` : '';
}

/**
 * Chuẩn hóa chuỗi tiếng Việt không dấu để tìm kiếm (vd: "ca phe" khớp "Cà phê", "dat" khớp "Đặt").
 */
function normalizeSearchText(str) {
  return String(str ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

/**
 * Chuẩn hóa danh sách demo theo đúng Schema ĐÁ WEB.
 */
function normalizeDemos(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter((item) => item && typeof item === 'object' && String(item.tenMon ?? '').trim() !== '')
    .map((item, idx) => {
      const rawId = item.id !== undefined && item.id !== null ? String(item.id).trim() : '';
      return {
        id: rawId || `row-${idx + 1}`,
        tenMon: String(item.tenMon ?? '').trim(),
        giaBan: String(item.giaBan ?? '').trim(),
        phanLoai: String(item.phanLoai ?? '').trim() || 'Khác',
        moTa: String(item.moTa ?? '').trim(),
        trangThai: String(item.trangThai ?? '').trim() || 'Có sẵn',
        linkAnh: sanitizeHttpUrl(item.linkAnh) || PLACEHOLDER_IMG,
        linkDemo: sanitizeHttpUrl(item.linkDemo)
      };
    });
}

function applyImageFallback(img) {
  if (!img || img.dataset.fallbackApplied === '1') return;
  img.dataset.fallbackApplied = '1';
  img.src = PLACEHOLDER_IMG;
}

async function fetchWithTimeout(url, options, timeoutMs) {
  if (typeof AbortController === 'undefined') {
    return fetch(url, options);
  }
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
  }
}

// ==========================================================================
// 4. ĐỔ THÔNG TIN THƯƠNG HIỆU TỪ SITE_CONFIG
// ==========================================================================
function hydrateSiteConfig() {
  const zaloUrl = getZaloBaseUrl();

  if (zaloUrl) {
    document.querySelectorAll('[data-zalo-link]').forEach((el) => {
      el.setAttribute('href', zaloUrl);
    });
  }

  document.querySelectorAll('[data-bind]').forEach((el) => {
    const key = el.getAttribute('data-bind');
    if (key && SITE_CONFIG[key] !== undefined && SITE_CONFIG[key] !== null && String(SITE_CONFIG[key]).trim() !== '') {
      el.textContent = String(SITE_CONFIG[key]).trim();
    }
  });

  document.querySelectorAll('[data-bind-src]').forEach((el) => {
    const key = el.getAttribute('data-bind-src');
    if (key && SITE_CONFIG[key]) {
      const safeSrc = sanitizeHttpUrl(SITE_CONFIG[key]) || PLACEHOLDER_IMG;
      el.addEventListener('error', () => applyImageFallback(el), { once: true });
      el.setAttribute('src', safeSrc);
      if (el.complete && el.naturalWidth === 0) {
        applyImageFallback(el);
      }
    }
  });

  document.querySelectorAll('[data-bind-href="emailHref"]').forEach((el) => {
    const email = String(SITE_CONFIG.email ?? '').trim();
    if (email) {
      el.setAttribute('href', `mailto:${email}`);
    }
  });
}

// ==========================================================================
// 5. TẢI DỮ LIỆU TỪ GOOGLE SHEETS API (CÓ TIMEOUT & FALLBACK AN TOÀN)
// ==========================================================================
async function loadDemos() {
  const apiURL = sanitizeHttpUrl(SITE_CONFIG.apiURL);
  if (!apiURL) {
    allDemos = normalizeDemos(FALLBACK_DEMOS);
    initCatalog(false, false);
    return;
  }

  try {
    const res = await fetchWithTimeout(apiURL, { method: 'GET' }, FETCH_TIMEOUT_MS);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const text = await res.text();
    if (!text || !text.trim()) {
      throw new Error('Phản hồi API rỗng');
    }

    let raw;
    try {
      raw = JSON.parse(text);
    } catch {
      throw new Error('Phản hồi API không phải JSON hợp lệ');
    }

    const list = Array.isArray(raw)
      ? raw
      : raw && typeof raw === 'object' && Array.isArray(raw.data)
        ? raw.data
        : [];

    const normalized = normalizeDemos(list);

    if (normalized.length === 0) {
      throw new Error('Sheet chưa có dữ liệu');
    }

    allDemos = normalized;
    initCatalog(true, true);
  } catch (err) {
    const reason = err && err.name === 'AbortError'
      ? `Quá thời gian chờ (${FETCH_TIMEOUT_MS}ms)`
      : (err && err.message) || 'Lỗi không xác định';
    console.warn('[ĐÁ WEB] Không tải được Google Sheets API, đang dùng dữ liệu mẫu:', reason);
    allDemos = normalizeDemos(FALLBACK_DEMOS);
    initCatalog(false, true);
  }
}

function initCatalog(isLive, hasConfiguredApi) {
  isShowingFallbackNotice = !isLive && hasConfiguredApi;
  if (activeCategory !== 'all' && !allDemos.some((item) => item.phanLoai === activeCategory)) {
    activeCategory = 'all';
  }
  renderCategoryFilters();
  renderDemos();
}

// ==========================================================================
// 6. BỘ LỌC DANH MỤC & RENDER KHO DEMO
// ==========================================================================
function setActiveCategory(category, shouldFocus = false) {
  activeCategory = category;
  if (filterBarEl) {
    filterBarEl.querySelectorAll('.filter-btn').forEach((b) => {
      const selected = b.dataset.category === category;
      b.classList.toggle('is-active', selected);
      b.setAttribute('aria-selected', String(selected));
      b.tabIndex = selected ? 0 : -1;
      if (selected && shouldFocus) {
        b.focus();
      }
    });
  }
  renderDemos();
}

function renderCategoryFilters() {
  if (!filterBarEl) return;
  const categories = [...new Set(allDemos.map((item) => item.phanLoai).filter(Boolean))];
  filterBarEl.innerHTML = '';

  const allBtn = createFilterButton('all', 'Tất cả', activeCategory === 'all');
  filterBarEl.appendChild(allBtn);

  categories.forEach((cat) => {
    filterBarEl.appendChild(createFilterButton(cat, cat, activeCategory === cat));
  });
}

function createFilterButton(value, label, isActive) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `filter-btn${isActive ? ' is-active' : ''}`;
  btn.dataset.category = value;
  btn.setAttribute('role', 'tab');
  btn.setAttribute('aria-selected', String(isActive));
  btn.tabIndex = isActive ? 0 : -1;
  btn.textContent = label;

  btn.addEventListener('click', () => {
    setActiveCategory(value, false);
  });

  return btn;
}

// Điều hướng bàn phím chuẩn WAI-ARIA Tabs (ArrowLeft, ArrowRight, Home, End)
if (filterBarEl) {
  filterBarEl.addEventListener('keydown', (e) => {
    const tabs = Array.from(filterBarEl.querySelectorAll('.filter-btn[role="tab"]'));
    if (tabs.length === 0) return;

    const currentIdx = tabs.indexOf(document.activeElement);
    if (currentIdx === -1) return;

    let nextIdx = -1;
    if (e.key === 'ArrowRight') {
      nextIdx = (currentIdx + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (currentIdx - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = tabs.length - 1;
    }

    if (nextIdx !== -1) {
      e.preventDefault();
      const targetTab = tabs[nextIdx];
      setActiveCategory(targetTab.dataset.category || 'all', true);
    }
  });
}

function getBadgeClass(status) {
  const s = normalizeSearchText(status);
  if (s.includes('ban chay') || s.includes('hot')) return 'is-hot';
  if (s.includes('moi') || s.includes('new')) return 'is-new';
  if (s.includes('het') || s.includes('tam')) return 'is-out';
  return '';
}

function formatPriceLabel(giaBan) {
  const cleaned = String(giaBan ?? '').trim();
  if (!cleaned) return '';
  if (/^\d+$/.test(cleaned)) {
    return `${Number(cleaned).toLocaleString('vi-VN')}đ`;
  }
  return cleaned;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Xử lý lỗi tải ảnh bằng event delegation (capture phase vì sự kiện error không bubble)
if (menuListEl) {
  menuListEl.addEventListener(
    'error',
    (e) => {
      const target = e.target;
      if (target && target.tagName === 'IMG') {
        applyImageFallback(target);
      }
    },
    true
  );
}

function renderDemos() {
  if (!menuListEl) return;

  const kw = normalizeSearchText(searchKeyword);

  const filtered = allDemos.filter((item) => {
    const matchCat = activeCategory === 'all' || item.phanLoai === activeCategory;
    const matchSearch =
      !kw ||
      normalizeSearchText(item.tenMon).includes(kw) ||
      normalizeSearchText(item.moTa).includes(kw) ||
      normalizeSearchText(item.phanLoai).includes(kw) ||
      normalizeSearchText(item.giaBan).includes(kw);
    return matchCat && matchSearch;
  });

  if (catalogCountEl) {
    const suffix = isShowingFallbackNotice ? ' (đang hiển thị dữ liệu mẫu)' : '';
    catalogCountEl.textContent = `Hiển thị ${filtered.length} / ${allDemos.length} mẫu dự án demo${suffix}`;
  }

  if (filtered.length === 0) {
    menuListEl.innerHTML = '';
    if (emptyStateEl) emptyStateEl.hidden = false;
    return;
  }

  if (emptyStateEl) emptyStateEl.hidden = true;
  const zaloBase = getZaloBaseUrl();
  const orderHref = zaloBase || '#lien-he';
  const orderExternalAttrs = zaloBase ? ' target="_blank" rel="noopener noreferrer"' : '';

  menuListEl.innerHTML = filtered
    .map((item) => {
      const status = item.trangThai;
      const showBadge = status && normalizeSearchText(status) !== 'co san';
      const badgeClass = getBadgeClass(status);
      const priceLabel = formatPriceLabel(item.giaBan);
      const safeDemoLink = sanitizeHttpUrl(item.linkDemo);
      const safeThumbSrc = sanitizeHttpUrl(item.linkAnh) || PLACEHOLDER_IMG;

      return `
        <article class="demo-card">
          <div class="demo-thumb">
            <img
              src="${escapeHtml(safeThumbSrc)}"
              alt="${escapeHtml(item.tenMon)}"
              loading="lazy"
              width="800"
              height="600"
            >
            ${showBadge ? `<span class="demo-badge ${badgeClass}">${escapeHtml(status)}</span>` : ''}
          </div>

          <div class="demo-body">
            <div class="demo-meta-row">
              <span class="demo-cat">${escapeHtml(item.phanLoai)}</span>
              ${priceLabel ? `<span class="demo-tier">${escapeHtml(priceLabel)}</span>` : ''}
            </div>

            <h3>${escapeHtml(item.tenMon)}</h3>
            <p class="demo-desc">${escapeHtml(item.moTa)}</p>

            <div class="demo-actions">
              ${
                safeDemoLink
                  ? `<a href="${escapeHtml(safeDemoLink)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Xem Demo ↗</a>`
                  : `<span class="btn btn-secondary btn-sm" aria-disabled="true" style="opacity:0.6;pointer-events:none;">Sắp ra mắt</span>`
              }
              <a href="${escapeHtml(orderHref)}"${orderExternalAttrs} class="btn btn-primary btn-sm" data-order-demo="${escapeHtml(item.tenMon)}">
                Làm mẫu này
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

// ==========================================================================
// 7. TÌM KIẾM & FORM LIÊN HỆ (FORMSPREE)
// ==========================================================================
if (searchInputEl) {
  searchInputEl.addEventListener('input', (e) => {
    searchKeyword = e.target.value || '';
    renderDemos();
  });
}

if (resetFilterBtn) {
  resetFilterBtn.addEventListener('click', () => {
    activeCategory = 'all';
    searchKeyword = '';
    if (searchInputEl) searchInputEl.value = '';
    renderCategoryFilters();
    renderDemos();
  });
}

// Xử lý gửi form mượt bằng fetch (không chuyển trang nếu đã gắn Formspree thật)
const contactForm = document.getElementById('contact-form');
const formStatusEl = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    const action = (contactForm.getAttribute('action') || '').trim();
    if (!action || action.includes('YOUR_FORMSPREE_ID') || !sanitizeHttpUrl(action)) {
      e.preventDefault();
      if (formStatusEl) {
        formStatusEl.className = 'form-status is-error';
        formStatusEl.textContent = 'Form đang ở chế độ mẫu (chưa dán link Formspree). Bạn vui lòng bấm nút Zalo để nhắn trực tiếp nhé!';
      }
      return;
    }

    e.preventDefault();
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Đang gửi...';
    }
    if (formStatusEl) {
      formStatusEl.className = 'form-status';
      formStatusEl.textContent = '';
    }

    try {
      const response = await fetchWithTimeout(
        action,
        {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { Accept: 'application/json' }
        },
        FORM_TIMEOUT_MS
      );

      if (response.ok) {
        contactForm.reset();
        if (formStatusEl) {
          formStatusEl.className = 'form-status is-success';
          formStatusEl.textContent = 'Đã gửi thành công! Tôi sẽ liên hệ lại với bạn sớm nhất.';
        }
      } else {
        throw new Error('Gửi thất bại');
      }
    } catch {
      if (formStatusEl) {
        formStatusEl.className = 'form-status is-error';
        formStatusEl.textContent = 'Có lỗi kết nối. Bạn vui lòng bấm nút Zalo ở góc dưới để được hỗ trợ ngay.';
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Gửi yêu cầu tư vấn';
      }
    }
  });
}

// Khởi chạy
hydrateSiteConfig();
loadDemos();
