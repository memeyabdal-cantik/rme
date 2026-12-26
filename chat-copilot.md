# Buatkan aplikasi web data pasien klinik berbahasa Indonesia dengan HTML, CSS, dan JavaScript murni …

**User:** @memeyabdal-cantik

## @memeyabdal-cantik

Buatkan aplikasi web data pasien klinik berbahasa Indonesia dengan HTML, CSS, dan JavaScript murni tanpa framework. Pisahkan menjadi index.html, style.css, dan script.js.

Ketentuan:
1. Dashboard: total pasien, jumlah laki-laki dan perempuan, serta pasien terdaftar hari ini.
2. Formulir pasien: nama, tanggal lahir, jenis kelamin, nomor telepon, alamat, dan keluhan. Beri validasi dan pesan galat.
3. Elemen formulir serta daftar pasien dibuat lewat JavaScript dengan createElement dan appendChild.
4. Pasien bisa ditambah, diedit, dihapus, dan dicari. Dashboard ikut berubah tanpa memuat ulang halaman.
5. Simpan data di localStorage.
6. Tampilkan input pengguna dengan textContent, bukan innerHTML.
7. Responsif di desktop dan ponsel.

Berikan isi lengkap ketiga file langsung di chat ini, dan jelaskan singkat bagian manipulasi DOM-nya.

## Copilot

Berikut isi lengkap ketiga file. Simpan semuanya di folder yang sama, lalu buka `index.html` di browser.

### `index.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#f5f7f8">
  <title>Data Pasien Klinik</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <header class="topbar">
    <a class="brand" href="#" aria-label="Klinik Sehat">
      <span class="brand-mark" aria-hidden="true">+</span>
      <span>Klinik<span class="brand-accent">Sehat</span></span>
    </a>
    <span class="topbar-label">Sistem Data Pasien</span>
  </header>

  <main class="page">
    <section class="welcome">
      <div>
        <p class="eyebrow">PENGELOLAAN KLINIK</p>
        <h1>Data Pasien</h1>
        <p class="welcome-copy">Kelola informasi pasien klinik dengan mudah dan teratur.</p>
      </div>
      <p class="today-date" id="today-date"></p>
    </section>

    <section class="dashboard" aria-label="Ringkasan pasien">
      <article class="stat-card">
        <span class="stat-icon stat-icon-total" aria-hidden="true">◎</span>
        <div>
          <p class="stat-label">Total Pasien</p>
          <p class="stat-value" id="total-patients">0</p>
        </div>
      </article>
      <article class="stat-card">
        <span class="stat-icon stat-icon-male" aria-hidden="true">♂</span>
        <div>
          <p class="stat-label">Laki-laki</p>
          <p class="stat-value" id="male-patients">0</p>
        </div>
      </article>
      <article class="stat-card">
        <span class="stat-icon stat-icon-female" aria-hidden="true">♀</span>
        <div>
          <p class="stat-label">Perempuan</p>
          <p class="stat-value" id="female-patients">0</p>
        </div>
      </article>
      <article class="stat-card">
        <span class="stat-icon stat-icon-today" aria-hidden="true">✚</span>
        <div>
          <p class="stat-label">Terdaftar Hari Ini</p>
          <p class="stat-value" id="today-patients">0</p>
        </div>
      </article>
    </section>

    <div class="content-grid">
      <section class="panel form-panel" aria-labelledby="form-heading">
        <div class="panel-heading">
          <div>
            <p class="eyebrow">FORMULIR</p>
            <h2 id="form-heading">Tambah Pasien</h2>
          </div>
          <span class="heading-icon" aria-hidden="true">＋</span>
        </div>
        <p class="panel-description">Lengkapi informasi pasien di bawah ini.</p>
        <div id="form-mount"></div>
      </section>

      <section class="panel patients-panel" aria-labelledby="patients-heading">
        <div class="panel-heading patients-heading">
          <div>
            <p class="eyebrow">DATABASE</p>
            <h2 id="patients-heading">Daftar Pasien</h2>
          </div>
          <span class="patient-count" id="patient-count">0 pasien</span>
        </div>
        <div id="search-mount"></div>
        <div id="patient-list" class="patient-list" aria-live="polite"></div>
      </section>
    </div>

    <p class="page-footer">Data pasien tersimpan secara lokal di browser ini.</p>
  </main>

  <div id="status-message" class="status-message" role="status" aria-live="polite"></div>
</body>
</html>
```

### `style.css`

```css
:root {
  color-scheme: light;
  --ink: #1d2b29;
  --muted: #75827e;
  --line: #e7ece9;
  --surface: #ffffff;
  --background: #f5f7f6;
  --green: #16836b;
  --green-dark: #116b57;
  --green-light: #e9f5f1;
  --red: #c34444;
  --shadow: 0 8px 28px rgba(27, 59, 49, 0.055);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  color: var(--ink);
  background: var(--background);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: 14px;
  line-height: 1.5;
}

button,
input,
select,
textarea {
  font: inherit;
}

.topbar {
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 max(24px, calc((100vw - 1180px) / 2));
  background: var(--surface);
  border-bottom: 1px solid var(--line);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--ink);
  font-size: 18px;
  font-weight: 750;
  letter-spacing: -0.6px;
  text-decoration: none;
}

.brand-mark {
  display: grid;
  width: 32px;
  height: 32px;
  place-items: center;
  color: #fff;
  background: var(--green);
  border-radius: 10px;
  font-size: 23px;
  line-height: 1;
}

.brand-accent {
  color: var(--green);
}

.topbar-label {
  color: var(--muted);
  font-size: 13px;
}

.page {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 40px 0 26px;
}

.welcome {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 25px;
}

.eyebrow {
  margin: 0 0 7px;
  color: var(--green);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.25px;
}

h1,
h2,
p {
  margin-top: 0;
}

h1 {
  margin-bottom: 5px;
  font-size: clamp(27px, 4vw, 34px);
  letter-spacing: -1.2px;
  line-height: 1.2;
}

.welcome-copy {
  margin-bottom: 0;
  color: var(--muted);
  font-size: 14px;
}

.today-date {
  flex: 0 0 auto;
  margin: 0 0 3px;
  color: var(--muted);
  font-size: 13px;
}

.dashboard {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  display: flex;
  min-height: 106px;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 13px;
  box-shadow: var(--shadow);
}

.stat-icon {
  display: grid;
  width: 42px;
  height: 42px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 12px;
  font-size: 21px;
  font-weight: 700;
}

.stat-icon-total,
.stat-icon-today {
  color: var(--green);
  background: var(--green-light);
}

.stat-icon-male {
  color: #4975c6;
  background: #edf2fb;
}

.stat-icon-female {
  color: #b25b92;
  background: #f8edf4;
}

.stat-label {
  margin-bottom: 3px;
  color: var(--muted);
  font-size: 12px;
}

.stat-value {
  margin: 0;
  font-size: 24px;
  font-weight: 750;
  letter-spacing: -0.5px;
  line-height: 1.2;
}

.content-grid {
  display: grid;
  grid-template-columns: minmax(300px, 0.82fr) minmax(0, 1.55fr);
  align-items: start;
  gap: 20px;
}

.panel {
  min-width: 0;
  padding: 23px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: var(--shadow);
}

.panel-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.panel-heading .eyebrow {
  margin-bottom: 4px;
}

.panel-heading h2 {
  margin-bottom: 0;
  font-size: 18px;
  letter-spacing: -0.35px;
}

.heading-icon {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  color: var(--green);
  background: var(--green-light);
  border-radius: 10px;
  font-size: 21px;
}

.panel-description {
  margin: 10px 0 20px;
  color: var(--muted);
  font-size: 12px;
}

.patient-form {
  display: grid;
  gap: 14px;
}

.form-field {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  color: #394743;
  font-size: 12px;
  font-weight: 650;
}

.required-mark {
  color: var(--red);
}

.form-control {
  width: 100%;
  min-height: 41px;
  padding: 9px 11px;
  color: var(--ink);
  background: #fff;
  border: 1px solid #dfe6e2;
  border-radius: 8px;
  outline: none;
  transition: border-color 150ms ease, box-shadow 150ms ease;
}

.form-control::placeholder {
  color: #a0aaa6;
}

.form-control:focus {
  border-color: var(--green);
  box-shadow: 0 0 0 3px rgba(22, 131, 107, 0.11);
}

textarea.form-control {
  min-height: 78px;
  resize: vertical;
}

.form-control[aria-invalid="true"] {
  border-color: var(--red);
}

.field-error {
  min-height: 0;
  color: var(--red);
  font-size: 11px;
}

.form-actions {
  display: flex;
  gap: 9px;
  margin-top: 2px;
}

.button {
  min-height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 9px 14px;
  border: 1px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
  transition: background 150ms ease, border-color 150ms ease, color 150ms ease;
}

.button-primary {
  flex: 1;
  color: #fff;
  background: var(--green);
}

.button-primary:hover {
  background: var(--green-dark);
}

.button-secondary {
  color: #52605b;
  background: #fff;
  border-color: var(--line);
}

.button-secondary:hover {
  background: #f7f9f8;
}

.patients-heading {
  margin-bottom: 16px;
}

.patient-count {
  padding: 5px 9px;
  color: var(--green-dark);
  background: var(--green-light);
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
}

.search-wrap {
  position: relative;
  margin-bottom: 15px;
}

.search-icon {
  position: absolute;
  top: 50%;
  left: 12px;
  color: #87938e;
  font-size: 17px;
  pointer-events: none;
  transform: translateY(-50%);
}

.search-input {
  min-height: 42px;
  padding-left: 38px;
  background: #fbfcfb;
}

.patient-list {
  display: grid;
  gap: 10px;
}

.patient-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
  transition: border-color 150ms ease;
}

.patient-card:hover {
  border-color: #cbded6;
}

.patient-main {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 12px;
}

.patient-avatar {
  display: grid;
  width: 40px;
  height: 40px;
  flex: 0 0 auto;
  place-items: center;
  color: var(--green-dark);
  background: var(--green-light);
  border-radius: 50%;
  font-size: 15px;
  font-weight: 750;
}

.patient-info {
  min-width: 0;
}

.patient-name {
  overflow: hidden;
  margin: 0 0 3px;
  font-size: 13px;
  font-weight: 750;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.patient-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 5px 9px;
  color: var(--muted);
  font-size: 11px;
}

.patient-complaint {
  overflow: hidden;
  max-width: 360px;
  margin: 5px 0 0;
  color: #687670;
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.patient-actions {
  display: flex;
  flex: 0 0 auto;
  gap: 6px;
}

.button-small {
  min-height: 32px;
  padding: 6px 9px;
  background: #fff;
  border-color: var(--line);
  font-size: 11px;
}

.button-edit {
  color: var(--green-dark);
}

.button-edit:hover {
  background: var(--green-light);
}

.button-delete {
  color: var(--red);
}

.button-delete:hover {
  background: #fff1f1;
}

.empty-state {
  display: grid;
  min-height: 190px;
  align-content: center;
  justify-items: center;
  padding: 22px;
  color: var(--muted);
  text-align: center;
}

.empty-icon {
  display: grid;
  width: 48px;
  height: 48px;
  margin-bottom: 10px;
  place-items: center;
  color: var(--green);
  background: var(--green-light);
  border-radius: 50%;
  font-size: 22px;
}

.empty-title {
  margin-bottom: 4px;
  color: var(--ink);
  font-size: 13px;
  font-weight: 700;
}

.empty-copy {
  max-width: 260px;
  margin: 0;
  font-size: 12px;
}

.page-footer {
  margin: 20px 0 0;
  color: #87938e;
  font-size: 11px;
  text-align: center;
}

.status-message {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 5;
  max-width: min(380px, calc(100vw - 40px));
  padding: 11px 15px;
  color: #fff;
  background: #263b34;
  border-radius: 9px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  font-size: 12px;
  opacity: 0;
  pointer-events: none;
  transform: translateY(8px);
  transition: opacity 180ms ease, transform 180ms ease;
}

.status-message.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.status-message.is-error {
  background: #9e3535;
}

@media (max-width: 900px) {
  .dashboard {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .content-grid {
    grid-template-columns: minmax(270px, 0.85fr) minmax(0, 1.3fr);
    gap: 14px;
  }

  .panel {
    padding: 18px;
  }

  .patient-card {
    align-items: flex-start;
  }

  .patient-actions {
    flex-direction: column;
  }
}

@media (max-width: 680px) {
  .topbar {
    height: 60px;
    padding: 0 18px;
  }

  .page {
    width: calc(100% - 32px);
    padding-top: 28px;
  }

  .welcome {
    align-items: flex-start;
    flex-direction: column;
    gap: 9px;
    margin-bottom: 19px;
  }

  .today-date {
    margin: 0;
  }

  .dashboard {
    gap: 10px;
    margin-bottom: 15px;
  }

  .stat-card {
    min-height: 85px;
    gap: 10px;
    padding: 13px;
  }

  .stat-icon {
    width: 36px;
    height: 36px;
    border-radius: 10px;
  }

  .stat-label {
    font-size: 11px;
  }

  .stat-value {
    font-size: 21px;
  }

  .content-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .panel {
    padding: 18px;
  }

  .patient-actions {
    flex-direction: row;
  }
}

@media (max-width: 400px) {
  .topbar-label {
    font-size: 11px;
  }

  .dashboard {
    gap: 8px;
  }

  .stat-card {
    gap: 8px;
    padding: 11px 9px;
  }

  .stat-icon {
    width: 31px;
    height: 31px;
    font-size: 18px;
  }

  .stat-label {
    font-size: 10px;
  }

  .stat-value {
    font-size: 19px;
  }

  .patient-card {
    gap: 8px;
    padding: 11px;
  }

  .patient-main {
    gap: 8px;
  }

  .patient-avatar {
    width: 34px;
    height: 34px;
  }

  .button-small {
    padding: 6px 7px;
  }
}
```

### `script.js`

```javascript
"use strict";

const STORAGE_KEY = "klinik-sehat-pasien";

const formMount = document.getElementById("form-mount");
const searchMount = document.getElementById("search-mount");
const patientList = document.getElementById("patient-list");
const statusMessage = document.getElementById("status-message");

let patients = loadPatients();
let editingPatientId = null;
let statusTimeout;

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function loadPatients() {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    if (!storedData) {
      return [];
    }

    const parsedData = JSON.parse(storedData);

    if (!Array.isArray(parsedData)) {
      throw new Error("Format data pasien tidak valid.");
    }

    return parsedData;
  } catch (error) {
    console.error("Data pasien gagal dibaca dari localStorage:", error);
    showMessage("Data tersimpan tidak dapat dibaca. Periksa penyimpanan browser.", true);
    return [];
  }
}

function savePatients() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
    return true;
  } catch (error) {
    console.error("Data pasien gagal disimpan:", error);
    showMessage("Data gagal disimpan di browser. Periksa ruang penyimpanan.", true);
    return false;
  }
}

function showMessage(message, isError = false) {
  window.clearTimeout(statusTimeout);
  statusMessage.textContent = message;
  statusMessage.classList.toggle("is-error", isError);
  statusMessage.classList.add("is-visible");

  statusTimeout = window.setTimeout(() => {
    statusMessage.classList.remove("is-visible");
  }, 3000);
}

function createField({ name, label, type = "text", placeholder = "", required = true, options = [] }) {
  const wrapper = createElement("div", "form-field");
  const labelElement = createElement("label", "form-label", label);
  labelElement.htmlFor = `patient-${name}`;

  if (required) {
    const requiredMark = createElement("span", "required-mark", " *");
    requiredMark.setAttribute("aria-hidden", "true");
    labelElement.appendChild(requiredMark);
  }

  let control;

  if (type === "select") {
    control = document.createElement("select");
    control.appendChild(createElement("option", "", "Pilih jenis kelamin"));
    control.options[0].value = "";
    control.options[0].disabled = true;
    control.options[0].selected = true;

    options.forEach((optionText) => {
      const option = createElement("option", "", optionText);
      option.value = optionText;
      control.appendChild(option);
    });
  } else if (type === "textarea") {
    control = document.createElement("textarea");
    control.placeholder = placeholder;
    control.rows = 3;
  } else {
    control = document.createElement("input");
    control.type = type;
    control.placeholder = placeholder;
  }

  control.id = `patient-${name}`;
  control.name = name;
  control.className = "form-control";
  control.required = required;
  control.setAttribute("aria-describedby", `${name}-error`);

  if (type === "date") {
    control.max = getLocalDateString();
  }

  const error = createElement("span", "field-error");
  error.id = `${name}-error`;

  wrapper.appendChild(labelElement);
  wrapper.appendChild(control);
  wrapper.appendChild(error);

  return { wrapper, control, error };
}

const fieldDefinitions = [
  { name: "nama", label: "Nama Lengkap", placeholder: "Contoh: Siti Rahmawati" },
  { name: "tanggalLahir", label: "Tanggal Lahir", type: "date" },
  {
    name: "jenisKelamin",
    label: "Jenis Kelamin",
    type: "select",
    options: ["Laki-laki", "Perempuan"]
  },
  { name: "telepon", label: "Nomor Telepon", type: "tel", placeholder: "Contoh: 081234567890" },
  { name: "alamat", label: "Alamat", type: "textarea", placeholder: "Masukkan alamat lengkap" },
  { name: "keluhan", label: "Keluhan", type: "textarea", placeholder: "Jelaskan keluhan pasien" }
];

const fields = {};
const form = createElement("form", "patient-form");
form.noValidate = true;

fieldDefinitions.forEach((definition) => {
  const field = createField(definition);
  fields[definition.name] = field;
  form.appendChild(field.wrapper);
});

const formActions = createElement("div", "form-actions");
const submitButton = createElement("button", "button button-primary", "＋ Tambah Pasien");
submitButton.type = "submit";
submitButton.id = "submit-button";

const cancelButton = createElement("button", "button button-secondary", "Batal");
cancelButton.type = "button";
cancelButton.id = "cancel-button";
cancelButton.hidden = true;

formActions.appendChild(submitButton);
formActions.appendChild(cancelButton);
form.appendChild(formActions);
formMount.appendChild(form);

const searchWrap = createElement("div", "search-wrap");
const searchIcon = createElement("span", "search-icon", "⌕");
searchIcon.setAttribute("aria-hidden", "true");

const searchInput = document.createElement("input");
searchInput.type = "search";
searchInput.id = "patient-search";
searchInput.className = "form-control search-input";
searchInput.placeholder = "Cari nama, nomor telepon, atau keluhan...";
searchInput.setAttribute("aria-label", "Cari pasien");

searchWrap.appendChild(searchIcon);
searchWrap.appendChild(searchInput);
searchMount.appendChild(searchWrap);

function getFormValues() {
  return {
    nama: fields.nama.control.value.trim(),
    tanggalLahir: fields.tanggalLahir.control.value,
    jenisKelamin: fields.jenisKelamin.control.value,
    telepon: fields.telepon.control.value.trim(),
    alamat: fields.alamat.control.value.trim(),
    keluhan: fields.keluhan.control.value.trim()
  };
}

function validateForm(values) {
  const errors = {};
  const phoneDigits = values.telepon.replace(/\D/g, "");
  const birthDate = new Date(`${values.tanggalLahir}T00:00:00`);
  const today = new Date(`${getLocalDateString()}T00:00:00`);

  if (values.nama.length < 2) {
    errors.nama = "Nama harus terdiri dari minimal 2 karakter.";
  }

  if (!values.tanggalLahir || Number.isNaN(birthDate.getTime())) {
    errors.tanggalLahir = "Tanggal lahir wajib diisi.";
  } else if (birthDate > today) {
    errors.tanggalLahir = "Tanggal lahir tidak boleh melebihi hari ini.";
  }

  if (!["Laki-laki", "Perempuan"].includes(values.jenisKelamin)) {
    errors.jenisKelamin = "Silakan pilih jenis kelamin.";
  }

  if (phoneDigits.length < 8 || phoneDigits.length > 15) {
    errors.telepon = "Nomor telepon harus berisi 8–15 angka.";
  }

  if (values.alamat.length < 5) {
    errors.alamat = "Alamat harus terdiri dari minimal 5 karakter.";
  }

  if (values.keluhan.length < 3) {
    errors.keluhan = "Keluhan harus terdiri dari minimal 3 karakter.";
  }

  return errors;
}

function showValidationErrors(errors) {
  fieldDefinitions.forEach(({ name }) => {
    const field = fields[name];
    const errorText = errors[name] || "";

    field.error.textContent = errorText;
    field.control.setAttribute("aria-invalid", String(Boolean(errorText)));
  });

  const firstError = fieldDefinitions.find(({ name }) => errors[name]);
  if (firstError) {
    fields[firstError.name].control.focus();
  }
}

function resetForm() {
  form.reset();
  editingPatientId = null;
  submitButton.textContent = "＋ Tambah Pasien";
  cancelButton.hidden = true;
  document.getElementById("form-heading").textContent = "Tambah Pasien";
  showValidationErrors({});
  fields.tanggalLahir.control.max = getLocalDateString();
}

function renderDashboard() {
  document.getElementById("total-patients").textContent = String(patients.length);
  document.getElementById("male-patients").textContent = String(
    patients.filter((patient) => patient.jenisKelamin === "Laki-laki").length
  );
  document.getElementById("female-patients").textContent = String(
    patients.filter((patient) => patient.jenisKelamin === "Perempuan").length
  );
  document.getElementById("today-patients").textContent = String(
    patients.filter((patient) => patient.tanggalDaftar === getLocalDateString()).length
  );

  const count = patients.length;
  document.getElementById("patient-count").textContent = `${count} pasien`;
}

function createPatientCard(patient) {
  const card = createElement("article", "patient-card");
  const main = createElement("div", "patient-main");
  const avatar = createElement("span", "patient-avatar", patient.nama.trim().charAt(0).toUpperCase());
  avatar.setAttribute("aria-hidden", "true");

  const info = createElement("div", "patient-info");
  const name = createElement("h3", "patient-name", patient.nama);
  const meta = createElement("div", "patient-meta");
  const gender = createElement("span", "", patient.jenisKelamin);
  const phone = createElement("span", "", patient.telepon);
  const complaint = createElement("p", "patient-complaint", `Keluhan: ${patient.keluhan}`);

  meta.appendChild(gender);
  meta.appendChild(phone);
  info.appendChild(name);
  info.appendChild(meta);
  info.appendChild(complaint);
  main.appendChild(avatar);
  main.appendChild(info);

  const actions = createElement("div", "patient-actions");
  const editButton = createElement("button", "button button-small button-edit", "Edit");
  editButton.type = "button";
  editButton.setAttribute("aria-label", `Edit data ${patient.nama}`);
  editButton.addEventListener("click", () => editPatient(patient.id));

  const deleteButton = createElement("button", "button button-small button-delete", "Hapus");
  deleteButton.type = "button";
  deleteButton.setAttribute("aria-label", `Hapus data ${patient.nama}`);
  deleteButton.addEventListener("click", () => deletePatient(patient.id));

  actions.appendChild(editButton);
  actions.appendChild(deleteButton);
  card.appendChild(main);
  card.appendChild(actions);

  return card;
}

function renderPatients() {
  patientList.replaceChildren();

  const query = searchInput.value.trim().toLocaleLowerCase("id");
  const filteredPatients = patients.filter((patient) => {
    const searchableText = [
      patient.nama,
      patient.telepon,
      patient.keluhan,
      patient.jenisKelamin
    ].join(" ").toLocaleLowerCase("id");

    return searchableText.includes(query);
  });

  if (filteredPatients.length === 0) {
    const emptyState = createElement("div", "empty-state");
    const icon = createElement("span", "empty-icon", query ? "⌕" : "＋");
    icon.setAttribute("aria-hidden", "true");

    const title = createElement(
      "p",
      "empty-title",
      query ? "Pasien tidak ditemukan" : "Belum ada data pasien"
    );
    const copy = createElement(
      "p",
      "empty-copy",
      query
        ? "Coba gunakan kata kunci pencarian yang berbeda."
        : "Tambahkan pasien melalui formulir untuk mulai mengisi daftar."
    );

    emptyState.appendChild(icon);
    emptyState.appendChild(title);
    emptyState.appendChild(copy);
    patientList.appendChild(emptyState);
    return;
  }

  filteredPatients.forEach((patient) => {
    patientList.appendChild(createPatientCard(patient));
  });
}

function editPatient(patientId) {
  const patient = patients.find((item) => item.id === patientId);
  if (!patient) {
    showMessage("Data pasien tidak ditemukan.", true);
    return;
  }

  editingPatientId = patientId;
  fieldDefinitions.forEach(({ name }) => {
    fields[name].control.value = patient[name];
  });

  showValidationErrors({});
  submitButton.textContent = "Simpan Perubahan";
  cancelButton.hidden = false;
  document.getElementById("form-heading").textContent = "Edit Pasien";
  fields.nama.control.focus();
}

function deletePatient(patientId) {
  const patient = patients.find((item) => item.id === patientId);
  if (!patient) {
    showMessage("Data pasien tidak ditemukan.", true);
    return;
  }

  if (!window.confirm(`Hapus data pasien ${patient.nama}?`)) {
    return;
  }

  const previousPatients = patients;
  patients = patients.filter((item) => item.id !== patientId);

  if (!savePatients()) {
    patients = previousPatients;
    return;
  }

  if (editingPatientId === patientId) {
    resetForm();
  }

  renderDashboard();
  renderPatients();
  showMessage("Data pasien berhasil dihapus.");
}

function createPatientId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const values = getFormValues();
  const errors = validateForm(values);
  showValidationErrors(errors);

  if (Object.keys(errors).length > 0) {
    showMessage("Periksa kembali data yang belum valid.", true);
    return;
  }

  const previousPatients = patients;

  if (editingPatientId) {
    patients = patients.map((patient) => (
      patient.id === editingPatientId
        ? { ...patient, ...values }
        : patient
    ));
  } else {
    patients = [
      {
        id: createPatientId(),
        ...values,
        tanggalDaftar: getLocalDateString()
      },
      ...patients
    ];
  }

  if (!savePatients()) {
    patients = previousPatients;
    return;
  }

  const wasEditing = Boolean(editingPatientId);
  resetForm();
  renderDashboard();
  renderPatients();
  showMessage(wasEditing ? "Data pasien berhasil diperbarui." : "Pasien berhasil ditambahkan.");
});

cancelButton.addEventListener("click", resetForm);
searchInput.addEventListener("input", renderPatients);

document.getElementById("today-date").textContent = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric"
}).format(new Date());

renderDashboard();
renderPatients();
```

Manipulasi DOM dilakukan di `script.js`: formulir dan kolom pencarian dibangun dengan `document.createElement()` lalu ditambahkan memakai `appendChild()`. Kartu dan pesan daftar pasien juga dibuat dengan cara yang sama. Data dari pengguna ditampilkan melalui `textContent`, sehingga tidak diperlakukan sebagai HTML. Data pasien disimpan di `localStorage`, dan dashboard diperbarui setiap kali data berubah.

## @memeyabdal-cantik

Setelah saya uji, ada tiga bug:
1. Tombol Batal selalu tampil walaupun tidak sedang mengedit, karena display: inline-flex pada .button mengalahkan atribut hidden.
2. Pada lebar layar 320px dengan daftar pasien terisi, halaman melebar sekitar 21px ke samping.
3. Kalau data di localStorage rusak, muncul error "Cannot access 'statusTimeout' before initialization" dan formulir tidak tampil, karena loadPatients() dipanggil sebelum statusTimeout dideklarasikan.

Perbaiki ketiganya tanpa mengubah fitur lain. Berikan lagi isi lengkap index.html, style.css, dan script.js langsung di chat ini, jangan hanya potongannya.


## Copilot

Berikut isi lengkap ketiga file dengan tiga perbaikan tersebut.

### `index.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#f5f7f8">
  <title>Data Pasien Klinik</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <header class="topbar">
    <a class="brand" href="#" aria-label="Klinik Sehat">
      <span class="brand-mark" aria-hidden="true">+</span>
      <span>Klinik<span class="brand-accent">Sehat</span></span>
    </a>
    <span class="topbar-label">Sistem Data Pasien</span>
  </header>

  <main class="page">
    <section class="welcome">
      <div>
        <p class="eyebrow">PENGELOLAAN KLINIK</p>
        <h1>Data Pasien</h1>
        <p class="welcome-copy">Kelola informasi pasien klinik dengan mudah dan teratur.</p>
      </div>
      <p class="today-date" id="today-date"></p>
    </section>

    <section class="dashboard" aria-label="Ringkasan pasien">
      <article class="stat-card">
        <span class="stat-icon stat-icon-total" aria-hidden="true">◎</span>
        <div>
          <p class="stat-label">Total Pasien</p>
          <p class="stat-value" id="total-patients">0</p>
        </div>
      </article>
      <article class="stat-card">
        <span class="stat-icon stat-icon-male" aria-hidden="true">♂</span>
        <div>
          <p class="stat-label">Laki-laki</p>
          <p class="stat-value" id="male-patients">0</p>
        </div>
      </article>
      <article class="stat-card">
        <span class="stat-icon stat-icon-female" aria-hidden="true">♀</span>
        <div>
          <p class="stat-label">Perempuan</p>
          <p class="stat-value" id="female-patients">0</p>
        </div>
      </article>
      <article class="stat-card">
        <span class="stat-icon stat-icon-today" aria-hidden="true">✚</span>
        <div>
          <p class="stat-label">Terdaftar Hari Ini</p>
          <p class="stat-value" id="today-patients">0</p>
        </div>
      </article>
    </section>

    <div class="content-grid">
      <section class="panel form-panel" aria-labelledby="form-heading">
        <div class="panel-heading">
          <div>
            <p class="eyebrow">FORMULIR</p>
            <h2 id="form-heading">Tambah Pasien</h2>
          </div>
          <span class="heading-icon" aria-hidden="true">＋</span>
        </div>
        <p class="panel-description">Lengkapi informasi pasien di bawah ini.</p>
        <div id="form-mount"></div>
      </section>

      <section class="panel patients-panel" aria-labelledby="patients-heading">
        <div class="panel-heading patients-heading">
          <div>
            <p class="eyebrow">DATABASE</p>
            <h2 id="patients-heading">Daftar Pasien</h2>
          </div>
          <span class="patient-count" id="patient-count">0 pasien</span>
        </div>
        <div id="search-mount"></div>
        <div id="patient-list" class="patient-list" aria-live="polite"></div>
      </section>
    </div>

    <p class="page-footer">Data pasien tersimpan secara lokal di browser ini.</p>
  </main>

  <div id="status-message" class="status-message" role="status" aria-live="polite"></div>
</body>
</html>
```

### `style.css`

```css
:root {
  color-scheme: light;
  --ink: #1d2b29;
  --muted: #75827e;
  --line: #e7ece9;
  --surface: #ffffff;
  --background: #f5f7f6;
  --green: #16836b;
  --green-dark: #116b57;
  --green-light: #e9f5f1;
  --red: #c34444;
  --shadow: 0 8px 28px rgba(27, 59, 49, 0.055);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  color: var(--ink);
  background: var(--background);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: 14px;
  line-height: 1.5;
}

button,
input,
select,
textarea {
  font: inherit;
}

.topbar {
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 max(24px, calc((100vw - 1180px) / 2));
  background: var(--surface);
  border-bottom: 1px solid var(--line);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--ink);
  font-size: 18px;
  font-weight: 750;
  letter-spacing: -0.6px;
  text-decoration: none;
}

.brand-mark {
  display: grid;
  width: 32px;
  height: 32px;
  place-items: center;
  color: #fff;
  background: var(--green);
  border-radius: 10px;
  font-size: 23px;
  line-height: 1;
}

.brand-accent {
  color: var(--green);
}

.topbar-label {
  color: var(--muted);
  font-size: 13px;
}

.page {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 40px 0 26px;
}

.welcome {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 25px;
}

.eyebrow {
  margin: 0 0 7px;
  color: var(--green);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.25px;
}

h1,
h2,
p {
  margin-top: 0;
}

h1 {
  margin-bottom: 5px;
  font-size: clamp(27px, 4vw, 34px);
  letter-spacing: -1.2px;
  line-height: 1.2;
}

.welcome-copy {
  margin-bottom: 0;
  color: var(--muted);
  font-size: 14px;
}

.today-date {
  flex: 0 0 auto;
  margin: 0 0 3px;
  color: var(--muted);
  font-size: 13px;
}

.dashboard {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  display: flex;
  min-height: 106px;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 13px;
  box-shadow: var(--shadow);
}

.stat-icon {
  display: grid;
  width: 42px;
  height: 42px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 12px;
  font-size: 21px;
  font-weight: 700;
}

.stat-icon-total,
.stat-icon-today {
  color: var(--green);
  background: var(--green-light);
}

.stat-icon-male {
  color: #4975c6;
  background: #edf2fb;
}

.stat-icon-female {
  color: #b25b92;
  background: #f8edf4;
}

.stat-label {
  margin-bottom: 3px;
  color: var(--muted);
  font-size: 12px;
}

.stat-value {
  margin: 0;
  font-size: 24px;
  font-weight: 750;
  letter-spacing: -0.5px;
  line-height: 1.2;
}

.content-grid {
  display: grid;
  grid-template-columns: minmax(300px, 0.82fr) minmax(0, 1.55fr);
  align-items: start;
  gap: 20px;
}

.panel {
  min-width: 0;
  padding: 23px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: var(--shadow);
}

.panel-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.panel-heading .eyebrow {
  margin-bottom: 4px;
}

.panel-heading h2 {
  margin-bottom: 0;
  font-size: 18px;
  letter-spacing: -0.35px;
}

.heading-icon {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  color: var(--green);
  background: var(--green-light);
  border-radius: 10px;
  font-size: 21px;
}

.panel-description {
  margin: 10px 0 20px;
  color: var(--muted);
  font-size: 12px;
}

.patient-form {
  display: grid;
  gap: 14px;
}

.form-field {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  color: #394743;
  font-size: 12px;
  font-weight: 650;
}

.required-mark {
  color: var(--red);
}

.form-control {
  width: 100%;
  min-height: 41px;
  padding: 9px 11px;
  color: var(--ink);
  background: #fff;
  border: 1px solid #dfe6e2;
  border-radius: 8px;
  outline: none;
  transition: border-color 150ms ease, box-shadow 150ms ease;
}

.form-control::placeholder {
  color: #a0aaa6;
}

.form-control:focus {
  border-color: var(--green);
  box-shadow: 0 0 0 3px rgba(22, 131, 107, 0.11);
}

textarea.form-control {
  min-height: 78px;
  resize: vertical;
}

.form-control[aria-invalid="true"] {
  border-color: var(--red);
}

.field-error {
  min-height: 0;
  color: var(--red);
  font-size: 11px;
}

.form-actions {
  display: flex;
  gap: 9px;
  margin-top: 2px;
}

.button {
  min-height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 9px 14px;
  border: 1px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
  transition: background 150ms ease, border-color 150ms ease, color 150ms ease;
}

.button[hidden] {
  display: none;
}

.button-primary {
  flex: 1;
  color: #fff;
  background: var(--green);
}

.button-primary:hover {
  background: var(--green-dark);
}

.button-secondary {
  color: #52605b;
  background: #fff;
  border-color: var(--line);
}

.button-secondary:hover {
  background: #f7f9f8;
}

.patients-heading {
  margin-bottom: 16px;
}

.patient-count {
  padding: 5px 9px;
  color: var(--green-dark);
  background: var(--green-light);
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
}

.search-wrap {
  position: relative;
  margin-bottom: 15px;
}

.search-icon {
  position: absolute;
  top: 50%;
  left: 12px;
  color: #87938e;
  font-size: 17px;
  pointer-events: none;
  transform: translateY(-50%);
}

.search-input {
  min-height: 42px;
  padding-left: 38px;
  background: #fbfcfb;
}

.patient-list {
  display: grid;
  gap: 10px;
}

.patient-card {
  display: flex;
  min-width: 0;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
  transition: border-color 150ms ease;
}

.patient-card:hover {
  border-color: #cbded6;
}

.patient-main {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 12px;
}

.patient-avatar {
  display: grid;
  width: 40px;
  height: 40px;
  flex: 0 0 auto;
  place-items: center;
  color: var(--green-dark);
  background: var(--green-light);
  border-radius: 50%;
  font-size: 15px;
  font-weight: 750;
}

.patient-info {
  min-width: 0;
}

.patient-name {
  overflow: hidden;
  margin: 0 0 3px;
  font-size: 13px;
  font-weight: 750;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.patient-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 5px 9px;
  color: var(--muted);
  font-size: 11px;
}

.patient-meta span {
  min-width: 0;
  overflow-wrap: anywhere;
}

.patient-complaint {
  overflow: hidden;
  max-width: 360px;
  margin: 5px 0 0;
  color: #687670;
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.patient-actions {
  display: flex;
  flex: 0 0 auto;
  gap: 6px;
}

.button-small {
  min-height: 32px;
  padding: 6px 9px;
  background: #fff;
  border-color: var(--line);
  font-size: 11px;
}

.button-edit {
  color: var(--green-dark);
}

.button-edit:hover {
  background: var(--green-light);
}

.button-delete {
  color: var(--red);
}

.button-delete:hover {
  background: #fff1f1;
}

.empty-state {
  display: grid;
  min-height: 190px;
  align-content: center;
  justify-items: center;
  padding: 22px;
  color: var(--muted);
  text-align: center;
}

.empty-icon {
  display: grid;
  width: 48px;
  height: 48px;
  margin-bottom: 10px;
  place-items: center;
  color: var(--green);
  background: var(--green-light);
  border-radius: 50%;
  font-size: 22px;
}

.empty-title {
  margin-bottom: 4px;
  color: var(--ink);
  font-size: 13px;
  font-weight: 700;
}

.empty-copy {
  max-width: 260px;
  margin: 0;
  font-size: 12px;
}

.page-footer {
  margin: 20px 0 0;
  color: #87938e;
  font-size: 11px;
  text-align: center;
}

.status-message {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 5;
  max-width: min(380px, calc(100vw - 40px));
  padding: 11px 15px;
  color: #fff;
  background: #263b34;
  border-radius: 9px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  font-size: 12px;
  opacity: 0;
  pointer-events: none;
  transform: translateY(8px);
  transition: opacity 180ms ease, transform 180ms ease;
}

.status-message.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.status-message.is-error {
  background: #9e3535;
}

@media (max-width: 900px) {
  .dashboard {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .content-grid {
    grid-template-columns: minmax(270px, 0.85fr) minmax(0, 1.3fr);
    gap: 14px;
  }

  .panel {
    padding: 18px;
  }

  .patient-card {
    align-items: flex-start;
  }

  .patient-actions {
    flex-direction: column;
  }
}

@media (max-width: 680px) {
  .topbar {
    height: 60px;
    padding: 0 18px;
  }

  .page {
    width: calc(100% - 32px);
    padding-top: 28px;
  }

  .welcome {
    align-items: flex-start;
    flex-direction: column;
    gap: 9px;
    margin-bottom: 19px;
  }

  .today-date {
    margin: 0;
  }

  .dashboard {
    gap: 10px;
    margin-bottom: 15px;
  }

  .stat-card {
    min-height: 85px;
    gap: 10px;
    padding: 13px;
  }

  .stat-icon {
    width: 36px;
    height: 36px;
    border-radius: 10px;
  }

  .stat-label {
    font-size: 11px;
  }

  .stat-value {
    font-size: 21px;
  }

  .content-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .panel {
    padding: 18px;
  }

  .patient-actions {
    flex-direction: row;
  }
}

@media (max-width: 400px) {
  .topbar-label {
    font-size: 11px;
  }

  .dashboard {
    gap: 8px;
  }

  .stat-card {
    gap: 8px;
    padding: 11px 9px;
  }

  .stat-icon {
    width: 31px;
    height: 31px;
    font-size: 18px;
  }

  .stat-label {
    font-size: 10px;
  }

  .stat-value {
    font-size: 19px;
  }

  .patient-card {
    gap: 8px;
    padding: 11px;
  }

  .patient-main {
    gap: 8px;
  }

  .patient-avatar {
    width: 34px;
    height: 34px;
  }

  .button-small {
    padding: 6px 7px;
  }
}
```

### `script.js`

```javascript
"use strict";

const STORAGE_KEY = "klinik-sehat-pasien";

const formMount = document.getElementById("form-mount");
const searchMount = document.getElementById("search-mount");
const patientList = document.getElementById("patient-list");
const statusMessage = document.getElementById("status-message");

let statusTimeout;
let patients = loadPatients();
let editingPatientId = null;

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function loadPatients() {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    if (!storedData) {
      return [];
    }

    const parsedData = JSON.parse(storedData);

    if (!Array.isArray(parsedData)) {
      throw new Error("Format data pasien tidak valid.");
    }

    return parsedData;
  } catch (error) {
    console.error("Data pasien gagal dibaca dari localStorage:", error);
    showMessage("Data tersimpan tidak dapat dibaca. Periksa penyimpanan browser.", true);
    return [];
  }
}

function savePatients() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
    return true;
  } catch (error) {
    console.error("Data pasien gagal disimpan:", error);
    showMessage("Data gagal disimpan di browser. Periksa ruang penyimpanan.", true);
    return false;
  }
}

function showMessage(message, isError = false) {
  window.clearTimeout(statusTimeout);
  statusMessage.textContent = message;
  statusMessage.classList.toggle("is-error", isError);
  statusMessage.classList.add("is-visible");

  statusTimeout = window.setTimeout(() => {
    statusMessage.classList.remove("is-visible");
  }, 3000);
}

function createField({ name, label, type = "text", placeholder = "", required = true, options = [] }) {
  const wrapper = createElement("div", "form-field");
  const labelElement = createElement("label", "form-label", label);
  labelElement.htmlFor = `patient-${name}`;

  if (required) {
    const requiredMark = createElement("span", "required-mark", " *");
    requiredMark.setAttribute("aria-hidden", "true");
    labelElement.appendChild(requiredMark);
  }

  let control;

  if (type === "select") {
    control = document.createElement("select");
    control.appendChild(createElement("option", "", "Pilih jenis kelamin"));
    control.options[0].value = "";
    control.options[0].disabled = true;
    control.options[0].selected = true;

    options.forEach((optionText) => {
      const option = createElement("option", "", optionText);
      option.value = optionText;
      control.appendChild(option);
    });
  } else if (type === "textarea") {
    control = document.createElement("textarea");
    control.placeholder = placeholder;
    control.rows = 3;
  } else {
    control = document.createElement("input");
    control.type = type;
    control.placeholder = placeholder;
  }

  control.id = `patient-${name}`;
  control.name = name;
  control.className = "form-control";
  control.required = required;
  control.setAttribute("aria-describedby", `${name}-error`);

  if (type === "date") {
    control.max = getLocalDateString();
  }

  const error = createElement("span", "field-error");
  error.id = `${name}-error`;

  wrapper.appendChild(labelElement);
  wrapper.appendChild(control);
  wrapper.appendChild(error);

  return { wrapper, control, error };
}

const fieldDefinitions = [
  { name: "nama", label: "Nama Lengkap", placeholder: "Contoh: Siti Rahmawati" },
  { name: "tanggalLahir", label: "Tanggal Lahir", type: "date" },
  {
    name: "jenisKelamin",
    label: "Jenis Kelamin",
    type: "select",
    options: ["Laki-laki", "Perempuan"]
  },
  { name: "telepon", label: "Nomor Telepon", type: "tel", placeholder: "Contoh: 081234567890" },
  { name: "alamat", label: "Alamat", type: "textarea", placeholder: "Masukkan alamat lengkap" },
  { name: "keluhan", label: "Keluhan", type: "textarea", placeholder: "Jelaskan keluhan pasien" }
];

const fields = {};
const form = createElement("form", "patient-form");
form.noValidate = true;

fieldDefinitions.forEach((definition) => {
  const field = createField(definition);
  fields[definition.name] = field;
  form.appendChild(field.wrapper);
});

const formActions = createElement("div", "form-actions");
const submitButton = createElement("button", "button button-primary", "＋ Tambah Pasien");
submitButton.type = "submit";
submitButton.id = "submit-button";

const cancelButton = createElement("button", "button button-secondary", "Batal");
cancelButton.type = "button";
cancelButton.id = "cancel-button";
cancelButton.hidden = true;

formActions.appendChild(submitButton);
formActions.appendChild(cancelButton);
form.appendChild(formActions);
formMount.appendChild(form);

const searchWrap = createElement("div", "search-wrap");
const searchIcon = createElement("span", "search-icon", "⌕");
searchIcon.setAttribute("aria-hidden", "true");

const searchInput = document.createElement("input");
searchInput.type = "search";
searchInput.id = "patient-search";
searchInput.className = "form-control search-input";
searchInput.placeholder = "Cari nama, nomor telepon, atau keluhan...";
searchInput.setAttribute("aria-label", "Cari pasien");

searchWrap.appendChild(searchIcon);
searchWrap.appendChild(searchInput);
searchMount.appendChild(searchWrap);

function getFormValues() {
  return {
    nama: fields.nama.control.value.trim(),
    tanggalLahir: fields.tanggalLahir.control.value,
    jenisKelamin: fields.jenisKelamin.control.value,
    telepon: fields.telepon.control.value.trim(),
    alamat: fields.alamat.control.value.trim(),
    keluhan: fields.keluhan.control.value.trim()
  };
}

function validateForm(values) {
  const errors = {};
  const phoneDigits = values.telepon.replace(/\D/g, "");
  const birthDate = new Date(`${values.tanggalLahir}T00:00:00`);
  const today = new Date(`${getLocalDateString()}T00:00:00`);

  if (values.nama.length < 2) {
    errors.nama = "Nama harus terdiri dari minimal 2 karakter.";
  }

  if (!values.tanggalLahir || Number.isNaN(birthDate.getTime())) {
    errors.tanggalLahir = "Tanggal lahir wajib diisi.";
  } else if (birthDate > today) {
    errors.tanggalLahir = "Tanggal lahir tidak boleh melebihi hari ini.";
  }

  if (!["Laki-laki", "Perempuan"].includes(values.jenisKelamin)) {
    errors.jenisKelamin = "Silakan pilih jenis kelamin.";
  }

  if (phoneDigits.length < 8 || phoneDigits.length > 15) {
    errors.telepon = "Nomor telepon harus berisi 8–15 angka.";
  }

  if (values.alamat.length < 5) {
    errors.alamat = "Alamat harus terdiri dari minimal 5 karakter.";
  }

  if (values.keluhan.length < 3) {
    errors.keluhan = "Keluhan harus terdiri dari minimal 3 karakter.";
  }

  return errors;
}

function showValidationErrors(errors) {
  fieldDefinitions.forEach(({ name }) => {
    const field = fields[name];
    const errorText = errors[name] || "";

    field.error.textContent = errorText;
    field.control.setAttribute("aria-invalid", String(Boolean(errorText)));
  });

  const firstError = fieldDefinitions.find(({ name }) => errors[name]);
  if (firstError) {
    fields[firstError.name].control.focus();
  }
}

function resetForm() {
  form.reset();
  editingPatientId = null;
  submitButton.textContent = "＋ Tambah Pasien";
  cancelButton.hidden = true;
  document.getElementById("form-heading").textContent = "Tambah Pasien";
  showValidationErrors({});
  fields.tanggalLahir.control.max = getLocalDateString();
}

function renderDashboard() {
  document.getElementById("total-patients").textContent = String(patients.length);
  document.getElementById("male-patients").textContent = String(
    patients.filter((patient) => patient.jenisKelamin === "Laki-laki").length
  );
  document.getElementById("female-patients").textContent = String(
    patients.filter((patient) => patient.jenisKelamin === "Perempuan").length
  );
  document.getElementById("today-patients").textContent = String(
    patients.filter((patient) => patient.tanggalDaftar === getLocalDateString()).length
  );

  const count = patients.length;
  document.getElementById("patient-count").textContent = `${count} pasien`;
}

function createPatientCard(patient) {
  const card = createElement("article", "patient-card");
  const main = createElement("div", "patient-main");
  const avatar = createElement("span", "patient-avatar", patient.nama.trim().charAt(0).toUpperCase());
  avatar.setAttribute("aria-hidden", "true");

  const info = createElement("div", "patient-info");
  const name = createElement("h3", "patient-name", patient.nama);
  const meta = createElement("div", "patient-meta");
  const gender = createElement("span", "", patient.jenisKelamin);
  const phone = createElement("span", "", patient.telepon);
  const complaint = createElement("p", "patient-complaint", `Keluhan: ${patient.keluhan}`);

  meta.appendChild(gender);
  meta.appendChild(phone);
  info.appendChild(name);
  info.appendChild(meta);
  info.appendChild(complaint);
  main.appendChild(avatar);
  main.appendChild(info);

  const actions = createElement("div", "patient-actions");
  const editButton = createElement("button", "button button-small button-edit", "Edit");
  editButton.type = "button";
  editButton.setAttribute("aria-label", `Edit data ${patient.nama}`);
  editButton.addEventListener("click", () => editPatient(patient.id));

  const deleteButton = createElement("button", "button button-small button-delete", "Hapus");
  deleteButton.type = "button";
  deleteButton.setAttribute("aria-label", `Hapus data ${patient.nama}`);
  deleteButton.addEventListener("click", () => deletePatient(patient.id));

  actions.appendChild(editButton);
  actions.appendChild(deleteButton);
  card.appendChild(main);
  card.appendChild(actions);

  return card;
}

function renderPatients() {
  patientList.replaceChildren();

  const query = searchInput.value.trim().toLocaleLowerCase("id");
  const filteredPatients = patients.filter((patient) => {
    const searchableText = [
      patient.nama,
      patient.telepon,
      patient.keluhan,
      patient.jenisKelamin
    ].join(" ").toLocaleLowerCase("id");

    return searchableText.includes(query);
  });

  if (filteredPatients.length === 0) {
    const emptyState = createElement("div", "empty-state");
    const icon = createElement("span", "empty-icon", query ? "⌕" : "＋");
    icon.setAttribute("aria-hidden", "true");

    const title = createElement(
      "p",
      "empty-title",
      query ? "Pasien tidak ditemukan" : "Belum ada data pasien"
    );
    const copy = createElement(
      "p",
      "empty-copy",
      query
        ? "Coba gunakan kata kunci pencarian yang berbeda."
        : "Tambahkan pasien melalui formulir untuk mulai mengisi daftar."
    );

    emptyState.appendChild(icon);
    emptyState.appendChild(title);
    emptyState.appendChild(copy);
    patientList.appendChild(emptyState);
    return;
  }

  filteredPatients.forEach((patient) => {
    patientList.appendChild(createPatientCard(patient));
  });
}

function editPatient(patientId) {
  const patient = patients.find((item) => item.id === patientId);
  if (!patient) {
    showMessage("Data pasien tidak ditemukan.", true);
    return;
  }

  editingPatientId = patientId;
  fieldDefinitions.forEach(({ name }) => {
    fields[name].control.value = patient[name];
  });

  showValidationErrors({});
  submitButton.textContent = "Simpan Perubahan";
  cancelButton.hidden = false;
  document.getElementById("form-heading").textContent = "Edit Pasien";
  fields.nama.control.focus();
}

function deletePatient(patientId) {
  const patient = patients.find((item) => item.id === patientId);
  if (!patient) {
    showMessage("Data pasien tidak ditemukan.", true);
    return;
  }

  if (!window.confirm(`Hapus data pasien ${patient.nama}?`)) {
    return;
  }

  const previousPatients = patients;
  patients = patients.filter((item) => item.id !== patientId);

  if (!savePatients()) {
    patients = previousPatients;
    return;
  }

  if (editingPatientId === patientId) {
    resetForm();
  }

  renderDashboard();
  renderPatients();
  showMessage("Data pasien berhasil dihapus.");
}

function createPatientId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const values = getFormValues();
  const errors = validateForm(values);
  showValidationErrors(errors);

  if (Object.keys(errors).length > 0) {
    showMessage("Periksa kembali data yang belum valid.", true);
    return;
  }

  const previousPatients = patients;

  if (editingPatientId) {
    patients = patients.map((patient) => (
      patient.id === editingPatientId
        ? { ...patient, ...values }
        : patient
    ));
  } else {
    patients = [
      {
        id: createPatientId(),
        ...values,
        tanggalDaftar: getLocalDateString()
      },
      ...patients
    ];
  }

  if (!savePatients()) {
    patients = previousPatients;
    return;
  }

  const wasEditing = Boolean(editingPatientId);
  resetForm();
  renderDashboard();
  renderPatients();
  showMessage(wasEditing ? "Data pasien berhasil diperbarui." : "Pasien berhasil ditambahkan.");
});

cancelButton.addEventListener("click", resetForm);
searchInput.addEventListener("input", renderPatients);

document.getElementById("today-date").textContent = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric"
}).format(new Date());

renderDashboard();
renderPatients();
```

Tombol Batal sekarang disembunyikan lewat aturan CSS khusus untuk atribut `hidden`. Metadata pasien dapat membungkus teks panjang pada layar sempit, dan `statusTimeout` dideklarasikan sebelum `loadPatients()` dipanggil agar penanganan data rusak tidak mengalami error inisialisasi.

## @memeyabdal-cantik

Ganti nama aplikasinya menjadi RME (Rekam Medis Elektronik). Ubah hanya teks di index.html:
1. <title> menjadi "RME - Rekam Medis Elektronik".
2. Nama "KlinikSehat" di kiri atas menjadi "RME", termasuk aria-label-nya.
3. Judul besar "Data Pasien" menjadi "Rekam Medis Elektronik".

Jangan ubah id, class, style.css, dan script.js. Berikan isi lengkap index.html langsung di chat ini.

## Copilot

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#f5f7f8">
  <title>RME - Rekam Medis Elektronik</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <header class="topbar">
    <a class="brand" href="#" aria-label="RME">
      <span class="brand-mark" aria-hidden="true">+</span>
      <span>RME</span>
    </a>
    <span class="topbar-label">Sistem Data Pasien</span>
  </header>

  <main class="page">
    <section class="welcome">
      <div>
        <p class="eyebrow">PENGELOLAAN KLINIK</p>
        <h1>Rekam Medis Elektronik</h1>
        <p class="welcome-copy">Kelola informasi pasien klinik dengan mudah dan teratur.</p>
      </div>
      <p class="today-date" id="today-date"></p>
    </section>

    <section class="dashboard" aria-label="Ringkasan pasien">
      <article class="stat-card">
        <span class="stat-icon stat-icon-total" aria-hidden="true">◎</span>
        <div>
          <p class="stat-label">Total Pasien</p>
          <p class="stat-value" id="total-patients">0</p>
        </div>
      </article>
      <article class="stat-card">
        <span class="stat-icon stat-icon-male" aria-hidden="true">♂</span>
        <div>
          <p class="stat-label">Laki-laki</p>
          <p class="stat-value" id="male-patients">0</p>
        </div>
      </article>
      <article class="stat-card">
        <span class="stat-icon stat-icon-female" aria-hidden="true">♀</span>
        <div>
          <p class="stat-label">Perempuan</p>
          <p class="stat-value" id="female-patients">0</p>
        </div>
      </article>
      <article class="stat-card">
        <span class="stat-icon stat-icon-today" aria-hidden="true">✚</span>
        <div>
          <p class="stat-label">Terdaftar Hari Ini</p>
          <p class="stat-value" id="today-patients">0</p>
        </div>
      </article>
    </section>

    <div class="content-grid">
      <section class="panel form-panel" aria-labelledby="form-heading">
        <div class="panel-heading">
          <div>
            <p class="eyebrow">FORMULIR</p>
            <h2 id="form-heading">Tambah Pasien</h2>
          </div>
          <span class="heading-icon" aria-hidden="true">＋</span>
        </div>
        <p class="panel-description">Lengkapi informasi pasien di bawah ini.</p>
        <div id="form-mount"></div>
      </section>

      <section class="panel patients-panel" aria-labelledby="patients-heading">
        <div class="panel-heading patients-heading">
          <div>
            <p class="eyebrow">DATABASE</p>
            <h2 id="patients-heading">Daftar Pasien</h2>
          </div>
          <span class="patient-count" id="patient-count">0 pasien</span>
        </div>
        <div id="search-mount"></div>
        <div id="patient-list" class="patient-list" aria-live="polite"></div>
      </section>
    </div>

    <p class="page-footer">Data pasien tersimpan secara lokal di browser ini.</p>
  </main>

  <div id="status-message" class="status-message" role="status" aria-live="polite"></div>
</body>
</html>
```
