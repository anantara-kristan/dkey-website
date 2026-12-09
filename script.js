
// ======================================
// PENGATURAN WEBSITE
// ======================================

const WHATSAPP_NUMBER = "62881037564819";

// Harga produk berdasarkan ukuran dan jenis cetakan.
const prices = {
  S: { one: 18000, two: 22000 },
  M: { one: 19000, two: 23000 },
  L: { one: 21000, two: 25000 }
};

// Data produk katalog.
const products = [
  {
    id: "S",
    name: "Small Keychain",
    size: "S",
    dimension: "3 × 3 cm",
    description: "Ukuran kecil yang praktis untuk gantungan kunci custom.",
    image: "https://images.unsplash.com/photo-1741980983756-2f185f15e480?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: "M",
    name: "Medium Keychain",
    size: "M",
    dimension: "5 × 5 cm",
    description: "Ukuran medium untuk menampilkan desain favoritmu.",
    image: "https://images.unsplash.com/photo-1741254720220-5fec5d24b546?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: "L",
    name: "Large Keychain",
    size: "L",
    dimension: "6 × 6 cm",
    description: "Ukuran lebih besar untuk desain custom yang lebih luas.",
    image: "https://images.unsplash.com/photo-1741980983804-91f37728ae73?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  }
];

// Data bundle. Harga dasar menggunakan ukuran S.
const bundles = [
  {
    id: "Duo",
    name: "Duo Bundle",
    quantity: 2,
    one: 37000,
    two: 43000,
    description: "Perfect for two!"
  },
  {
    id: "Bestie",
    name: "Bestie Bundle",
    quantity: 4,
    one: 72000,
    two: 84000,
    description: "Share with your best friends!"
  },
  {
    id: "Squad",
    name: "Squad Bundle",
    quantity: 6,
    one: 108000,
    two: 126000,
    description: "For your whole squad!"
  }
];

let cart = [];
let selectedProduct = null;
let selectedQuantity = 1;

// ======================================
// FORMAT HARGA
// ======================================

function formatRupiah(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(price);
}

// ======================================
// MENAMPILKAN KATALOG
// ======================================

const productList = document.getElementById("productList");

function renderProducts(category = "All") {
  const filtered = category === "All"
    ? products
    : products.filter(product => product.size === category);

  productList.innerHTML = filtered.map(product => `
    <article class="product-card">

      <img
        class="product-image"
        src="${product.image}"
        alt="${product.name}"
        onclick="openDetail('${product.id}')"
      >

      <p class="label">CUSTOM ACRYLIC</p>

      <h3 onclick="openDetail('${product.id}')">
        ${product.name}
      </h3>

      <p class="price">
        Mulai ${formatRupiah(prices[product.size].one)}
      </p>

      <p style="font-size:12px;color:#77796d">
        ${product.dimension}
      </p>

      <div class="card-buttons">
        <button onclick="openDetail('${product.id}')">
          Preview
        </button>

        <button onclick="quickAdd('${product.id}')">
          + Cart
        </button>
      </div>

    </article>
  `).join("");
}

// Filter ukuran produk.
function filterProducts(category, button) {
  renderProducts(category);

  document.querySelectorAll(".filters button").forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");
}

// ======================================
// DETAIL PRODUK
// ======================================

function openDetail(id) {
  selectedProduct = products.find(product => product.id === id);
  selectedQuantity = 1;

  document.getElementById("detailImage").src =
    selectedProduct.image;

  document.getElementById("detailImage").alt =
    selectedProduct.name;

  document.getElementById("detailName").textContent =
    selectedProduct.name;

  document.getElementById("detailDescription").textContent =
    selectedProduct.description;

  // Mengatur ukuran sesuai produk yang dipilih.
  document.getElementById("detailSize").value =
    selectedProduct.size;

  document.getElementById("detailSide").value = "1";

  document.getElementById("designNote").value = "";

  document.getElementById("quantity").textContent = 1;

  updateDetailPrice();

  document.getElementById("productModal").style.display = "flex";
}

function closeDetail() {
  document.getElementById("productModal").style.display = "none";
}

// Mengambil harga sesuai ukuran dan sisi.
function getSelectedPrice() {
  const size = document.getElementById("detailSize").value;
  const side = document.getElementById("detailSide").value;

  return side === "1"
    ? prices[size].one
    : prices[size].two;
}

// Memperbarui harga pada detail produk.
function updateDetailPrice() {
  const price = getSelectedPrice();
  const total = price * selectedQuantity;

  document.getElementById("detailPrice").textContent =
    "Total: " + formatRupiah(total);
}

// Mengatur jumlah produk.
function changeQuantity(amount) {
  selectedQuantity = Math.max(
    1,
    Math.min(99, selectedQuantity + amount)
  );

  document.getElementById("quantity").textContent =
    selectedQuantity;

  updateDetailPrice();
}

// ======================================
// KERANJANG
// ======================================

// Menambahkan produk langsung dari katalog.
function quickAdd(id) {
  selectedProduct = products.find(product => product.id === id);

  addProductToCart({
    size: selectedProduct.size,
    side: "1",
    quantity: 1,
    note: ""
  });

  alert("Produk berhasil ditambahkan ke keranjang!");
}

// Menambahkan produk dari detail.
function addDetailToCart() {
  if (!selectedProduct) return;

  const size = document.getElementById("detailSize").value;
  const side = document.getElementById("detailSide").value;
  const note = document.getElementById("designNote").value.trim();

  addProductToCart({
    size,
    side,
    quantity: selectedQuantity,
    note
  });

  closeDetail();
}

// Sistem utama untuk menambahkan barang.
function addProductToCart(data) {
  const product = products.find(item => item.size === data.size);

  const price = data.side === "1"
    ? prices[data.size].one
    : prices[data.size].two;

  const key = `${data.size}-${data.side}-${data.note}`;

  const existing = cart.find(item => item.key === key);

  if (existing) {
    existing.quantity += data.quantity;
  } else {
    cart.push({
      key,
      name: product.name,
      size: data.size,
      dimension: product.dimension,
      side: data.side,
      price,
      quantity: data.quantity,
      note: data.note
    });
  }

  updateCartCount();
}

// Menghitung jumlah seluruh barang.
function updateCartCount() {
  const count = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  document.getElementById("cartCount").textContent = count;
}

// ======================================
// MENAMPILKAN KERANJANG
// ======================================

function showCart() {
  const cartItems = document.getElementById("cartItems");

  if (cart.length === 0) {
    cartItems.innerHTML =
      "<p>Keranjang kamu masih kosong.</p>";
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-row">

        <div>
          <b>${item.name}</b><br>

          ${item.dimension} |
          ${item.side === "1" ? "1 Sisi" : "2 Sisi"}

          <br>

          ${formatRupiah(item.price)} / item

          ${item.note ? `<br><small>Catatan: ${item.note}</small>` : ""}

          <div class="cart-quantity">

            <button onclick="changeCartQuantity('${item.key}', -1)">
              −
            </button>

            <span>${item.quantity}</span>

            <button onclick="changeCartQuantity('${item.key}', 1)">
              +
            </button>

          </div>

          <small>
            Subtotal:
            ${formatRupiah(item.price * item.quantity)}
          </small>
        </div>

        <button onclick="removeFromCart('${item.key}')">
          Hapus
        </button>

      </div>
    `).join("");
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  document.getElementById("cartTotal").textContent =
    "Total: " + formatRupiah(total);

  document.getElementById("cartModal").style.display = "flex";
}

function closeCart() {
  document.getElementById("cartModal").style.display = "none";
}

// Mengubah jumlah produk dalam keranjang.
function changeCartQuantity(key, amount) {
  const product = cart.find(item => item.key === key);

  if (!product) return;

  product.quantity += amount;

  if (product.quantity <= 0) {
    cart = cart.filter(item => item.key !== key);
  }

  updateCartCount();
  showCart();
}

// Menghapus produk dari keranjang.
function removeFromCart(key) {
  cart = cart.filter(item => item.key !== key);

  updateCartCount();
  showCart();
}

// ======================================
// BUNDLE
// ======================================

function renderBundles() {
  const bundleList = document.getElementById("bundleList");

  bundleList.innerHTML = bundles.map((bundle, index) => `
    <article class="bundle-card ${index === 1 ? "featured" : ""}">

      <p class="label">SPECIAL PACKAGE</p>

      <h3>${bundle.name}</h3>

      <p class="bundle-qty">
        ${bundle.quantity} Custom Keychains
      </p>

      <p class="bundle-price">
        ${formatRupiah(bundle.one)}
        <small style="font-size:11px;font-weight:400">
          / 1 sisi
        </small>
      </p>

      <div class="bundle-prices">
        <p>2 sisi: ${formatRupiah(bundle.two)}</p>
        <p>${bundle.description}</p>
      </div>

      <button onclick="orderBundle('${bundle.id}')">
        Order Bundle ↗
      </button>

    </article>
  `).join("");
}

// Mengirim permintaan bundle ke WhatsApp.
function orderBundle(id) {
  const bundle = bundles.find(item => item.id === id);

  const message = [
    "Halo d'key! Saya ingin memesan bundle.",
    "",
    `Paket: ${bundle.name}`,
    `Jumlah: ${bundle.quantity} pcs`,
    "",
    "Jenis cetakan: (1 sisi / 2 sisi)",
    "Ukuran setiap produk: (S / M / L)",
    "",
    "Saya ingin mencampur ukuran jika memungkinkan.",
    "Mohon informasi untuk pemesanan. Terima kasih!"
  ].join("\n");

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}

// ======================================
// CHECKOUT WHATSAPP
// ======================================

function checkoutItems(items) {
  if (items.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  const lines = items.map((item, index) =>
    `${index + 1}. ${item.name}\n` +
    `Ukuran: ${item.dimension}\n` +
    `Cetakan: ${item.side === "1" ? "1 Sisi" : "2 Sisi"}\n` +
    `Jumlah: ${item.quantity}\n` +
    `Harga satuan: ${formatRupiah(item.price)}\n` +
    `Subtotal: ${formatRupiah(item.price * item.quantity)}` +
    (item.note ? `\nCatatan desain: ${item.note}` : "")
  );

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const message = [
    "Halo D'key! Saya ingin memesan:",
    "",
    ...lines,
    "",
    `TOTAL: ${formatRupiah(total)}`,
    "",
    "Saya akan mengirimkan desain atau foto yang ingin digunakan.",
    "Mohon informasi untuk langkah selanjutnya. Terima kasih!"
  ].join("\n");

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}

// Checkout langsung dari detail.
function checkoutDetail() {
  if (!selectedProduct) return;

  const size = document.getElementById("detailSize").value;
  const side = document.getElementById("detailSide").value;
  const note = document.getElementById("designNote").value.trim();

  const price = side === "1"
    ? prices[size].one
    : prices[size].two;

  checkoutItems([{
    name: "Custom Acrylic Keychain",
    dimension: products.find(item => item.size === size).dimension,
    size,
    side,
    price,
    quantity: selectedQuantity,
    note
  }]);
}

// Checkout seluruh isi keranjang.
function checkoutCart() {
  checkoutItems(cart);
}

// ======================================
// MENJALANKAN WEBSITE
// ======================================

renderProducts();
renderBundles();

