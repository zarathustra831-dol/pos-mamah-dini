
requireLogin();

function renderOrders() {
  const history = transactions();

  pageShell("Riwayat Pesanan", "pesanan", `
    <div class="card">
      <h2>Daftar Transaksi</h2>
      <p class="muted" style="margin-top:6px">
        Semua transaksi yang telah dicatat.
      </p>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ID Transaksi</th>
            <th>Tanggal</th>
            <th>Kasir</th>
            <th>Metode</th>
            <th>Total</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          ${history.map(item => `
            <tr>
              <td>${item.id}</td>
              <td>${item.tanggal || item.date || "-"}</td>
              <td>${item.cashier || "-"}</td>
              <td>${item.metode || item.method || "-"}</td>
              <td>${rupiah(item.total)}</td>
              <td>
                <div class="actions">
                  <button class="btn"
                    onclick="showDetail('${item.id}')">
                    Detail
                  </button>
                  <button class="btn btn-danger"
                    onclick="deleteTransaction('${item.id}')">
                    Hapus
                  </button>
                </div>
              </td>
            </tr>
          `).join("") || `
            <tr><td colspan="6">Belum ada transaksi.</td></tr>
          `}
        </tbody>
      </table>
    </div>

    <div id="detail" class="card"
      style="margin-top:18px;display:none"></div>
  `);
}

function showDetail(id) {
  const item = transactions().find(
    t => String(t.id) === String(id)
  );

  if (!item) return;

  const detail = document.getElementById("detail");
  detail.style.display = "block";

  detail.innerHTML = `
    <h2>Detail Transaksi</h2>
    <p style="margin-top:12px">ID: ${item.id}</p>
    <p>Tanggal: ${item.tanggal || item.date || "-"}</p>
    <p>Kasir: ${item.cashier || "-"}</p>

    ${item.buyerName ? `
      <p>Nama Pembeli: ${item.buyerName}</p>
      <p>Kelas: ${item.buyerClass || "-"}</p>
    ` : ""}

    <hr style="margin:15px 0">

    ${(item.items || []).map(i => `
      <div class="cart-row">
        <span>${i.name} × ${i.qty}</span>
        <strong>${rupiah(i.price * i.qty)}</strong>
      </div>
    `).join("")}

    <div class="total">
      <span>Total</span>
      <span>${rupiah(item.total)}</span>
    </div>

    <p class="muted">
      Pembayaran: ${item.metode || item.method || "-"}
    </p>
  `;

  detail.scrollIntoView({ behavior: "smooth" });
}

function deleteTransaction(id) {
  if (!confirm("Yakin ingin menghapus transaksi ini?")) {
    return;
  }

  const history = transactions().filter(
    item => String(item.id) !== String(id)
  );

  saveData("transactions", history);
  renderOrders();
}

renderOrders();
