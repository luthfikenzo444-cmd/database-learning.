
// latihan.js – Latihan membuat database sederhana
// 1) siswa merancang tabel (nama field, tipe data, primary key)
// 2) siswa mengisi data, lalu SQL-nya dibuat otomatis

(function () {
  const $ = function (id) { return document.getElementById(id); };
  const NAMA_VALID = /^[A-Za-z_][A-Za-z0-9_]*$/;
  const TIPE = ["INT", "VARCHAR(50)", "DATE"];

  let schema = null;   // { table, fields: [{name, type, pk}] }
  let rows = [];       // data yang sudah diisi

  // ---------- Pesan ----------
  function pesan(teks, ok) {
    const el = $("labMsg");
    el.textContent = teks;
    el.className = "lab-msg " + (ok ? "ok" : "err");
  }

  // ---------- Baris field di form rancangan ----------
  function tambahField(name, type, pk) {
    const row = document.createElement("div");
    row.className = "field-row";

    const n = document.createElement("input");
    n.className = "f-name";
    n.placeholder = "nama_field";
    n.value = name || "";
    n.setAttribute("aria-label", "Nama field");

    const s = document.createElement("select");
    s.className = "f-type";
    s.setAttribute("aria-label", "Tipe data");
    TIPE.forEach(function (t) {
      const o = document.createElement("option");
      o.value = t; o.textContent = t;
      s.appendChild(o);
    });
    s.value = type || "VARCHAR(50)";

    const lab = document.createElement("label");
    lab.className = "f-pk";
    const c = document.createElement("input");
    c.type = "checkbox";
    c.className = "f-pkbox";
    c.checked = !!pk;
    // hanya boleh satu primary key
    c.addEventListener("change", function () {
      if (!c.checked) return;
      document.querySelectorAll(".f-pkbox").forEach(function (o) { if (o !== c) o.checked = false; });
    });
    lab.append(c, " PK");

    const x = document.createElement("button");
    x.type = "button";
    x.className = "icon-btn";
    x.textContent = "✕";
    x.setAttribute("aria-label", "Hapus field");
    x.addEventListener("click", function () { row.remove(); });

    row.append(n, s, lab, x);
    $("fieldList").appendChild(row);
  }

  // ---------- Buat SQL ----------
  function sqlCreate() {
    const kolom = schema.fields.map(function (f) {
      return "  " + f.name + " " + f.type + (f.pk ? " PRIMARY KEY" : "");
    });
    return "CREATE TABLE " + schema.table + " (\n" + kolom.join(",\n") + "\n);";
  }

  function nilaiSql(f, v) {
    if (v === "") return "NULL";
    return f.type === "INT" ? v : "'" + v.replace(/'/g, "''") + "'";
  }

  function sqlInsert() {
    if (!rows.length) return "-- Belum ada data. Isi form di atas lalu klik Tambah Data.";
    const names = schema.fields.map(function (f) { return f.name; }).join(", ");
    return rows.map(function (r) {
      const vals = schema.fields.map(function (f, i) { return nilaiSql(f, r[i]); }).join(", ");
      return "INSERT INTO " + schema.table + " (" + names + ")\nVALUES (" + vals + ");";
    }).join("\n\n");
  }

  // ---------- Tampilan tabel & form data ----------
  function renderForm() {
    const box = $("recordForm");
    box.textContent = "";
    schema.fields.forEach(function (f) {
      const lab = document.createElement("label");
      lab.className = "rec-field";
      lab.append((f.pk ? "🔑 " : "") + f.name + " ");
      const inp = document.createElement("input");
      inp.className = "rec-input";
      inp.type = f.type === "INT" ? "number" : f.type === "DATE" ? "date" : "text";
      if (f.type === "INT") inp.step = "1";
      lab.appendChild(inp);
      box.appendChild(lab);
    });
  }

  function renderTable() {
    const t = $("dataTable");
    t.textContent = "";
    const head = document.createElement("tr");
    schema.fields.forEach(function (f) {
      const th = document.createElement("th");
      th.textContent = (f.pk ? "🔑 " : "") + f.name;
      head.appendChild(th);
    });
    head.appendChild(document.createElement("th"));
    t.appendChild(head);

    rows.forEach(function (r, idx) {
      const tr = document.createElement("tr");
      r.forEach(function (v) {
        const td = document.createElement("td");
        td.textContent = v;
        tr.appendChild(td);
      });
      const td = document.createElement("td");
      const del = document.createElement("button");
      del.type = "button";
      del.className = "icon-btn";
      del.textContent = "🗑";
      del.setAttribute("aria-label", "Hapus data");
      del.addEventListener("click", function () { rows.splice(idx, 1); renderTable(); });
      td.appendChild(del);
      tr.appendChild(td);
      t.appendChild(tr);
    });
    $("sqlInsert").textContent = sqlInsert();
  }

  // ---------- Tombol: Buat Tabel ----------
  function buatTabel() {
    const table = $("tblName").value.trim();
    if (!NAMA_VALID.test(table)) {
      return pesan("Nama tabel hanya boleh huruf, angka, dan garis bawah (_), serta tidak boleh diawali angka.", false);
    }
    const fields = [];
    const dipakai = {};
    const baris = document.querySelectorAll(".field-row");
    for (let i = 0; i < baris.length; i++) {
      const name = baris[i].querySelector(".f-name").value.trim();
      if (!NAMA_VALID.test(name)) {
        return pesan("Field ke-" + (i + 1) + " belum valid. Gunakan huruf, angka, dan garis bawah (_).", false);
      }
      if (dipakai[name.toLowerCase()]) return pesan("Nama field \"" + name + "\" dipakai dua kali.", false);
      dipakai[name.toLowerCase()] = true;
      fields.push({
        name: name,
        type: baris[i].querySelector(".f-type").value,
        pk: baris[i].querySelector(".f-pkbox").checked
      });
    }
    if (fields.length < 2) return pesan("Buat minimal 2 field.", false);
    if (!fields.some(function (f) { return f.pk; })) {
      return pesan("Pilih satu field sebagai Primary Key (PK), misalnya nis atau id.", false);
    }

    schema = { table: table, fields: fields };
    rows = [];
    const pre = $("sqlCreate");
    pre.textContent = sqlCreate();
    pre.hidden = false;
    $("dataBox").hidden = false;
    renderForm();
    renderTable();
    pesan("Tabel \"" + table + "\" berhasil dibuat. Sekarang isi datanya di langkah 2.", true);
  }

  // ---------- Tombol: Tambah Data ----------
  function tambahData() {
    const inputs = document.querySelectorAll(".rec-input");
    const nilai = [];
    for (let i = 0; i < schema.fields.length; i++) {
      const f = schema.fields[i];
      const v = inputs[i].value.trim();
      if (f.pk && v === "") return pesan("Primary Key \"" + f.name + "\" tidak boleh kosong.", false);
      if (f.type === "INT" && v !== "" && !/^-?\d+$/.test(v)) {
        return pesan("Field \"" + f.name + "\" bertipe INT, isi dengan bilangan bulat.", false);
      }
      if (f.type.indexOf("VARCHAR") === 0 && v.length > 50) {
        return pesan("Field \"" + f.name + "\" maksimal 50 karakter.", false);
      }
      if (f.pk && rows.some(function (r) { return r[i] === v; })) {
        return pesan("Primary Key harus unik. Nilai \"" + v + "\" sudah ada.", false);
      }
      nilai.push(v);
    }
    rows.push(nilai);
    inputs.forEach(function (el) { el.value = ""; });
    renderTable();
    pesan("Data berhasil ditambahkan (" + rows.length + " record).", true);
  }

  // ---------- Tombol: Mulai Ulang ----------
  function mulaiUlang() {
    schema = null;
    rows = [];
    $("dataBox").hidden = true;
    $("sqlCreate").hidden = true;
    pesan("", true);
  }

  // ---------- Jalankan ----------
  tambahField("nis", "INT", true);
  tambahField("nama", "VARCHAR(50)", false);
  tambahField("kelas", "VARCHAR(50)", false);

  $("addField").addEventListener("click", function () { tambahField("", "VARCHAR(50)", false); });
  $("buildBtn").addEventListener("click", buatTabel);
  $("addRecord").addEventListener("click", tambahData);
  $("resetLab").addEventListener("click", mulaiUlang);
})();
