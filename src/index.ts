import * as readlineSync from "readline-sync";

interface Tugas {
  id: string; // Kode unik tugas, contoh: "TGS-001"
  judul: string; // Nama/judul tugas kuliah
  mataKuliah: string; // Nama mata kuliah terkait
  deadline: string; // Tanggal batas waktu, format "YYYY-MM-DD"
  prioritas: number; // Tingkat prioritas: 1 = Tinggi, 2 = Sedang, 3 = Rendah
  estimasiJam: number; // Perkiraan waktu pengerjaan (dalam jam)
  selesai: boolean; // Status: true = selesai, false = belum selesai
}

let daftarTugas: Tugas[] = [
  { id: "TGS-001", judul: "Laporan Praktikum Basis Data", mataKuliah: "Basis Data", deadline: "2026-11-29", prioritas: 1, estimasiJam: 4, selesai: false },
  { id: "TGS-002", judul: "Tugas Kalkulus Integral", mataKuliah: "Kalkulus II", deadline: "2026-12-02", prioritas: 2, estimasiJam: 3, selesai: false },
  { id: "TGS-003", judul: "Review Jurnal Algoritma", mataKuliah: "Struktur Data", deadline: "2026-11-27", prioritas: 1, estimasiJam: 2, selesai: true },
  { id: "TGS-004", judul: "Makalah Etika Profesi", mataKuliah: "Etika Profesi TI", deadline: "2026-12-10", prioritas: 3, estimasiJam: 5, selesai: false },
  { id: "TGS-005", judul: "Latihan Soal Jaringan Komputer", mataKuliah: "Jaringan Komputer", deadline: "2026-11-30", prioritas: 2, estimasiJam: 2, selesai: false },
];

let nomorTerakhir: number = 5;
const JUMLAH_MENU: number = 6; // banyaknya pilihan fitur (tidak termasuk keluar)
const NAMA_APLIKASI: string = "To-Do List Mahasiswa";

function tampilkanMenuUtama(): void {
  console.log("\n==============================================");
  console.log(`   ${NAMA_APLIKASI} - MENU UTAMA`);
  console.log("==============================================");
  console.log("1. Tambah Tugas");
  console.log("2. Lihat Semua Tugas");
  console.log("3. Ubah Tugas");
  console.log("4. Hapus Tugas");
  console.log("5. Cari Tugas");
  console.log("6. Rekap Tugas");
  console.log("0. Keluar");
  console.log("==============================================");
}

function hitungSisaHari(deadline: string): number {
  const satuHariMs: number = 1000 * 60 * 60 * 24;
  const sekarang: Date = new Date();
  const batasWaktu: Date = new Date(deadline);

  const selisihMs: number = batasWaktu.getTime() - sekarang.getTime();
  const sisaHari: number = selisihMs / satuHariMs;

  return Math.floor(sisaHari);
}

function getLabelPrioritas(prioritas: number): string {
  let label: string;

  switch (prioritas) {
    case 1:
      label = "Tinggi";
      break;
    case 2:
      label = "Sedang";
      break;
    case 3:
      label = "Rendah";
      break;
    default:
      label = "Tidak diketahui";
  }

  return label;
}

function getStatusUrgensi(deadline: string, selesai: boolean): string {
  const sisa: number = hitungSisaHari(deadline);

  if (selesai === true) {
    return "Selesai";
  } else if (sisa < 0) {
    return "Terlambat";
  } else if (sisa <= 2) {
    return "Mendesak";
  } else {
    return "Aman";
  }
}

function cetakDetailTugas(tugas: Tugas): void {
  console.log("----------------------------------------------");
  console.log("ID          :", tugas.id);
  console.log("Judul       :", tugas.judul);
  console.log("Mata Kuliah :", tugas.mataKuliah);
  console.log("Deadline    :", tugas.deadline);
  console.log("Prioritas   :", getLabelPrioritas(tugas.prioritas));
  console.log("Estimasi    :", tugas.estimasiJam, "jam");
  console.log("Status      :", tugas.selesai ? "Selesai" : "Belum Selesai");
  console.log("Urgensi     :", getStatusUrgensi(tugas.deadline, tugas.selesai));
}

// VALIDASI TANGGAL
function isFormatTanggalValid(tanggal: string): boolean {
  const pola: RegExp = /^\d{4}-\d{2}-\d{2}$/;

  if (!pola.test(tanggal)) {
    return false;
  }

  const [tahun, bulan, hari] = tanggal.split("-").map(Number);
  const tglTerbentuk: Date = new Date(tahun, bulan - 1, hari);

  return (
    tglTerbentuk.getFullYear() === tahun &&
    tglTerbentuk.getMonth() === bulan - 1 &&
    tglTerbentuk.getDate() === hari
  );
}

// FITUR CREATE: TAMBAH TUGAS
function tambahTugas(): void {
  console.log("\n=== TAMBAH TUGAS ===");

  const judul: string = readlineSync.question("Judul tugas: ").trim();
  const mataKuliah: string = readlineSync.question("Mata kuliah: ").trim();
  const deadline: string = readlineSync.question("Deadline (YYYY-MM-DD): ").trim();
  const prioritasInput: string = readlineSync.question("Prioritas (1 Tinggi, 2 Sedang, 3 Rendah): ").trim();
  const estimasiInput: string = readlineSync.question("Estimasi jam pengerjaan: ").trim();

  if (judul === "" || mataKuliah === "" || deadline === "") {
    console.log("Judul, mata kuliah, dan deadline tidak boleh kosong!");
    return;
  }

  if (!isFormatTanggalValid(deadline)) {
    console.log("Format deadline salah atau tanggal tidak ada. Gunakan YYYY-MM-DD.");
    return;
  }

  const prioritas: number = Number(prioritasInput);
  if (prioritasInput === "" || isNaN(prioritas) || !Number.isInteger(prioritas) || prioritas < 1 || prioritas > 3) {
    console.log("Prioritas harus berupa angka 1, 2, atau 3!");
    return;
  }

  const estimasiJam: number = Number(estimasiInput);
  if (estimasiInput === "" || isNaN(estimasiJam) || estimasiJam <= 0) {
    console.log("Estimasi jam harus berupa angka dan lebih dari 0!");
    return;
  }

  nomorTerakhir += 1;
  const idBaru: string = "TGS-" + String(nomorTerakhir).padStart(3, "0");

  const tugasBaru: Tugas = {
    id: idBaru,
    judul: judul,
    mataKuliah: mataKuliah,
    deadline: deadline,
    prioritas: prioritas,
    estimasiJam: estimasiJam,
    selesai: false,
  };

  daftarTugas.push(tugasBaru);
  console.log(`Tugas berhasil ditambahkan dengan ID ${idBaru}!`);
}

// FITUR READ: LIHAT SEMUA TUGAS
function tampilkanSemuaTugas(): void {
  console.log(`\n=== DAFTAR SEMUA TUGAS (${daftarTugas.length} data) ===`);

  if (daftarTugas.length === 0) {
    console.log("Belum ada data tugas yang tersimpan.");
    return;
  }

  let jumlahSelesai: number = 0;
  let totalJamBelumSelesai: number = 0;

  for (let i: number = 0; i < daftarTugas.length; i++) {
    const tugasSaatIni: Tugas = daftarTugas[i];
    cetakDetailTugas(tugasSaatIni);

    if (tugasSaatIni.selesai === true) {
      jumlahSelesai += 1;
    } else {
      totalJamBelumSelesai += tugasSaatIni.estimasiJam;
    }
  }

  const jumlahBelumSelesai: number = daftarTugas.length - jumlahSelesai;
  console.log("==============================================");
  console.log("Total Tugas   :", daftarTugas.length);
  console.log("Selesai       :", jumlahSelesai, "| Belum Selesai:", jumlahBelumSelesai);
  console.log("Sisa Beban    :", totalJamBelumSelesai, "jam pengerjaan");
}

// FITUR UPDATE: UBAH TUGAS
function ubahTugasById(id: string): boolean {
  let indexDitemukan: number = -1;

  for (let i: number = 0; i < daftarTugas.length; i++) {
    if (daftarTugas[i].id === id) {
      indexDitemukan = i;
      break;
    }
  }

  if (indexDitemukan === -1) {
    console.log("Tugas dengan ID " + id + " tidak ditemukan!");
    return false;
  }

  const tugasTarget: Tugas = daftarTugas[indexDitemukan];
  console.log("\nData tugas saat ini:");
  cetakDetailTugas(tugasTarget);

  console.log("\nPilih bagian yang ingin diubah:");
  console.log("1. Tandai Selesai / Belum Selesai");
  console.log("2. Ubah Judul Tugas");
  console.log("3. Ubah Mata Kuliah");
  console.log("4. Ubah Deadline");
  console.log("5. Ubah Prioritas");
  console.log("6. Ubah Estimasi Jam");

  const pilihanUbah: number = Number(readlineSync.question("Pilih opsi (1-6): "));

  switch (pilihanUbah) {
    case 1:
      tugasTarget.selesai = !tugasTarget.selesai;
      console.log("Status tugas diperbarui menjadi:", tugasTarget.selesai ? "Selesai" : "Belum Selesai");
      return true;

    case 2: {
      const judulBaru: string = readlineSync.question("Masukkan judul baru: ").trim();
      if (judulBaru === "") {
        console.log("Judul tidak boleh kosong! Perubahan dibatalkan.");
        return false;
      }
      tugasTarget.judul = judulBaru;
      console.log("Judul tugas berhasil diperbarui!");
      return true;
    }

    case 3: {
      const matkulBaru: string = readlineSync.question("Masukkan mata kuliah baru: ").trim();
      if (matkulBaru === "") {
        console.log("Mata kuliah tidak boleh kosong! Perubahan dibatalkan.");
        return false;
      }
      tugasTarget.mataKuliah = matkulBaru;
      console.log("Mata kuliah berhasil diperbarui!");
      return true;
    }

    case 4: {
      const deadlineBaru: string = readlineSync.question("Masukkan deadline baru (YYYY-MM-DD): ").trim();
      if (!isFormatTanggalValid(deadlineBaru)) {
        console.log("Format deadline salah atau tanggal tidak ada! Perubahan dibatalkan.");
        return false;
      }
      tugasTarget.deadline = deadlineBaru;
      console.log("Deadline berhasil diperbarui!");
      return true;
    }

    case 5: {
      const prioritasBaru: number = Number(readlineSync.question("Masukkan prioritas baru (1 Tinggi, 2 Sedang, 3 Rendah): "));
      if (!Number.isInteger(prioritasBaru) || prioritasBaru < 1 || prioritasBaru > 3) {
        console.log("Prioritas harus 1, 2, atau 3! Perubahan dibatalkan.");
        return false;
      }
      tugasTarget.prioritas = prioritasBaru;
      console.log("Prioritas berhasil diperbarui!");
      return true;
    }

    case 6: {
      const estimasiBaru: number = Number(readlineSync.question("Masukkan estimasi jam baru: "));
      if (isNaN(estimasiBaru) || estimasiBaru <= 0) {
        console.log("Estimasi jam harus lebih dari 0! Perubahan dibatalkan.");
        return false;
      }
      tugasTarget.estimasiJam = estimasiBaru;
      console.log("Estimasi jam berhasil diperbarui!");
      return true;
    }

    default:
      console.log("Pilihan ubah tidak valid!");
      return false;
  }
}

function menuUbahTugas(): void {
  console.log("\n=== UBAH / SELESAIKAN TUGAS ===");

  if (daftarTugas.length === 0) {
    console.log("Belum ada tugas yang bisa diubah.");
    return;
  }

  const idInput: string = readlineSync.question("Masukkan ID tugas (contoh: TGS-001): ").trim().toUpperCase();
  ubahTugasById(idInput);
}

// FITUR DELETE: HAPUS TUGAS
function hapusTugas(): void {
  console.log("\n=== HAPUS TUGAS ===");

  if (daftarTugas.length === 0) {
    console.log("Belum ada tugas.");
    return;
  }

  const id: string = readlineSync.question("Masukkan ID tugas: ").trim().toUpperCase();
  const index: number = daftarTugas.findIndex((tugas) => tugas.id === id);

  if (index === -1) {
    console.log("Tugas dengan ID " + id + " tidak ditemukan!");
    return;
  }

  cetakDetailTugas(daftarTugas[index]);
  const konfirmasi: string = readlineSync.question("Yakin mau hapus? (Y/N): ").trim().toUpperCase();

  if (konfirmasi === "Y") {
    daftarTugas.splice(index, 1);
    console.log("Tugas " + id + " berhasil dihapus!");
  } else if (konfirmasi === "N") {
    console.log("Penghapusan dibatalkan.");
  } else {
    console.log("Input harus Y atau N, penghapusan dibatalkan.");
  }
}

// FITUR SEARCH: CARI TUGAS
function cariTugas(): void {
  console.log("\n=== CARI TUGAS ===");

  if (daftarTugas.length === 0) {
    console.log("Belum ada tugas.");
    return;
  }

  const keyword: string = readlineSync.question("Kata kunci (judul / mata kuliah): ").trim().toLowerCase();
  if (keyword === "") {
    console.log("Kata kunci tidak boleh kosong!");
    return;
  }

  console.log("Filter status: 1. Semua  2. Belum Selesai  3. Selesai");
  const filter: number = Number(readlineSync.question("Pilih filter (1-3): "));
  if (!Number.isInteger(filter) || filter < 1 || filter > 3) {
    console.log("Filter harus 1, 2, atau 3!");
    return;
  }

  let jumlahCocok: number = 0;
  let totalJam: number = 0;

  console.log("\nHasil pencarian:");
  for (const tugas of daftarTugas) {
    const cocokKeyword: boolean =
      tugas.judul.toLowerCase().includes(keyword) ||
      tugas.mataKuliah.toLowerCase().includes(keyword);

    const cocokStatus: boolean =
      filter === 1 || (filter === 2 && !tugas.selesai) || (filter === 3 && tugas.selesai);

    if (cocokKeyword && cocokStatus) {
      cetakDetailTugas(tugas);
      jumlahCocok += 1;
      totalJam += tugas.estimasiJam;
    }
  }

  if (jumlahCocok === 0) {
    console.log("Tidak ada tugas yang cocok.");
    return;
  }

  const hariKerja: number = Math.floor(totalJam / 8);
  const sisaJam: number = totalJam % 8;

  console.log("----------------------------------------------");
  console.log("Ditemukan " + jumlahCocok + " tugas.");
  console.log("Total estimasi: " + totalJam + " jam (" + hariKerja + " hari kerja " + sisaJam + " jam)");
}

// MENU UTAMA
console.log(`Selamat datang di ${NAMA_APLIKASI}!`);

let pilihanInput: string = "";

do {
  tampilkanMenuUtama();
  pilihanInput = readlineSync.question(`Masukkan pilihan menu (0-${JUMLAH_MENU}): `);

  if (pilihanInput.trim() === "") {
    console.log("Input tidak boleh kosong.");
  } else if (isNaN(Number(pilihanInput))) {
    console.log("Input harus berupa angka.");
  } else {
    const pilihan: number = Number(pilihanInput);

    if (pilihan < 0 || pilihan > JUMLAH_MENU) {
      console.log(`Menu tidak tersedia. Masukkan angka 0 sampai ${JUMLAH_MENU}.`);
    } else {
      switch (pilihan) {
        case 1:
          tambahTugas();
          break;
        case 2:
          tampilkanSemuaTugas();
          break;
        case 3:
          menuUbahTugas();
          break;
        case 4:
          hapusTugas();
          break;
        case 5:
          cariTugas();
          break;
        case 6:
          console.log("\n[Fitur Rekap Tugas - Progress 6]");
          break;
        case 0:
          console.log("\nTerima kasih! Sampai jumpa!");
          break;
        default:
          console.log("Menu tidak dikenali.");
      }
    }
  }
} while (pilihanInput !== "0");