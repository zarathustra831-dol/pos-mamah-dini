const DEFAULT_PRODUCTS = [
  { id: 1, name: "Ayam Geprek Original", price: 15000, stock: 20, category: "Makanan", icon: "🍗" },
  { id: 2, name: "Paket Ayam + Nasi", price: 18000, stock: 20, category: "Paket", icon: "🍱" },
  { id: 3, name: "Ayam Geprek Sambal Ijo", price: 16000, stock: 15, category: "Makanan", icon: "🍗" },
  { id: 4, name: "Pop Mie", price: 7000, stock: 25, category: "Makanan", icon: "🍜" },
  { id: 5, name: "Es Teh", price: 5000, stock: 30, category: "Minuman", icon: "🥤" },
  { id: 6, name: "Es Krim", price: 6000, stock: 15, category: "Dessert", icon: "🍦" }
];

function getData(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function products() {
  const saved = getData("products", null);
  if (!saved) {
    saveData("products", DEFAULT_PRODUCTS);
    return DEFAULT_PRODUCTS;
  }
  return saved;
}

function rupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(Number(value) || 0);
}

function currentUser() {
  return getData("user", null);
}

function requireLogin() {
  if (!currentUser()) location.href = "index.html";
}

function logout() {
  localStorage.removeItem("user");
  location.href = "index.html";
}

function transactions() {
  return getData("transactions", []);
}

function cart() {
  return getData("cart", []);
}

function saveCart(value) {
  saveData("cart", value);
}


function pageShell(title, active, content) {
  const user = currentUser();
  const buyerMode = !user && getData("buyer", null);

  const sidebarContent = buyerMode
    ? `
      <a class="nav-link" href="#"
        onclick="cancelBuyerOrder(); return false;">
        Keluar
      </a>
    `
    : `
      <a class="nav-link ${active === "dashboard" ? "active" : ""}" href="dashboard.html">Dashboard</a>
      <a class="nav-link ${active === "kasir" ? "active" : ""}" href="kasir.html">Kasir</a>
      <a class="nav-link ${active === "pesanan" ? "active" : ""}" href="pesanan.html">Pesanan</a>
      <a class="nav-link ${active === "inventori" ? "active" : ""}" href="inventori.html">Inventori</a>
      <a class="nav-link ${active === "profil" ? "active" : ""}" href="profil.html">Profil</a>
      <a class="nav-link" href="#" onclick="logout(); return false;">Keluar</a>
    `;

  document.body.innerHTML = `
    <div class="layout">
      <aside class="sidebar">
        <div class="logo">MAMAH DINI</div>
        ${sidebarContent}
      </aside>

      <main class="main">
        <div class="topbar">
          <div>
            <h1>${title}</h1>
            <p class="muted">Sistem Point of Sale Mamah Dini</p>
          </div>
          <div class="muted">
            ${user ? user.nama + " (" + user.role + ")" : ""}
          </div>
        </div>
        ${content}
      </main>
    </div>
  `;
}


function moneyInput(value) {
  return Number(String(value).replace(/[^\d]/g, "")) || 0;
}