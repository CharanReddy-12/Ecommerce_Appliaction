/* ===================================================
   CART.JS — NexTech Cart Page Logic
   Covers: Render items, qty controls, remove,
           coupon codes, totals, checkout, savings
   =================================================== */

/* ─── Re-use PRODUCTS list from script.js ─── */
/* cart.js loads after script.js, so PRODUCTS is available */

/* ───────────────── COUPONS ───────────────── */
const COUPONS = {
  NEXTECH10: 10,   // 10% off
  SAVE20:    20,   // 20% off
  FLAT500:   null, // special — flat ₹500
  WELCOME15: 15    // 15% off
};
let appliedCoupon   = null;
let couponDiscount  = 0;   // amount in ₹

/* ───────────────── HELPERS ───────────────── */
const fmt = (n) => "₹" + Number(n).toLocaleString("en-IN");

function getProductById(id) {
  return (typeof PRODUCTS !== "undefined" ? PRODUCTS : []).find(p => p.id === id);
}

/* ───────────────── RENDER CART ───────────────── */
function renderCart() {
  const cart       = JSON.parse(localStorage.getItem("nextech_cart") || "[]");
  const emptyEl    = document.getElementById("emptyCart");
  const contentEl  = document.getElementById("cartContent");
  const listEl     = document.getElementById("cartItemsList");

  if (!listEl) return;
  listEl.innerHTML = "";

  if (cart.length === 0) {
    if (emptyEl)   emptyEl.style.display    = "block";
    if (contentEl) contentEl.style.display  = "none";
    return;
  }

  if (emptyEl)   emptyEl.style.display    = "none";
  if (contentEl) contentEl.style.display  = "grid";

  cart.forEach(item => {
    const product = getProductById(item.id);
    if (!product) return;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.id = `cart-row-${item.id}`;
    row.innerHTML = `
      <div class="ci-product">
        <div class="ci-img">
          <img src="${product.image}" alt="${product.title}"
               onerror="this.src='https://via.placeholder.com/80x80/0d1b2a/00d4ff?text=Img'"/>
        </div>
        <div class="ci-info">
          <div class="ci-title">${product.title}</div>
          <div class="ci-cat">${product.category}</div>
        </div>
      </div>

      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)" title="Decrease">
          <i class="fas fa-minus"></i>
        </button>
        <span class="qty-val" id="qty-${item.id}">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)" title="Increase">
          <i class="fas fa-plus"></i>
        </button>
      </div>

      <div class="ci-unit-price">${fmt(product.price)}</div>
      <div class="ci-total-price" id="total-${item.id}">${fmt(product.price * item.qty)}</div>

      <button class="ci-remove" onclick="removeItem(${item.id})" title="Remove">
        <i class="fas fa-trash-alt"></i>
      </button>`;

    listEl.appendChild(row);
  });

  updateSummary(cart);
  updateCartBadge();
}

/* ───────────────── CHANGE QTY ───────────────── */
function changeQty(id, delta) {
  let cart = JSON.parse(localStorage.getItem("nextech_cart") || "[]");
  const item = cart.find(c => c.id === id);
  if (!item) return;

  item.qty = Math.max(1, Math.min(10, item.qty + delta));

  // Update display without full re-render
  const qtyEl   = document.getElementById(`qty-${id}`);
  const totalEl = document.getElementById(`total-${id}`);
  const product  = getProductById(id);
  if (qtyEl)   qtyEl.textContent   = item.qty;
  if (totalEl && product) totalEl.textContent = fmt(product.price * item.qty);

  localStorage.setItem("nextech_cart", JSON.stringify(cart));
  updateSummary(cart);
  updateCartBadge();
}

/* ───────────────── REMOVE ITEM ───────────────── */
function removeItem(id) {
  let cart = JSON.parse(localStorage.getItem("nextech_cart") || "[]");
  const row = document.getElementById(`cart-row-${id}`);

  // Animate out
  if (row) {
    row.style.transition = "opacity 0.3s, transform 0.3s";
    row.style.opacity    = "0";
    row.style.transform  = "translateX(20px)";
  }

  setTimeout(() => {
    cart = cart.filter(c => c.id !== id);
    localStorage.setItem("nextech_cart", JSON.stringify(cart));
    showToast("Item removed from cart", "warning");
    renderCart();
  }, 300);
}

/* ───────────────── SUMMARY / TOTALS ───────────────── */
function updateSummary(cart) {
  let subtotal    = 0;
  let originalSum = 0;

  cart.forEach(item => {
    const product = getProductById(item.id);
    if (!product) return;
    subtotal    += product.price         * item.qty;
    originalSum += product.originalPrice * item.qty;
  });

  const shipping      = subtotal >= 999 ? 0 : 99;
  const productSaving = originalSum - subtotal;          // saving from product discounts
  const couponSave    = couponDiscount;
  const totalDiscount = productSaving + couponSave;
  const grandTotal    = subtotal + shipping - couponSave;

  // Update DOM
  setText("subtotal",    fmt(subtotal));
  setText("shipping",    shipping === 0 ? "FREE" : fmt(shipping));
  setText("discountAmt", "-" + fmt(totalDiscount));
  setText("grandTotal",  fmt(Math.max(0, grandTotal)));

  // Savings card
  const savingsCard = document.getElementById("savingsCard");
  const savingsAmt  = document.getElementById("savingsAmt");
  if (savingsCard && savingsAmt) {
    if (totalDiscount > 0) {
      savingsCard.style.display = "flex";
      savingsAmt.textContent    = fmt(totalDiscount);
    } else {
      savingsCard.style.display = "none";
    }
  }
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

/* ───────────────── COUPON ───────────────── */
function applyCoupon() {
  const input = document.getElementById("couponInput");
  if (!input) return;
  const code = input.value.trim().toUpperCase();

  if (!code) {
    showToast("Please enter a coupon code", "error");
    return;
  }

  if (appliedCoupon === code) {
    showToast(`Coupon ${code} is already applied`, "warning");
    return;
  }

  if (!(code in COUPONS)) {
    showToast("Invalid coupon code. Try NEXTECH10 or SAVE20", "error");
    return;
  }

  const cart     = JSON.parse(localStorage.getItem("nextech_cart") || "[]");
  let subtotal   = cart.reduce((s, item) => {
    const p = getProductById(item.id);
    return s + (p ? p.price * item.qty : 0);
  }, 0);

  // FLAT500 is a fixed amount
  if (code === "FLAT500") {
    couponDiscount = Math.min(500, subtotal);
  } else {
    couponDiscount = Math.round(subtotal * COUPONS[code] / 100);
  }

  appliedCoupon = code;
  showToast(`🎉 Coupon ${code} applied! You save ${fmt(couponDiscount)}`, "success");
  input.value = "";
  updateSummary(cart);
}

/* ───────────────── CHECKOUT ───────────────── */
function checkout() {
  const session = JSON.parse(localStorage.getItem("nextech_session") || "null");
  if (!session || !session.loggedIn) {
    showToast("Please sign in to proceed to checkout", "warning");
    setTimeout(() => { window.location.href = "login.html"; }, 1200);
    return;
  }
  const cart = JSON.parse(localStorage.getItem("nextech_cart") || "[]");
  if (cart.length === 0) {
    showToast("Your cart is empty!", "error");
    return;
  }
  // Simulate checkout
  showToast("🎉 Order placed successfully! Thank you.", "success");
  setTimeout(() => {
    localStorage.removeItem("nextech_cart");
    window.location.href = "index.html";
  }, 2000);
}

/* ───────────────── BADGE & TOAST (cart page) ───────────────── */
function updateCartBadge() {
  const cart  = JSON.parse(localStorage.getItem("nextech_cart") || "[]");
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll("#cartBadge").forEach(b => b.textContent = total);
}

function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const icons = {
    success: "fa-check-circle",
    error:   "fa-times-circle",
    warning: "fa-exclamation-triangle",
    info:    "fa-info-circle"
  };
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("fadeout");
    setTimeout(() => toast.remove(), 350);
  }, 3200);
}

/* ───────────────── INIT ───────────────── */
document.addEventListener("DOMContentLoaded", () => {
  // Theme & nav are handled by script.js (loaded before cart.js)
  renderCart();
});
