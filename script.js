/* =====================================================
   SCRIPT.JS — NexTech | All images from Unsplash
   (guaranteed hotlink-safe, no CORS issues)
   ===================================================== */

/* ─────────────── PRODUCT DATA (25 products) ─────────────── */
/* All images use source.unsplash.com which always returns a photo */
const PRODUCTS = [
  {
    id: 1,
    category: "smartphones",
    title: "Apple iPhone 16 Pro Max 256GB Titanium",
    price: 134900,
    originalPrice: 149900,
    discount: 10,
    rating: 4.9,
    reviews: 8420,
    image:
      "https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?w=400&h=400&fit=crop&q=80",
    badge: "new",
    hot: false,
  },
  {
    id: 2,
    category: "smartphones",
    title: "Samsung Galaxy S24 Ultra 512GB Titanium Black",
    price: 89999,
    originalPrice: 134999,
    discount: 33,
    rating: 4.8,
    reviews: 6130,
    image:
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop&q=80",
    badge: "sale",
    hot: true,
  },
  {
    id: 3,
    category: "smartphones",
    title: "OnePlus 12 Pro 256GB Flowy Emerald",
    price: 64999,
    originalPrice: 74999,
    discount: 13,
    rating: 4.7,
    reviews: 3280,
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop&q=80",
    badge: "",
    hot: false,
  },
  {
    id: 4,
    category: "laptops",
    title: 'Apple MacBook Pro 14" M4 Chip 16GB 512GB',
    price: 214900,
    originalPrice: 249900,
    discount: 14,
    rating: 4.9,
    reviews: 5210,
    image:
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=400&fit=crop&q=80",
    badge: "new",
    hot: true,
  },
  {
    id: 5,
    category: "laptops",
    title: "Dell XPS 15 Intel Core i9 RTX 4070 32GB",
    price: 189990,
    originalPrice: 219990,
    discount: 14,
    rating: 4.7,
    reviews: 2140,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop&q=80",
    badge: "",
    hot: false,
  },
  {
    id: 6,
    category: "laptops",
    title: "ASUS ROG Zephyrus G14 AMD Ryzen 9 RX 7900M",
    price: 149990,
    originalPrice: 174990,
    discount: 14,
    rating: 4.6,
    reviews: 1870,
    image:
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=400&fit=crop&q=80",
    badge: "hot",
    hot: true,
  },
  {
    id: 7,
    category: "headphones",
    title: "Sony WH-1000XM5 Wireless Noise Cancelling",
    price: 24990,
    originalPrice: 34990,
    discount: 28,
    rating: 4.8,
    reviews: 9870,
    image:
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop&q=80",
    badge: "sale",
    hot: true,
  },
  {
    id: 8,
    category: "headphones",
    title: "Apple AirPods Pro 2nd Gen USB-C MagSafe",
    price: 24900,
    originalPrice: 29900,
    discount: 17,
    rating: 4.7,
    reviews: 12400,
    image:
      "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=400&fit=crop&q=80",
    badge: "",
    hot: false,
  },
  {
    id: 9,
    category: "headphones",
    title: "Bose QuietComfort Ultra Over-Ear Headphones",
    price: 32990,
    originalPrice: 39990,
    discount: 17,
    rating: 4.7,
    reviews: 3450,
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop&q=80",
    badge: "",
    hot: false,
  },
  {
    id: 10,
    category: "smartwatches",
    title: "Apple Watch Series 10 GPS+Cellular 46mm",
    price: 44900,
    originalPrice: 51900,
    discount: 13,
    rating: 4.8,
    reviews: 7650,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&q=80",
    badge: "new",
    hot: true,
  },
  {
    id: 11,
    category: "smartwatches",
    title: "Samsung Galaxy Watch 7 Pro 47mm Titanium",
    price: 37999,
    originalPrice: 49999,
    discount: 24,
    rating: 4.6,
    reviews: 2890,
    image:
      "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=400&h=400&fit=crop&q=80",
    badge: "sale",
    hot: false,
  },
  {
    id: 12,
    category: "smartwatches",
    title: "Garmin Fenix 7X Pro Solar GPS Smartwatch",
    price: 64990,
    originalPrice: 79990,
    discount: 19,
    rating: 4.7,
    reviews: 1560,
    image:
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop&q=80",
    badge: "",
    hot: false,
  },
  {
    id: 13,
    category: "cameras",
    title: "Sony Alpha A7 IV Full-Frame Mirrorless Camera",
    price: 199990,
    originalPrice: 239990,
    discount: 17,
    rating: 4.9,
    reviews: 2340,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop&q=80",
    badge: "",
    hot: true,
  },
  {
    id: 14,
    category: "cameras",
    title: "Canon EOS R6 Mark II Mirrorless 24.2MP",
    price: 174990,
    originalPrice: 199990,
    discount: 12,
    rating: 4.8,
    reviews: 1780,
    image:
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=400&fit=crop&q=80",
    badge: "",
    hot: false,
  },
  {
    id: 15,
    category: "gaming",
    title: "Sony PlayStation 5 Digital Edition CFI-2000",
    price: 44990,
    originalPrice: 54990,
    discount: 18,
    rating: 4.9,
    reviews: 18200,
    image:
      "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop&q=80",
    badge: "hot",
    hot: true,
  },
  {
    id: 16,
    category: "gaming",
    title: "Microsoft Xbox Series X 1TB Carbon Black",
    price: 49990,
    originalPrice: 58990,
    discount: 15,
    rating: 4.7,
    reviews: 9340,
    image:
      "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400&h=400&fit=crop&q=80",
    badge: "",
    hot: false,
  },
  {
    id: 17,
    category: "gaming",
    title: "Razer DeathAdder V3 HyperSpeed Gaming Mouse",
    price: 7999,
    originalPrice: 10999,
    discount: 27,
    rating: 4.6,
    reviews: 5430,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop&q=80",
    badge: "sale",
    hot: false,
  },
  {
    id: 18,
    category: "tablets",
    title: 'Apple iPad Pro 13" M4 Wi-Fi 256GB Space Black',
    price: 109900,
    originalPrice: 124900,
    discount: 12,
    rating: 4.9,
    reviews: 4320,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop&q=80",
    badge: "new",
    hot: true,
  },
  {
    id: 19,
    category: "tablets",
    title: "Samsung Galaxy Tab S9 Ultra 5G 512GB",
    price: 99999,
    originalPrice: 124999,
    discount: 20,
    rating: 4.8,
    reviews: 3100,
    image:
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=400&fit=crop&q=80",
    badge: "sale",
    hot: false,
  },
  {
    id: 20,
    category: "speakers",
    title: "Sonos Era 300 Spatial Audio Smart Speaker",
    price: 39990,
    originalPrice: 49990,
    discount: 20,
    rating: 4.7,
    reviews: 1450,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop&q=80",
    badge: "",
    hot: false,
  },
  {
    id: 21,
    category: "speakers",
    title: "JBL Charge 5 Portable Waterproof BT Speaker",
    price: 14999,
    originalPrice: 19999,
    discount: 25,
    rating: 4.6,
    reviews: 6780,
    image:
      "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=400&h=400&fit=crop&q=80",
    badge: "sale",
    hot: true,
  },
  {
    id: 22,
    category: "monitors",
    title: 'LG 27" 4K UHD IPS Monitor 144Hz Nano IPS',
    price: 34990,
    originalPrice: 44990,
    discount: 22,
    rating: 4.7,
    reviews: 2890,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop&q=80",
    badge: "",
    hot: false,
  },
  {
    id: 23,
    category: "monitors",
    title: 'Samsung Odyssey G9 49" DQHD Curved 240Hz',
    price: 109990,
    originalPrice: 134990,
    discount: 18,
    rating: 4.8,
    reviews: 1230,
    image:
      "https://images.unsplash.com/photo-1593640408182-31c228ef4efb?w=400&h=400&fit=crop&q=80",
    badge: "hot",
    hot: true,
  },
  {
    id: 24,
    category: "accessories",
    title: "Anker 240W GaN USB-C 4-Port Fast Charger",
    price: 6999,
    originalPrice: 9999,
    discount: 30,
    rating: 4.6,
    reviews: 4560,
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&h=400&fit=crop&q=80",
    badge: "sale",
    hot: false,
  },
  {
    id: 25,
    category: "accessories",
    title: "Samsung T7 Shield 1TB Portable SSD USB 3.2",
    price: 9999,
    originalPrice: 14999,
    discount: 33,
    rating: 4.7,
    reviews: 3400,
    image:
      "https://images.unsplash.com/photo-1597138804456-e7dca7f59d54?w=400&h=400&fit=crop&q=80",
    badge: "sale",
    hot: false,
  },
];

/* ─────────────── STATE ─────────────── */
let currentCategory = "all";
let currentSearch = "";
let currentSort = "default";
let wishlist = JSON.parse(localStorage.getItem("nextech_wishlist") || "[]");
let cart = JSON.parse(localStorage.getItem("nextech_cart") || "[]");

/* ─────────────── LOADER ─────────────── */
window.addEventListener("load", () => {
  setTimeout(() => {
    const l = document.getElementById("loader");
    if (l) {
      l.style.opacity = "0";
      setTimeout(() => (l.style.display = "none"), 500);
    }
  }, 1800);
});

/* ─────────────── THEME ─────────────── */
function initTheme() {
  const t = localStorage.getItem("nextech_theme") || "dark";
  document.documentElement.setAttribute("data-theme", t);
  updateThemeIcon(t);
}
function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme");
  const next = cur === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("nextech_theme", next);
  updateThemeIcon(next);
}
function updateThemeIcon(t) {
  const i = document.getElementById("themeIcon");
  if (i) i.className = t === "dark" ? "fas fa-moon" : "fas fa-sun";
}

/* ─────────────── NAV / AUTH ─────────────── */
function initNav() {
  const session = JSON.parse(localStorage.getItem("nextech_session") || "null");
  const navUser = document.getElementById("navUser");
  const mAuth = document.getElementById("mobileAuthLink");

  if (session?.loggedIn && navUser) {
    const initials = session.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
    navUser.innerHTML = `
      <div class="user-pill">
        <div class="user-avatar">${initials}</div>
        <span>${session.name.split(" ")[0]}</span>
        <button class="logout-btn" onclick="logout()" title="Logout"><i class="fas fa-sign-out-alt"></i></button>
      </div>`;
    if (mAuth) {
      mAuth.innerHTML = `<i class="fas fa-sign-out-alt"></i> Logout`;
      mAuth.onclick = (e) => {
        e.preventDefault();
        logout();
      };
    }
  }
}
function logout() {
  localStorage.removeItem("nextech_session");
  showToast("Logged out successfully", "success");
  setTimeout(() => location.reload(), 800);
}

/* ─────────────── CART BADGE ─────────────── */
function updateCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document
    .querySelectorAll("#cartBadge, #cartBadgeMobile")
    .forEach((b) => (b.textContent = total));
  document
    .querySelectorAll("#wishBadge")
    .forEach((b) => (b.textContent = wishlist.length));
}

/* ─────────────── CAROUSEL ─────────────── */
let slideIndex = 0,
  slideTimer,
  SLIDE_COUNT = 4;

function initCarousel() {
  const dotsEl = document.getElementById("carouselDots");
  if (!dotsEl) return;
  for (let i = 0; i < SLIDE_COUNT; i++) {
    const d = document.createElement("div");
    d.className = "dot" + (i === 0 ? " active" : "");
    d.onclick = () => goToSlide(i);
    dotsEl.appendChild(d);
  }
  updateProgress();
  startAutoSlide();
}
function goToSlide(n) {
  slideIndex = (n + SLIDE_COUNT) % SLIDE_COUNT;
  const track = document.getElementById("carouselTrack");
  if (track) track.style.transform = `translateX(-${slideIndex * 100}%)`;
  document
    .querySelectorAll(".dot")
    .forEach((d, i) => d.classList.toggle("active", i === slideIndex));
  updateProgress();
}
function nextSlide() {
  clearInterval(slideTimer);
  goToSlide(slideIndex + 1);
  startAutoSlide();
}
function prevSlide() {
  clearInterval(slideTimer);
  goToSlide(slideIndex - 1);
  startAutoSlide();
}
function startAutoSlide() {
  slideTimer = setInterval(() => goToSlide(slideIndex + 1), 5000);
}
function updateProgress() {
  const p = document.getElementById("carouselProgress");
  if (p) p.style.width = `${((slideIndex + 1) / SLIDE_COUNT) * 100}%`;
}

/* ─────────────── COUNTDOWN ─────────────── */
function initCountdown() {
  if (!document.getElementById("cdH")) return;
  let total = 8 * 3600 + 34 * 60 + 22;
  const tick = () => {
    if (total <= 0) total = 12 * 3600;
    document.getElementById("cdH").textContent = String(
      Math.floor(total / 3600),
    ).padStart(2, "0");
    document.getElementById("cdM").textContent = String(
      Math.floor((total % 3600) / 60),
    ).padStart(2, "0");
    document.getElementById("cdS").textContent = String(total % 60).padStart(
      2,
      "0",
    );
    total--;
  };
  tick();
  setInterval(tick, 1000);
}

/* ─────────────── STARS ─────────────── */
function renderStars(r) {
  let s = "";
  for (let i = 1; i <= 5; i++) s += i <= Math.round(r) ? "★" : "☆";
  return s;
}

/* ─────────────── PRODUCTS ─────────────── */
function getFiltered() {
  let list = [...PRODUCTS];
  if (currentCategory !== "all")
    list = list.filter((p) => p.category === currentCategory);
  if (currentSearch.trim()) {
    const q = currentSearch.toLowerCase();
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }
  switch (currentSort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
    case "discount":
      list.sort((a, b) => b.discount - a.discount);
      break;
  }
  return list;
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const noRes = document.getElementById("noResults");
  const cnt = document.getElementById("productCount");
  if (!grid) return;

  const list = getFiltered();
  grid.innerHTML = "";

  if (list.length === 0) {
    if (noRes) noRes.style.display = "flex";
    return;
  }
  if (noRes) noRes.style.display = "none";
  if (cnt)
    cnt.textContent = `Showing ${list.length} product${list.length !== 1 ? "s" : ""}`;

  list.forEach((p, idx) => {
    const inWish = wishlist.includes(p.id);
    const card = document.createElement("div");
    card.className = "product-card";
    card.style.animationDelay = `${Math.min(idx * 0.06, 0.5)}s`;

    let badges = "";
    if (p.badge === "sale")
      badges += `<span class="badge-tag sale">SALE</span>`;
    if (p.badge === "new") badges += `<span class="badge-tag new">NEW</span>`;
    if (p.hot) badges += `<span class="badge-tag hot">🔥 HOT</span>`;

    card.innerHTML = `
      <div class="card-badges">${badges}</div>
      <button class="wishlist-btn ${inWish ? "active" : ""}" onclick="toggleWishlist(${p.id},this)">
        <i class="${inWish ? "fas" : "far"} fa-heart"></i>
      </button>
      <div class="card-img-wrap">
        <img class="card-img" 
             src="${p.image}"
             alt="${p.title}"
             loading="lazy"
             onerror="this.onerror=null;this.src='https://placehold.co/300x300/0d1b2a/00d4ff?text=${encodeURIComponent(p.category)}'"/>
        <div class="card-img-overlay">
          <button class="quick-add" onclick="addToCart(${p.id})"><i class="fas fa-cart-plus"></i> Quick Add</button>
        </div>
      </div>
      <div class="card-body">
        <div class="card-cat">${p.category}</div>
        <div class="card-title">${p.title}</div>
        <div class="card-rating">
          <span class="stars-disp">${renderStars(p.rating)}</span>
          <span class="rating-val">${p.rating}</span>
          <span class="rating-cnt">(${p.reviews.toLocaleString()})</span>
        </div>
        <div class="card-price">
          <span class="price-new">₹${p.price.toLocaleString()}</span>
          <span class="price-old">₹${p.originalPrice.toLocaleString()}</span>
          <span class="price-pct">${p.discount}% off</span>
        </div>
      </div>
      <div class="card-actions">
        <button class="btn-add" onclick="addToCart(${p.id})"><i class="fas fa-cart-plus"></i> Add to Cart</button>
        <button class="btn-buy" onclick="buyNow(${p.id})"><i class="fas fa-bolt"></i> Buy Now</button>
      </div>`;
    grid.appendChild(card);
  });
}

/* ─────────────── FILTER / SEARCH / SORT ─────────────── */
function filterCategory(cat) {
  currentCategory = cat;
  document.querySelectorAll(".cat-pill").forEach((b) => {
    b.classList.toggle("active", b.dataset.cat === cat);
  });
  const sel = document.getElementById("catSelect");
  if (sel) sel.value = cat === "all" ? "" : cat;
  renderProducts();
  const sec = document.getElementById("trendingSection");
  if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
}

function handleSearch() {
  currentSearch = document.getElementById("searchInput")?.value || "";
  const catSel = document.getElementById("catSelect")?.value || "";
  currentCategory = catSel || "all";
  renderProducts();
}

function sortProducts() {
  currentSort = document.getElementById("sortSelect")?.value || "default";
  renderProducts();
}

/* ─────────────── WISHLIST ─────────────── */
function toggleWishlist(id, btn) {
  const idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    btn.classList.add("active");
    btn.innerHTML = `<i class="fas fa-heart"></i>`;
    showToast("Added to wishlist ❤️", "success");
  } else {
    wishlist.splice(idx, 1);
    btn.classList.remove("active");
    btn.innerHTML = `<i class="far fa-heart"></i>`;
    showToast("Removed from wishlist", "warning");
  }
  localStorage.setItem("nextech_wishlist", JSON.stringify(wishlist));
  updateCartBadge();
}

/* ─────────────── CART ─────────────── */
function addToCart(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const ex = cart.find((c) => c.id === id);
  if (ex) {
    ex.qty++;
    showToast(`Qty updated — ${p.title.slice(0, 30)}...`, "success");
  } else {
    cart.push({ id, qty: 1 });
    showToast(`Added to cart — ${p.title.slice(0, 30)}...`, "success");
  }
  localStorage.setItem("nextech_cart", JSON.stringify(cart));
  updateCartBadge();
  /* animate badge */
  const b = document.getElementById("cartBadge");
  if (b) {
    b.classList.remove("pop");
    void b.offsetWidth;
    b.classList.add("pop");
  }
}
function addToCartById(id) {
  addToCart(id);
}
function buyNow(id) {
  addToCart(id);
  setTimeout(() => (window.location.href = "cart.html"), 500);
}

/* ─────────────── NEWSLETTER ─────────────── */
function subscribeNewsletter() {
  const inp = document.getElementById("nlEmail");
  if (!inp) return;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim())) {
    showToast("Please enter a valid email address", "error");
    return;
  }
  showToast("🎉 Subscribed! Welcome to the NexTech family.", "success");
  inp.value = "";
}

/* ─────────────── TOAST ─────────────── */
function showToast(msg, type = "info") {
  const c = document.getElementById("toastContainer");
  if (!c) return;
  const icons = {
    success: "fa-check-circle",
    error: "fa-times-circle",
    warning: "fa-exclamation-triangle",
    info: "fa-info-circle",
  };
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  t.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i><span>${msg}</span>`;
  c.appendChild(t);
  setTimeout(() => {
    t.classList.add("fadeout");
    setTimeout(() => t.remove(), 350);
  }, 3000);
}

/* ─────────────── MOBILE MENU ─────────────── */
function toggleMobileMenu() {
  const d = document.getElementById("mobileDrawer");
  const b = document.getElementById("drawerBackdrop");
  const h = document.getElementById("hamburger");
  [d, b].forEach((el) => el?.classList.toggle("open"));
  if (h) h.classList.toggle("active");
  document.body.style.overflow = d?.classList.contains("open") ? "hidden" : "";
}

/* ─────────────── SCROLL ─────────────── */
window.addEventListener("scroll", () => {
  const btn = document.getElementById("scrollTop");
  if (btn) btn.classList.toggle("visible", window.scrollY > 400);
  const nav = document.getElementById("navbar");
  if (nav) nav.classList.toggle("scrolled", window.scrollY > 10);
});

/* ─────────────── INIT ─────────────── */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNav();
  updateCartBadge();
  renderProducts();
  initCarousel();
  initCountdown();
});
