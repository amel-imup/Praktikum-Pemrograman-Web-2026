const API_URL = "/api/mahasiswa";

let listMahasiswa = [];

const formMahasiswa = document.getElementById("formMahasiswa");
const mahasiswaId = document.getElementById("mahasiswaId");
const nimInput = document.getElementById("nim");
const namaInput = document.getElementById("nama");
const jurusanInput = document.getElementById("jurusan");
const emailInput = document.getElementById("email");
const searchInput = document.getElementById("searchInput");
const tabelMahasiswa = document.getElementById("tabelMahasiswa");
const totalMahasiswa = document.getElementById("totalMahasiswa");
const statusMessage = document.getElementById("statusMessage");
const formTitle = document.getElementById("formTitle");
const submitButton = document.getElementById("submitButton");
const cancelEdit = document.getElementById("cancelEdit");

document.addEventListener("DOMContentLoaded", ambilDataMahasiswa);

async function ambilDataMahasiswa() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Gagal mengambil data mahasiswa");
    listMahasiswa = await response.json();
    tampilkanMahasiswa(listMahasiswa);
    perbaruiCounter();
  } catch (error) {
    tampilkanPesan(error.message, true);
    tabelMahasiswa.innerHTML = '<tr><td colspan="6" class="empty">Data tidak dapat dimuat. Periksa server dan koneksi database.</td></tr>';
  }
}

// FITUR 1: Search filter real-time menggunakan listMahasiswa.filter()
searchInput.addEventListener("input", function () {
  const kataKunci = this.value.toLowerCase().trim();

  const hasilPencarian = listMahasiswa.filter((mahasiswa) => {
    return (
      String(mahasiswa.nim).toLowerCase().includes(kataKunci) ||
      String(mahasiswa.nama).toLowerCase().includes(kataKunci) ||
      String(mahasiswa.jurusan).toLowerCase().includes(kataKunci) ||
      String(mahasiswa.email).toLowerCase().includes(kataKunci)
    );
  });

  tampilkanMahasiswa(hasilPencarian);
});

function tampilkanMahasiswa(data) {
  if (data.length === 0) {
    tabelMahasiswa.innerHTML = '<tr><td colspan="6" class="empty">Tidak ada data mahasiswa yang cocok.</td></tr>';
    return;
  }

  tabelMahasiswa.innerHTML = data.map((mahasiswa, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${escapeHTML(mahasiswa.nim)}</td>
      <td>${escapeHTML(mahasiswa.nama)}</td>
      <td>${escapeHTML(mahasiswa.jurusan)}</td>
      <td>${escapeHTML(mahasiswa.email)}</td>
      <td class="action-cell">
        <button class="small-button edit" onclick="editMahasiswa(${Number(mahasiswa.id)})">Edit</button>
        <button class="small-button delete" onclick="hapusMahasiswa(${Number(mahasiswa.id)})">Hapus</button>
      </td>
    </tr>
  `).join("");
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function perbaruiCounter() {
  // Menggunakan seluruh data, bukan hasil filter pencarian.
  totalMahasiswa.textContent = `Total Mahasiswa Terdaftar: ${listMahasiswa.length} Orang`;
}

function tampilkanPesan(pesan, error = false) {
  statusMessage.textContent = pesan;
  statusMessage.classList.toggle("error", error);
}

formMahasiswa.addEventListener("submit", async function (event) {
  event.preventDefault();

  const id = mahasiswaId.value;
  const dataMahasiswa = {
    nim: nimInput.value.trim(),
    nama: namaInput.value.trim(),
    jurusan: jurusanInput.value.trim(),
    email: emailInput.value.trim()
  };

  // FITUR 2: Validasi NIM duplikat di frontend menggunakan .some().
  // Saat edit, data dengan ID yang sedang diedit tidak dianggap duplikat.
  const nimSudahAda = listMahasiswa.some((mahasiswa) =>
    String(mahasiswa.nim).toLowerCase() === dataMahasiswa.nim.toLowerCase() &&
    String(mahasiswa.id) !== String(id)
  );

  if (nimSudahAda) {
    alert("NIM sudah terdaftar!");
    return;
  }

  try {
    const url = id ? `${API_URL}/${id}` : API_URL;
    const method = id ? "PUT" : "POST";

    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataMahasiswa)
    });
    const result = await response.json();

    if (!response.ok) {
      if (response.status === 409) {
        alert("NIM sudah terdaftar!");
        return;
      }
      throw new Error(result.message || "Gagal menyimpan data");
    }

    tampilkanPesan(result.message);
    resetForm();
    await ambilDataMahasiswa();
    // Terapkan kembali filter yang sedang diketik setelah data diperbarui.
    searchInput.dispatchEvent(new Event("input"));
  } catch (error) {
    tampilkanPesan(error.message, true);
  }
});

function editMahasiswa(id) {
  const mahasiswa = listMahasiswa.find((item) => Number(item.id) === Number(id));
  if (!mahasiswa) return;

  mahasiswaId.value = mahasiswa.id;
  nimInput.value = mahasiswa.nim;
  namaInput.value = mahasiswa.nama;
  jurusanInput.value = mahasiswa.jurusan;
  emailInput.value = mahasiswa.email;

  formTitle.textContent = "Edit Mahasiswa";
  submitButton.textContent = "Simpan Perubahan";
  cancelEdit.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

cancelEdit.addEventListener("click", resetForm);

function resetForm() {
  formMahasiswa.reset();
  mahasiswaId.value = "";
  formTitle.textContent = "Tambah Mahasiswa";
  submitButton.textContent = "Simpan Data";
  cancelEdit.classList.add("hidden");
}

async function hapusMahasiswa(id) {
  const yakin = confirm("Apakah kamu yakin ingin menghapus data mahasiswa ini?");
  if (!yakin) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Gagal menghapus data");

    tampilkanPesan(result.message);
    await ambilDataMahasiswa();
    searchInput.dispatchEvent(new Event("input"));
  } catch (error) {
    tampilkanPesan(error.message, true);
  }
}
