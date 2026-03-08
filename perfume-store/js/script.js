// Product data: gender (Men|Women|Kids|Unisex), ageGroup (Kids|Teen|Adults), longevity (Light|Medium|Long Lasting|Extra Long), occasion array
const PRODUCTS = [
  { id: 1, name: "Midnight Rose", brand: "Chanel", price: 8990, mrp: 10990, image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&q=80", gender: "Women", fragranceType: "Floral", collection: "Luxury Collection", rating: 4.9, longevity: "Long Lasting", ageGroup: "Adults", occasion: ["Daily Wear", "Date Night"], premium: true, topNotes: "Rose, Bergamot", middleNotes: "Jasmine, Peony", baseNotes: "Oud, Sandalwood, Musk", description: "A captivating blend of Bulgarian rose and oud. Long-lasting luxury for the modern woman.", isNew: false },
  { id: 2, name: "Sapphire Noir", brand: "Dior", price: 12490, mrp: 14990, image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&q=80", gender: "Men", fragranceType: "Woody", collection: "Men's Perfumes", rating: 4.8, longevity: "Extra Long", ageGroup: "Adults", occasion: ["Office", "Date Night"], premium: true, topNotes: "Lavender, Cardamom", middleNotes: "Cedar, Vetiver", baseNotes: "Leather, Amber, Musk", description: "Bold and sophisticated. Woody and spicy with a touch of leather.", isNew: false },
  { id: 3, name: "Éclat de Citron", brand: "Gucci", price: 2490, mrp: 2990, image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&q=80", gender: "Unisex", fragranceType: "Citrus", collection: "Travel Size", rating: 4.6, longevity: "Medium", ageGroup: "Adults", occasion: ["Daily Wear", "Office", "Summer"], premium: false, topNotes: "Lemon, Bergamot, Neroli", middleNotes: "Orange Blossom", baseNotes: "White Musk, Cedar", description: "Bright and refreshing. Perfect for day wear.", isNew: false },
  { id: 4, name: "Velvet Bloom", brand: "Tom Ford", price: 10490, mrp: 12490, image: "https://images.unsplash.com/photo-1595425970377-c8fbcd1cacd8?w=400&q=80", gender: "Women", fragranceType: "Floral", collection: "Luxury Collection", rating: 4.9, longevity: "Long Lasting", ageGroup: "Adults", occasion: ["Date Night", "Party", "Wedding"], premium: true, topNotes: "Peony, Freesia", middleNotes: "Rose, Tuberose", baseNotes: "Vanilla, Cashmeran", description: "Opulent floral bouquet with a creamy dry-down.", isNew: false },
  { id: 5, name: "Ember & Smoke", brand: "Versace", price: 9490, mrp: 11490, image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&q=80", gender: "Men", fragranceType: "Woody", collection: "Men's Perfumes", rating: 4.7, longevity: "Long Lasting", ageGroup: "Adults", occasion: ["Winter", "Party"], premium: true, topNotes: "Black Pepper, Incense", middleNotes: "Cypress, Guaiac Wood", baseNotes: "Vanilla, Tonka Bean", description: "Warm, smoky, and unforgettable.", isNew: false },
  { id: 6, name: "Ocean Breeze", brand: "Chanel", price: 5490, mrp: 6990, image: "https://images.unsplash.com/photo-1619994121345-2212ee2d3256?w=400&q=80", gender: "Unisex", fragranceType: "Aquatic", collection: "Unisex Fragrances", rating: 4.5, longevity: "Medium", ageGroup: "Adults", occasion: ["Daily Wear", "Summer"], premium: false, topNotes: "Sea Salt, Lemon", middleNotes: "Jasmine, Lily", baseNotes: "Musk, Driftwood", description: "Clean and aquatic. A breath of fresh air.", isNew: false },
  { id: 7, name: "Royal Oud", brand: "Chanel", price: 15990, mrp: 18990, image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&q=80", gender: "Men", fragranceType: "Oriental", collection: "Luxury Collection", rating: 4.9, longevity: "Extra Long", ageGroup: "Adults", occasion: ["Winter", "Date Night"], premium: true, topNotes: "Saffron, Bergamot", middleNotes: "Oud, Rose", baseNotes: "Sandalwood, Amber", description: "Rare oud and spices. For the connoisseur.", isNew: false },
  { id: 8, name: "Nuit Blanche", brand: "Dior", price: 11990, mrp: 13990, image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&q=80", gender: "Women", fragranceType: "Oriental", collection: "Limited Edition", rating: 4.8, longevity: "Long Lasting", ageGroup: "Adults", occasion: ["Party", "Date Night"], premium: true, topNotes: "Blackcurrant, Saffron", middleNotes: "Jasmine, Ylang", baseNotes: "Patchouli, Vanilla", description: "Mysterious and alluring. A scent for the night.", isNew: true },
  { id: 9, name: "Spice Route", brand: "Gucci", price: 7990, mrp: 9490, image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&q=80", gender: "Unisex", fragranceType: "Spicy", collection: "Gift Sets", rating: 4.6, longevity: "Medium", ageGroup: "Adults", occasion: ["Winter", "Party"], premium: false, topNotes: "Cinnamon, Ginger", middleNotes: "Clove, Nutmeg", baseNotes: "Sandalwood, Vanilla", description: "Warm spices and exotic woods.", isNew: true },
  { id: 10, name: "Pure Jasmine", brand: "Tom Ford", price: 6490, mrp: 7990, image: "https://images.unsplash.com/photo-1595425970377-c8fbcd1cacd8?w=400&q=80", gender: "Women", fragranceType: "Floral", collection: "Women's Perfumes", rating: 4.7, longevity: "Medium", ageGroup: "Adults", occasion: ["Daily Wear", "Office"], premium: false, topNotes: "Jasmine", middleNotes: "Jasmine Absolute", baseNotes: "Musk", description: "Single-note jasmine. Timeless elegance.", isNew: true },
  { id: 11, name: "Cedar & Sage", brand: "Versace", price: 4490, mrp: 5490, image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&q=80", gender: "Men", fragranceType: "Fresh", collection: "Men's Perfumes", rating: 4.5, longevity: "Light", ageGroup: "Adults", occasion: ["Daily Wear", "Office", "Summer"], premium: false, topNotes: "Sage, Lemon", middleNotes: "Lavender", baseNotes: "Cedar, Vetiver", description: "Crisp and refined. Everyday luxury.", isNew: true },
  { id: 12, name: "Golden Hour", brand: "Dior", price: 13490, mrp: 15990, image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&q=80", gender: "Unisex", fragranceType: "Sweet", collection: "Luxury Collection", rating: 4.9, longevity: "Long Lasting", ageGroup: "Adults", occasion: ["Date Night", "Winter"], premium: true, topNotes: "Bergamot, Honey", middleNotes: "Orange Blossom", baseNotes: "Amber, Vanilla, Musk", description: "Amber and honey. Liquid gold.", isNew: true },
  { id: 13, name: "Berry Bubbles", brand: "Chanel", price: 899, mrp: 1199, image: "https://images.unsplash.com/photo-1619994121345-2212ee2d3256?w=400&q=80", gender: "Kids", fragranceType: "Fruity", collection: "Kids Fragrances", rating: 4.3, longevity: "Light", ageGroup: "Kids", occasion: ["Daily Wear", "Summer"], premium: false, topNotes: "Apple, Strawberry", middleNotes: "Lavender", baseNotes: "Vanilla", description: "Gentle, playful fragrance for little ones. Alcohol-free formula.", isNew: false },
  { id: 14, name: "Sunny Drops", brand: "Dior", price: 1290, mrp: 1590, image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&q=80", gender: "Kids", fragranceType: "Citrus", collection: "Kids Fragrances", rating: 4.4, longevity: "Light", ageGroup: "Kids", occasion: ["Daily Wear", "Summer"], premium: false, topNotes: "Lemon, Orange", middleNotes: "Floral Water", baseNotes: "Musk", description: "Fresh and mild. Safe for children.", isNew: false },
  { id: 15, name: "Cotton Cloud", brand: "Gucci", price: 1890, mrp: 2290, image: "https://images.unsplash.com/photo-1595425970377-c8fbcd1cacd8?w=400&q=80", gender: "Kids", fragranceType: "Fresh", collection: "Kids Fragrances", rating: 4.5, longevity: "Light", ageGroup: "Kids", occasion: ["Daily Wear", "Office"], premium: false, topNotes: "Cotton, Green Tea", middleNotes: "Lily", baseNotes: "Clean Musk", description: "Soft, clean scent for kids. Dermatologist tested.", isNew: true },
  { id: 16, name: "First Bloom", brand: "Versace", price: 3590, mrp: 4290, image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&q=80", gender: "Women", fragranceType: "Floral", collection: "Women's Perfumes", rating: 4.2, longevity: "Medium", ageGroup: "Teen", occasion: ["Daily Wear", "Party"], premium: false, topNotes: "Lemon, Apple", middleNotes: "Rose, Lavender", baseNotes: "Musk, Amber, Sandalwood", description: "Fresh florals for young adults.", isNew: false },
  { id: 17, name: "Blue Pulse", brand: "Tom Ford", price: 5990, mrp: 7490, image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&q=80", gender: "Men", fragranceType: "Fresh", collection: "Men's Perfumes", rating: 4.6, longevity: "Long Lasting", ageGroup: "Adults", occasion: ["Office", "Daily Wear"], premium: true, topNotes: "Ginger, Bergamot", middleNotes: "Nutmeg", baseNotes: "Amber, Sandalwood", description: "Energetic and versatile.", isNew: false },
  { id: 18, name: "Velvet Dreams", brand: "Dior", price: 2790, mrp: 3490, image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&q=80", gender: "Women", fragranceType: "Musk", collection: "Travel Size", rating: 4.4, longevity: "Medium", ageGroup: "Adults", occasion: ["Date Night", "Wedding"], premium: false, topNotes: "Iris", middleNotes: "Musk", baseNotes: "Vanilla", description: "Soft musk for intimate moments.", isNew: true },
];

const GENDERS = ["Men", "Women", "Kids", "Unisex"];
const FRAGRANCE_TYPES = ["Floral", "Woody", "Citrus", "Fresh", "Spicy", "Aquatic", "Fruity", "Musk", "Sweet", "Oriental"];
const PRICE_RANGES = [
  { label: "Under ₹1000", min: 0, max: 999 },
  { label: "₹1000 – ₹3000", min: 1000, max: 3000 },
  { label: "₹3000 – ₹6000", min: 3000, max: 6000 },
  { label: "₹6000+", min: 6000, max: null },
];
const LONGEVITY_OPTIONS = ["Light", "Medium", "Long Lasting", "Extra Long"];
const OCCASIONS = ["Daily Wear", "Office", "Party", "Date Night", "Wedding", "Summer", "Winter"];
const AGE_GROUPS = ["Kids", "Teen", "Adults"];
const BRANDS = ["Chanel", "Dior", "Gucci", "Versace", "Tom Ford"];
const RATING_OPTIONS = [4, 3, 2];

const CART_KEY = "perfume_cart";
const WALLET_KEY = "perfume_wallet";
const WALLET_TXN_KEY = "perfume_wallet_txn";
const WISHLIST_KEY = "perfume_wishlist";
const RECENT_VIEWED_KEY = "perfume_recent";

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch { return []; }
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
  if (existing) existing.qty = (existing.qty || 1) + quantity;
  else cart.push({ id: productId, qty: quantity, name: product.name, price: product.price, image: product.image, brand: product.brand });
  setCart(cart);
}
function removeFromCart(productId) { setCart(getCart().filter(i => i.id !== productId)); }
function updateCartQty(productId, qty) {
  if (qty < 1) { removeFromCart(productId); return; }
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item) { item.qty = qty; setCart(cart); }
}
function getCartCount() { return getCart().reduce((sum, i) => sum + (i.qty || 1), 0); }
function getCartTotal() { return getCart().reduce((sum, i) => sum + (i.price * (i.qty || 1)), 0); }
function updateCartBadge() {
  const badge = document.querySelector(".cart-count");
  if (badge) { const n = getCartCount(); badge.textContent = n; badge.style.display = n ? "inline-flex" : "none"; }
}

function getWishlist() {
  try { return JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]"); } catch { return []; }
}
function toggleWishlist(productId) {
  let w = getWishlist();
  if (w.includes(productId)) w = w.filter(id => id !== productId);
  else w.push(productId);
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(w));
  return w.includes(productId);
}
function isInWishlist(productId) { return getWishlist().includes(productId); }

function addRecentViewed(productId) {
  let r = getRecentViewed();
  r = r.filter(id => id !== productId);
  r.unshift(productId);
  localStorage.setItem(RECENT_VIEWED_KEY, JSON.stringify(r.slice(0, 10)));
}
function getRecentViewed() {
  try { return JSON.parse(localStorage.getItem(RECENT_VIEWED_KEY) || "[]"); } catch { return []; }
}

function getWallet() { return Number(localStorage.getItem(WALLET_KEY) || "5000"); }
function setWallet(amount) { localStorage.setItem(WALLET_KEY, String(amount)); }
function getWalletTxns() { try { return JSON.parse(localStorage.getItem(WALLET_TXN_KEY) || "[]"); } catch { return []; } }
function addWalletTxn(description, amount, status) {
  const txns = getWalletTxns();
  txns.unshift({ date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }), description, amount, status });
  localStorage.setItem(WALLET_TXN_KEY, JSON.stringify(txns.slice(0, 30)));
}

function getProduct(id) { return PRODUCTS.find(p => p.id === Number(id)); }
function formatPrice(n) { return "₹" + n.toLocaleString("en-IN"); }
function discountPercent(price, mrp) { if (!mrp || mrp <= price) return 0; return Math.round(((mrp - price) / mrp) * 100); }
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let h = "";
  for (let i = 0; i < full; i++) h += '<span class="star full">★</span>';
  if (half) h += '<span class="star half">★</span>';
  for (let i = full + (half ? 1 : 0); i < 5; i++) h += '<span class="star">★</span>';
  return h;
}

function renderProductCard(product, opts = {}) {
  const d = product.mrp ? discountPercent(product.price, product.mrp) : 0;
  const wishClass = isInWishlist(product.id) ? "wishlist-btn active" : "wishlist-btn";
  return `
    <article class="product-card" data-id="${product.id}">
      ${d ? `<span class="badge">${d}% OFF</span>` : ""}
      <button type="button" class="${wishClass}" data-id="${product.id}" aria-label="Wishlist">♥</button>
      <a href="product.html?id=${product.id}" class="product-card-link">
        <img src="${product.image}" alt="${product.name}" class="product-card-img" />
        <span class="brand-name">${product.brand}</span>
        <span class="product-card-gender">${product.gender}</span>
        <h3 class="product-card-title">${product.name}</h3>
        <div class="product-card-rating">${renderStars(product.rating)} <span>${product.rating}</span></div>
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

document.addEventListener("DOMContentLoaded", updateCartBadge);
