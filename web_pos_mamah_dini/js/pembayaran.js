
const buyerMode = new URLSearchParams(location.search)
  .get("mode") === "pembeli";

const buyer = getData("buyer", null);

if (!buyerMode) {
  requireLogin();
} else if (!buyer) {
  location.href = "pembeli.html";
}

const items = cart();

if (!items.length) {
  location.href = buyerMode ? "menu-pembeli.html" : "kasir.html";
} else {
  const total = items.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );

  window.totalPayment = total;
  window.paymentMethod = "Tunai";

  pageShell("Pembayaran", "kasir", `
    <div class="card">
      <h2>Ringkasan Pesanan</h2>

      ${items.map(item => `
        <div class="cart-row">
          <span>${item.name} × ${item.qty}</span>
          <strong>${rupiah(item.price * item.qty)}</strong>
        </div>
      `).join("")}

      <div class="total">
        <span>Total Bayar</span>
        <span>${rupiah(total)}</span>
      </div>
    </div>

    <div class="card">
      <h2 style="margin-bottom:18px">Metode Pembayaran</h2>

      <div class="field">
        <label>Metode</label>
        <select id="method" onchange="togglePayment()">
          <option value="Tunai">Tunai</option>
          <option value="QRIS">QRIS</option>
          <option value="DANA">DANA</option>
        </select>
      </div>

      <div id="cashInfo">
        <p class="muted">
          Pembayaran dilakukan langsung kepada kasir saat mengambil pesanan.
          Tunjukkan bukti pesanan setelah selesai.
        </p>
      </div>

      <div id="qrisField" style="display:none;text-align:center">
        <h3>Scan QRIS untuk Membayar</h3>
        <p class="muted" style="margin:10px 0">
          Scan kode QR di bawah menggunakan aplikasi pembayaran.
        </p>

        <img
          src="./assets/images/qris.png"
          alt="QRIS Mamah Dini"
          style="width:280px;max-width:100%;display:block;margin:15px auto;"
        >

        <h2 style="color:#d71920;margin:12px 0">
          ${rupiah(total)}
        </h2>

        <p class="muted">Pastikan nominal pembayaran sesuai.</p>
      </div>

      <div id="danaField" style="display:none;text-align:center">
        <h3>Pembayaran DANA</h3>
        <p class="muted" style="margin:10px 0">
          Silakan lakukan pembayaran melalui DANA.
        </p>
        <h2 style="color:#d71920">${rupiah(total)}</h2>
      </div>

      <button class="btn btn-block" style="margin-top:20px"
        onclick="finishPayment()">
        Konfirmasi Pembayaran
      </button>

      <a href="${buyerMode ? "menu-pembeli.html" : "kasir.html"}"
        class="btn btn-secondary btn-block"
        style="display:block;text-align:center;margin-top:10px">
        Kembali ke Menu
      </a>
    </div>
  `);
}

function togglePayment() {
  const method = document.getElementById("method").value;

  window.paymentMethod = method;

  document.getElementById("cashInfo").style.display =
    method === "Tunai" ? "block" : "none";

  document.getElementById("qrisField").style.display =
    method === "QRIS" ? "block" : "none";

  document.getElementById("danaField").style.display =
    method === "DANA" ? "block" : "none";
}

function finishPayment() {
  const method = window.paymentMethod;
  const total = window.totalPayment;

  if (method === "QRIS" || method === "DANA") {
    const confirmed = confirm(
      `Pastikan pembayaran ${method} sudah berhasil. Lanjutkan?`
    );

    if (!confirmed) return;
  }

  const transaction = {
    id: Date.now(),
    tanggal: new Date().toLocaleString("id-ID"),
    items: items,
    total: total,
    metode: method,
    cashier: buyerMode ? "Pemesanan Mandiri" : currentUser().nama,
    buyerName: buyerMode ? buyer.nama : "",
    buyerClass: buyerMode ? buyer.kelas : ""
  };

  const allTransactions = transactions();
  allTransactions.push(transaction);

  saveData("transactions", allTransactions);
  saveData("lastTransaction", transaction);

  saveCart([]);

  location.href = buyerMode
    ? "berhasil.html?mode=pembeli"
    : "berhasil.html";
}
