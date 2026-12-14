// =========================================================
// data.js – isi semua materi di sini.
// Mau tambah materi? Salin satu blok { ... } lalu ubah isinya.
// =========================================================
const materi = [
  {
    icon: "📚",
    title: "Pengertian Database",
    desc: "Mengenal pengertian dan fungsi database.",
    content: `
      <p>Database adalah kumpulan data yang disimpan secara terstruktur agar mudah diakses, dikelola, dan diperbarui.</p>
      <p>Contohnya adalah database siswa yang menyimpan nama, NIS, kelas, dan alamat siswa.</p>`
  },
  {
    icon: "⚙️",
    title: "DBMS",
    desc: "Mengenal sistem pengelolaan database.",
    content: `
      <p>DBMS (Database Management System) adalah perangkat lunak yang digunakan untuk membuat, mengelola, dan mengakses database.</p>
      <p>Contoh DBMS: MySQL, PostgreSQL, Oracle Database, dan SQLite.</p>`
  },
  {
    icon: "📋",
    title: "Tabel dan Relasi",
    desc: "Memahami tabel, record, field, dan relasi.",
    content: `
      <p>Tabel adalah tempat menyimpan data dalam bentuk baris dan kolom.</p>
      <p><b>Field</b> adalah kolom, sedangkan <b>record</b> adalah satu baris data.</p>
      <p><b>Relasi</b> adalah hubungan antara tabel satu dengan tabel lainnya.</p>`
  },
  {
    icon: "🔑",
    title: "Primary Key",
    desc: "Mengenal kunci utama dalam database.",
    content: `
      <p>Primary Key adalah atribut yang digunakan sebagai identitas unik setiap record.</p>
      <p>Contohnya: NIS siswa yang berbeda untuk setiap siswa.</p>`
  },
  {
    icon: "🔗",
    title: "Foreign Key",
    desc: "Memahami hubungan antar tabel.",
    content: `
      <p>Foreign Key adalah kolom yang menghubungkan suatu tabel dengan tabel lainnya.</p>
      <p>Contohnya: id_kelas pada tabel siswa yang mengacu pada id_kelas di tabel kelas.</p>`
  },
  {
    icon: "💻",
    title: "SQL Dasar",
    desc: "Mengenal perintah dasar SQL.",
    content: `
      <p>SQL adalah bahasa yang digunakan untuk mengelola dan mengambil data dari database.</p>
      <p><b>Contoh perintah SQL:</b></p>
      <pre>SELECT * FROM siswa;

INSERT INTO siswa
(nama, kelas)
VALUES ('Andi', 'XI RPL');

UPDATE siswa
SET kelas = 'XI RPL 1'
WHERE id = 1;

DELETE FROM siswa
WHERE id = 1;</pre>
      <p>Perintah tersebut digunakan untuk menampilkan, menambah, mengubah, dan menghapus data.</p>`
  }
];
