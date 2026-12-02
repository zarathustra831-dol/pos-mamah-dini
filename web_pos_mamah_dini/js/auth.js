document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  const valid =
    (username === "admin" || username === "kasir") &&
    password === "dildul" &&
    username === role.toLowerCase();

  if (!valid) {
    document.getElementById("message").textContent =
      "Username, password, atau role salah.";
    return;
  }

  saveData("user", {
    nama: role === "Admin" ? "Administrator" : "Kasir Mamah Dini",
    username,
    role
  });

  location.href = "dashboard.html";
});