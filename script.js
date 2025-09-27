const form = document.getElementById("belajarForm");
const tableBody = document.querySelector("table tbody");

// Modal
const modal = document.getElementById("modal");
const modalMessage = document.getElementById("modal-message");
const closeModal = document.getElementById("closeModal");

function showModal(message) {
  modalMessage.textContent = message;
  modal.style.display = "flex";
}

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

// Tambah Data dari Form ke Tabel
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = form.nama.value;
  const tanggal = form.tanggal_lahir.value;
  const gender = form.gender.value;
  const pesan = form.pesan.value;

  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${nama}</td>
    <td>${new Date(tanggal).toDateString()}</td>
    <td>${gender}</td>
    <td>${pesan}</td>
    <td><a href="#">Klik Disini</a></td>
    <td><i class="fas fa-trash delete-icon"></i></td>
  `;

  tableBody.appendChild(row);
  addDeleteEvent(row.querySelector(".delete-icon"));

  showModal("Data berhasil disimpan!");
  form.reset();
});

// Fungsi Delete Data
function addDeleteEvent(icon) {
  icon.addEventListener("click", () => {
    icon.parentElement.parentElement.remove();
    showModal("Data berhasil dihapus!");
  });
}

// Aktifkan delete untuk data awal
document.querySelectorAll(".delete-icon").forEach(addDeleteEvent);
