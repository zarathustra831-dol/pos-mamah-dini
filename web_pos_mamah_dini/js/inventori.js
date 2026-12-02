requireLogin();

function renderInventory() {
  const menu = products();

  pageShell("Inventori Menu", "inventori", `
    <div class="card">
      <h2 id="formTitle">Tambah Menu</h2>

      <form id="productForm" style="margin-top:18px">
        <input type="hidden" id="productId">

        <div class="grid">
          <div class="field">
            <label>Nama Menu</label>
            <input id="productName" required placeholder="Contoh: Ayam Geprek">
          </div>

          <div class="field">
            <label>Harga</label>
            <input id="productPrice" type="number" min="0" required placeholder="Contoh: 15000">
          </div>

          <div class="field">
            <label>Stok</label>
            <input id="productStock" type="number" min="0" required placeholder="Jumlah stok">
          </div>

          <div class="field">
            <label>Kategori</label>
            <select id="productCategory">
              <option>Makanan</option>
              <option>Minuman</option>
              <option>Paket</option>
              <option>Dessert</option>
            </select>
          </div>

          <div class="field">
            <label>Ikon</label>
            <input id="productIcon" placeholder="Contoh: 🍗" value="🍽️">
          </div>
        </div>

        <button class="btn" type="submit">Simpan Menu</button>
        <button class="btn btn-secondary" type="button" onclick="resetForm()">Batal</button>
      </form>
    </div>

    <h2 class="section-title">Daftar Menu</h2>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Menu</th>
            <th>Kategori</th>
            <th>Harga</th>
            <th>Stok</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          ${menu.map(p => `
            <tr>
              <td>${p.icon || "🍽️"} ${p.name}</td>
              <td>${p.category}</td>
              <td>${rupiah(p.price)}</td>
              <td>${p.stock}</td>
              <td>
                <div class="actions">
                  <button class="btn" onclick="editProduct(${p.id})">Edit</button>
                  <button class="btn btn-danger" onclick="deleteProduct(${p.id})">Hapus</button>
                </div>
              </td>
            </tr>
          `).join("") || `<tr><td colspan="5">Belum ada menu.</td></tr>`}
        </tbody>
      </table>
    </div>
  `);

  document.getElementById("productForm").addEventListener("submit", saveProduct);
}

function saveProduct(event) {
  event.preventDefault();

  const id = document.getElementById("productId").value;
  const name = document.getElementById("productName").value.trim();
  const price = Number(document.getElementById("productPrice").value);
  const stock = Number(document.getElementById("productStock").value);
  const category = document.getElementById("productCategory").value;
  const icon = document.getElementById("productIcon").value.trim() || "🍽️";

  if (!name || price < 0 || stock < 0) {
    alert("Periksa kembali data menu.");
    return;
  }

  const menu = products();

  if (id) {
    const index = menu.findIndex(p => p.id === Number(id));
    if (index !== -1) {
      menu[index] = { ...menu[index], name, price, stock, category, icon };
    }
  } else {
    menu.push({
      id: Date.now(),
      name,
      price,
      stock,
      category,
      icon
    });
  }

  saveData("products", menu);
  renderInventory();
}

function editProduct(id) {
  const p = products().find(item => item.id === id);
  if (!p) return;

  document.getElementById("formTitle").textContent = "Edit Menu";
  document.getElementById("productId").value = p.id;
  document.getElementById("productName").value = p.name;
  document.getElementById("productPrice").value = p.price;
  document.getElementById("productStock").value = p.stock;
  document.getElementById("productCategory").value = p.category;
  document.getElementById("productIcon").value = p.icon || "🍽️";

  document.getElementById("productForm").scrollIntoView({ behavior: "smooth" });
}

function deleteProduct(id) {
  if (!confirm("Yakin ingin menghapus menu ini?")) return;

  saveData("products", products().filter(p => p.id !== id));
  saveCart(cart().filter(item => item.id !== id));
  renderInventory();
}

function resetForm() {
  renderInventory();
}

renderInventory();