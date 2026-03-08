// Product data
const PRODUCTS = [
  { id: 1, name: "Wireless Bluetooth Headphones", price: 2499, mrp: 3199, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80", category: "Electronics", brand: "SoundMax", rating: 4.8, description: "Premium noise-cancelling wireless headphones with 30-hour battery life." },
  { id: 2, name: "Smart Watch Pro", price: 4999, mrp: 5999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", category: "Electronics", brand: "TechFit", rating: 4.5, description: "Fitness tracking, heart rate monitor, and smartphone notifications." },
  { id: 3, name: "Leather Laptop Backpack", price: 1899, mrp: 2699, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80", category: "Accessories", brand: "UrbanGear", rating: 4.9, description: "Durable leather backpack with laptop compartment." },
  { id: 4, name: "LED Desk Lamp", price: 899, mrp: 1199, image: "https://images.unsplash.com/photo-1507473886375-c6a805f64280?w=400&q=80", category: "Home Decor", brand: "BrightLife", rating: 4.3, description: "Adjustable brightness and color temperature." },
  { id: 5, name: "Running Shoes", price: 3299, mrp: 4499, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", category: "Shoes", brand: "RunFast", rating: 4.7, description: "Lightweight running shoes with cushioned sole." },
  { id: 6, name: "Bluetooth Speaker", price: 1599, mrp: 1999, image: "https://images.unsplash.com/photo-1545454670-7fcf10110515?w=400&q=80", category: "Electronics", brand: "SoundMax", rating: 4.6, description: "Portable waterproof speaker with 12-hour playback." },
  { id: 7, name: "Cotton T-Shirt", price: 599, mrp: 799, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80", category: "Fashion", brand: "ComfortWear", rating: 4.4, description: "Soft organic cotton t-shirt." },
  { id: 8, name: "Coffee Maker", price: 3499, mrp: 4299, image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&q=80", category: "Gadgets", brand: "BrewMaster", rating: 4.8, description: "Programmable coffee maker with thermal carafe." },
  { id: 9, name: "Wireless Earbuds", price: 1999, mrp: 2799, image: "https://images.unsplash.com/photo-1598331668826-20cecc596b86?w=400&q=80", category: "Electronics", brand: "SoundMax", rating: 4.5, description: "True wireless earbuds with charging case." },
  { id: 10, name: "Minimalist Watch", price: 3499, mrp: 4499, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80", category: "Accessories", brand: "TimeCraft", rating: 4.7, description: "Slim design with leather strap." },
  { id: 11, name: "Canvas Sneakers", price: 2499, mrp: 3299, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&q=80", category: "Shoes", brand: "StreetStyle", rating: 4.6, description: "Comfortable everyday sneakers." },
  { id: 12, name: "Table Lamp", price: 1299, mrp: 1699, image: "https://images.unsplash.com/photo-1507473886375-c6a805f64280?w=400&q=80", category: "Home Decor", brand: "BrightLife", rating: 4.2, description: "Modern table lamp for bedroom." },
];

const CATEGORIES = ["Electronics", "Fashion", "Shoes", "Accessories", "Home Decor", "Gadgets"];

// Cart (localStorage)
const CART_KEY = "store_cart";
const WALLET_KEY = "store_wallet";
const WALLET_TXN_KEY = "store_wallet_txn";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  } catch {
    return [];
  }
}

function setCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  updateCartBadge();
}

function addToCart(productId, quantity = 1) {
  const cart = getCart();
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty = (existing.qty || 1) + quantity;
  } else {
    cart.push({ id: productId, qty: quantity, name: product.name, price: product.price, image: product.image });
  }
  setCart(cart);
}

function removeFromCart(productId) {
  setCart(getCart().filter(i => i.id !== productId));
}

function updateCartQty(productId, qty) {
  if (qty < 1) {
    removeFromCart(productId);
    return;
  }
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.qty = qty;
    setCart(cart);
  }
}

function getCartCount() {
  return getCart().reduce((sum, i) => sum + (i.qty || 1), 0);
}

function getCartTotal() {
  return getCart().reduce((sum, i) => sum + (i.price * (i.qty || 1)), 0);
}

function updateCartBadge() {
  const badge = document.querySelector(".cart-count");
  if (badge) {
    const n = getCartCount();
    badge.textContent = n;
    badge.style.display = n ? "inline" : "none";
  }
}

// Wallet (mock)
function getWallet() {
  return Number(localStorage.getItem(WALLET_KEY) || "5000");
}

function setWallet(amount) {
  localStorage.setItem(WALLET_KEY, String(amount));
}

function getWalletTxns() {
  try {
    return JSON.parse(localStorage.getItem(WALLET_TXN_KEY) || "[]");
  } catch {
    return [];
  }
}

function addWalletTxn(description, amount, status) {
  const txns = getWalletTxns();
  txns.unshift({
    date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    description,
    amount,
    status,
  });
  localStorage.setItem(WALLET_TXN_KEY, JSON.stringify(txns.slice(0, 20)));
}

// Helpers
function getProduct(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}

function formatPrice(n) {
  return "₹" + n.toLocaleString("en-IN");
}

function discountPercent(price, mrp) {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = "";
  for (let i = 0; i < full; i++) html += '<span class="star full">★</span>';
  if (half) html += '<span class="star half">★</span>';
  for (let i = full + (half ? 1 : 0); i < 5; i++) html += '<span class="star">★</span>';
  return html;
}

function renderProductCard(product, options = {}) {
  const showRating = options.showRating !== false;
  const showDiscount = options.showDiscount !== false;
  const d = product.mrp ? discountPercent(product.price, product.mrp) : 0;
  return `
    <article class="product-card" data-id="${product.id}">
      ${d && showDiscount ? `<span class="badge">${d}% OFF</span>` : ""}
      <a href="product.html?id=${product.id}" class="product-card-link">
        <img src="${product.image}" alt="${product.name}" class="product-card-img" />
        <h3 class="product-card-title">${product.name}</h3>
        ${showRating ? `<div class="product-card-rating">${renderStars(product.rating)} <span>${product.rating}</span></div>` : ""}
        <div class="product-card-price">
          ${formatPrice(product.price)}
          ${product.mrp ? `<span class="mrp">${formatPrice(product.mrp)}</span>` : ""}
        </div>
      </a>
      <div class="product-card-actions">
        <button type="button" class="btn btn-add-cart" data-id="${product.id}">Add to Cart</button>
        <a href="product.html?id=${product.id}" class="btn btn-view">View Details</a>
      </div>
    </article>
  `;
}

// Initialize cart badge on load
document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
});
