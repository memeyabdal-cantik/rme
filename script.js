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
