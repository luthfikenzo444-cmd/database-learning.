
// ---------- Elemen yang dipakai ----------
const grid     = document.getElementById("grid");
const dTitle   = document.getElementById("dTitle");
const dBody    = document.getElementById("dBody");
const detail   = document.getElementById("detail");
const nav      = document.getElementById("nav");
const menuBtn  = document.getElementById("menuBtn");
const themeBtn = document.getElementById("themeBtn");

// ---------- Tampilkan detail materi ----------
function showMateri(m) {
  dTitle.textContent = m.title;
  dBody.innerHTML = m.content;
  detail.scrollIntoView({ behavior: "smooth" });
}

// ---------- Buat kartu materi dari data.js ----------
function renderCards() {
  materi.forEach(function (m) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML =
      '<div class="card-icon">' + m.icon + "</div>" +
      "<h3>" + m.title + "</h3>" +
      "<p>" + m.desc + "</p>";

    const btn = document.createElement("button");
    btn.className = "btn btn-blue";
    btn.textContent = "Pelajari";
    btn.addEventListener("click", function () { showMateri(m); });

    card.appendChild(btn);
    grid.appendChild(card);
  });
}

// ---------- Menu hamburger ----------
function setupMenu() {
  menuBtn.addEventListener("click", function () { nav.classList.toggle("open"); });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("open"); });
  });
}

// ---------- Ganti tema terang / gelap ----------
function setupTheme() {
  themeBtn.addEventListener("click", function (e) {
    e.preventDefault();
    const root = document.documentElement;
    const isDark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = isDark ? "light" : "dark";
  });
}

// ---------- Jalankan ----------
renderCards();
setupMenu();
setupTheme();
