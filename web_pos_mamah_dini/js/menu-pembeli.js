
const buyer = getData("buyer", null);

if (!buyer) {
  location.href = "pembeli.html";
} else {

  function getProductImage(product) {
    // Gunakan foto khusus jika produk sudah memiliki URL gambar.
    if (product.image) return product.image;

    const name = product.name.toLowerCase();

    if (name.includes("ayam") || name.includes("geprek")) {
      return "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600";
    }

    if (name.includes("es krim") || name.includes("ice cream")) {
      return "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=600";
    }

    if (name.includes("mie") || name.includes("mi")) {
      return "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600";
    }

    return "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600";
  }

  function renderBuyerMenu() {
    const menu = products();
    const items = cart();

    pageShell("Menu Mamah Dini", "", `
      <div class="card">
        <h2>Halo, ${buyer.nama}!</h2>
        <p class="muted">Kelas ${buyer.kelas}</p>
      </div>

      <h2 class="section-title">Pilih Menu</h2>

      <div class="product-grid">
        ${menu.map(p => `
          <div class="product">
            <img
              src="${getProductImage(p)}"
              alt="${p.name}"
              loading="lazy"
              style="
                width:100%;
                height:160px;
                object-fit:cover;
                border-radius:10px;
                margin-bottom:12px;
              "
              onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600'"
            >

            <h3>${p.name}</h3>
            <p class="price">${rupiah(p.price)}</p>
            <p class="muted">Stok: ${p.stock}</p>

            <button class="btn"
              onclick="addBuyerCart(${p.id})"
              ${p.stock <= 0 ? "disabled" : ""}>
              ${p.stock <= 0 ? "Habis" : "Tambah"}
            </button>
          </div>
        `).join("")}
      </div>

      <h2 class="section-title">Keranjang Saya</h2>

      <div class="card">
        ${items.map(item => `
          <div class="cart-row">
            <div>
              <strong>${item.name}</strong>
              <p class="muted">${rupiah(item.price)} × ${item.qty}</p>
            </div>

            <div class="qty">
              <button onclick="changeBuyerQty(${item.id}, -1)">-</button>
              <strong>${item.qty}</strong>
              <button onclick="changeBuyerQty(${item.id}, 1)">+</button>
            </div>
          </div>
        `).join("") || `<p class="muted">Keranjang masih kosong.</p>`}

        <div class="total">
          <span>Total</span>
          <span>${rupiah(items.reduce((s, i) => s + i.price * i.qty, 0))}</span>
        </div>

        <button class="btn btn-block"
          onclick="continueBuyerPayment()"
          ${items.length ? "" : "disabled"}>
          Lanjut Pembayaran
        </button>
      </div>
    `);
  }

  function addBuyerCart(id) {
    const product = products().find(p => p.id === id);
    const items = cart();
    const existing = items.find(i => i.id === id);

    if (!product || product.stock <= 0) {
      alert("Stok menu habis.");
      return;
    }

    if (existing) {
      if (existing.qty >= product.stock) {
        alert("Stok tidak mencukupi.");
        return;
      }

      existing.qty++;
    } else {
      items.push({
        id: product.id,
        name: product.name,
        price: Number(product.price),
        qty: 1
      });
    }

    saveCart(items);
    renderBuyerMenu();
  }

  function changeBuyerQty(id, change) {
    const items = cart();
    const item = items.find(i => i.id === id);
    const product = products().find(p => p.id === id);

    if (!item) return;

    const next = item.qty + change;

    if (next <= 0) {
      saveCart(items.filter(i => i.id !== id));
    } else if (!product || next > product.stock) {
      alert("Stok tidak mencukupi.");
      return;
    } else {
      item.qty = next;
      saveCart(items);
    }

    renderBuyerMenu();
  }

  function continueBuyerPayment() {
    if (!cart().length) return;
    location.href = "pembayaran.html?mode=pembeli";
  }

  renderBuyerMenu();
}

function cancelBuyerOrder() {
  if (!confirm("Yakin ingin keluar dari pemesanan? Keranjang akan dikosongkan.")) {
    return;
  }

  saveCart([]);
  localStorage.removeItem("buyer");
  location.href = "pembeli.html";
}
