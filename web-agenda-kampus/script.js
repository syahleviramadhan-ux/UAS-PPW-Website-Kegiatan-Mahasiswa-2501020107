// ===== Pencarian dan filter kategori =====
const kataKunci = document.getElementById("kata-kunci");
const tombolFilter = document.querySelectorAll(".filter");
const daftarKartu = document.querySelectorAll(".kartu");
const pesanKosong = document.getElementById("pesan-kosong");
const jumlahHasil = document.getElementById("jumlah-hasil");

let kategoriAktif = "semua";

function saringKegiatan() {
  const kata = kataKunci.value.trim().toLowerCase();
  let jumlah = 0;

  daftarKartu.forEach((kartu) => {
    const teks = kartu.querySelector(".kartu-isi").textContent.toLowerCase();
    const cocokKata = teks.includes(kata);
    const cocokKategori = kategoriAktif === "semua" || kartu.dataset.kategori === kategoriAktif;

    kartu.hidden = !(cocokKata && cocokKategori);
    if (!kartu.hidden) jumlah++;
  });

  pesanKosong.hidden = jumlah > 0;
  jumlahHasil.textContent = `${jumlah} kegiatan ditampilkan`;
}

kataKunci.addEventListener("input", saringKegiatan);

tombolFilter.forEach((tombol) => {
  tombol.addEventListener("click", () => {
    kategoriAktif = tombol.dataset.filter;
    tombolFilter.forEach((t) => t.setAttribute("aria-pressed", String(t === tombol)));
    saringKegiatan();
  });
});

// ===== Formulir minat =====
const form = document.getElementById("form-minat");
const statusKirim = document.getElementById("status-kirim");

// Mengembalikan pesan kesalahan, atau teks kosong jika isian sudah benar
const aturan = {
  nama: (v) => (v ? "" : "Nama wajib diisi."),
  email: (v) => {
    if (!v) return "Email wajib diisi.";
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Format email belum benar.";
  },
  topik: (v) => (v ? "" : "Pilih salah satu topik."),
  pesan: (v) => (v ? "" : "Pesan wajib diisi."),
};

function periksa(nama) {
  const nilai = String(new FormData(form).get(nama) || "").trim();
  const galat = aturan[nama](nilai);
  document.getElementById(`galat-${nama}`).textContent = galat;
  form.querySelectorAll(`[name="${nama}"]`).forEach((el) => el.setAttribute("aria-invalid", String(galat !== "")));
  return galat === "";
}

form.addEventListener("submit", (e) => {
  e.preventDefault(); // data simulasi: tidak dikirim ke server
  const salah = Object.keys(aturan).filter((nama) => !periksa(nama));

  if (salah.length) {
    statusKirim.textContent = "";
    form.querySelector(`[name="${salah[0]}"]`).focus();
    return;
  }

  const data = new FormData(form);
  statusKirim.textContent = `Terima kasih, ${data.get("nama").trim()}. Minatmu untuk topik ${data.get("topik").toLowerCase()} sudah dicatat (simulasi).`;
  form.reset();
  form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
});

// Hapus pesan kesalahan begitu isian diperbaiki
["input", "change"].forEach((jenis) => {
  form.addEventListener(jenis, (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") periksa(e.target.name);
  });
});
