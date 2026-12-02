requireLogin();

const user = currentUser();

pageShell("Profil Pengguna", "profil", `
  <div class="card" style="max-width:550px">
    <h2>Informasi Akun</h2>

    <div class="field" style="margin-top:20px">
      <label>Nama</label>
      <input value="${user.nama}" disabled>
    </div>

    <div class="field">
      <label>Username</label>
      <input value="${user.username}" disabled>
    </div>

    <div class="field">
      <label>Role</label>
      <input value="${user.role}" disabled>
    </div>

    <button class="btn btn-danger" onclick="logout()">Keluar dari Akun</button>
  </div>

  <div class="card">
    <h2>Tentang Aplikasi</h2>
    <p style="margin-top:10px">
      POS Mamah Dini merupakan aplikasi kasir untuk membantu
      pencatatan transaksi, pengelolaan menu, dan inventori
      kantin sekolah.
    </p>
    <p class="muted" style="margin-top:10px">Versi Prototype 1.0</p>
  </div>
`);