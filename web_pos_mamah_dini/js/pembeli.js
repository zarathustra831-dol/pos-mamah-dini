
document.getElementById("buyerForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const nama = document.getElementById("buyerName").value.trim();
  const kelas = document.getElementById("buyerClass").value.trim();

  if (!nama || !kelas) {
    alert("Nama dan kelas wajib diisi.");
    return;
  }

  saveData("buyer", {
    nama: nama,
    kelas: kelas
  });

  saveCart([]);

  location.href = "menu-pembeli.html";
});
