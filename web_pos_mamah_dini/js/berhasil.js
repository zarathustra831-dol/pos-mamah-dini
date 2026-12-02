
const buyerMode = new URLSearchParams(location.search)
  .get("mode") === "pembeli";

if (!buyerMode) {
  requireLogin();
}

const data = getData("lastTransaction", null);

if (!data) {
  location.href = buyerMode ? "pembeli.html" : "kasir.html";
} else {
  pageShell("Transaksi Berhasil", "kasir", `
    <div class="card" style="text-align:center">
      <h2 style="color:green;margin-bottom:8px">
        Pesanan Berhasil
      </h2>
      <p class="muted">Pesanan berhasil dicatat.</p>
    </div>

    <div class="receipt" id="receipt">
      <h2>MAMAH DINI</h2>
      <p>Struk Pembayaran</p>
      <hr style="margin:15px 0">

      <p>ID: ${data.id}</p>
      <p>${data.tanggal || new Date().toLocaleString("id-ID")}</p>
      <p>Kasir: ${data.cashier || "-"}</p>

      ${data.buyerName ? `
        <p>Nama Pembeli: ${data.buyerName}</p>
        <p>Kelas: ${data.buyerClass}</p>
      ` : ""}

      <hr style="margin:15px 0">

      ${data.items.map(item => `
        <div class="receipt-line">
          <span>${item.name} (${item.qty}x)</span>
          <strong>${rupiah(item.price * item.qty)}</strong>
        </div>
      `).join("")}

      <div class="receipt-line">
        <strong>Total</strong>
        <strong>${rupiah(data.total)}</strong>
      </div>

      <div class="receipt-line">
        <span>Metode</span>
        <span>${data.metode || "-"}</span>
      </div>

      <hr style="margin:15px 0">
      <p>Terima kasih telah membeli!</p>
      <p>Silakan ambil pesanan di Mamah Dini.</p>
    </div>

    <div class="no-print"
      style="max-width:430px;margin:18px auto;display:flex;gap:10px">

      <button class="btn" style="flex:1"
        onclick="window.print()">
        Cetak Struk
      </button>

      <a href="${buyerMode ? "pembeli.html" : "kasir.html"}"
        class="btn btn-secondary"
        style="flex:1;text-align:center">
        Transaksi Baru
      </a>
    </div>
  `);
}
