
requireLogin();

const allTransactions = transactions();

function getTransactionDate(item) {
  return new Date(item.tanggal || item.date);
}

const today = new Date().toLocaleDateString("id-ID");

const todayTransactions = allTransactions.filter(item => {
  const date = getTransactionDate(item);

  return !isNaN(date.getTime()) &&
    date.toLocaleDateString("id-ID") === today;
});

const revenue = todayTransactions.reduce(
  (sum, item) => sum + Number(item.total || 0), 0
);

const stockCount = products().reduce(
  (sum, item) => sum + Number(item.stock || 0), 0
);

pageShell("Dashboard", "dashboard", `
  <div class="grid">
    <div class="card">
      <p class="muted">Transaksi Hari Ini</p>
      <div class="stat">${todayTransactions.length}</div>
    </div>

    <div class="card">
      <p class="muted">Pendapatan Hari Ini</p>
      <div class="stat">${rupiah(revenue)}</div>
    </div>

    <div class="card">
      <p class="muted">Jumlah Menu</p>
      <div class="stat">${products().length}</div>
    </div>

    <div class="card">
      <p class="muted">Total Stok</p>
      <div class="stat">${stockCount}</div>
    </div>
  </div>

  <h2 class="section-title">Transaksi Terbaru</h2>

  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Tanggal</th>
          <th>Pembayaran</th>
          <th>Total</th>
        </tr>
      </thead>

      <tbody>
        ${allTransactions.slice().reverse().slice(0, 5).map(item => {
          const date = getTransactionDate(item);

          return `
            <tr>
              <td>${item.id}</td>
              <td>
                ${isNaN(date.getTime())
                  ? "-"
                  : date.toLocaleString("id-ID")}
              </td>
              <td>${item.metode || item.method || "-"}</td>
              <td>${rupiah(Number(item.total || 0))}</td>
            </tr>
          `;
        }).join("") || `
          <tr>
            <td colspan="4">Belum ada transaksi.</td>
          </tr>
        `}
      </tbody>
    </table>
  </div>

  <div style="margin-top:20px">
    <a class="btn" href="kasir.html">Mulai Transaksi</a>
  </div>
`);
