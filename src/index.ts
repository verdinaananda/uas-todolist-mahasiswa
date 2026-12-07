// Mengimpor library readline-sync untuk membaca input dari terminal
import * as readlineSync from "readline-sync";

// Tipe data (struktur) untuk satu tugas kuliah
interface Tugas {
  id: string; // Kode unik tugas, contoh: "TGS-001"
  judul: string; // Nama/judul tugas kuliah
  mataKuliah: string; // Nama mata kuliah terkait
  deadline: string; // Tanggal batas waktu, format "YYYY-MM-DD"
  prioritas: number; // Tingkat prioritas: 1 = Tinggi, 2 = Sedang, 3 = Rendah
  estimasiJam: number; // Perkiraan waktu pengerjaan (dalam jam)
  selesai: boolean; // Status: true = selesai, false = belum selesai
}

// Array penyimpan seluruh tugas di memori, berisi 5 data awal (seed)
let daftarTugas: Tugas[] = [
  { id: "TGS-001", judul: "Laporan Praktikum Basis Data", mataKuliah: "Basis Data", deadline: "2026-11-29", prioritas: 1, estimasiJam: 4, selesai: false },
  { id: "TGS-002", judul: "Tugas Kalkulus Integral", mataKuliah: "Kalkulus II", deadline: "2026-12-02", prioritas: 2, estimasiJam: 3, selesai: false },
  { id: "TGS-003", judul: "Review Jurnal Algoritma", mataKuliah: "Struktur Data", deadline: "2026-11-27", prioritas: 1, estimasiJam: 2, selesai: true },
  { id: "TGS-004", judul: "Makalah Etika Profesi", mataKuliah: "Etika Profesi TI", deadline: "2026-12-10", prioritas: 3, estimasiJam: 5, selesai: false },
  { id: "TGS-005", judul: "Latihan Soal Jaringan Komputer", mataKuliah: "Jaringan Komputer", deadline: "2026-11-30", prioritas: 2, estimasiJam: 2, selesai: false },
];

// Nomor urut ID terakhir yang dipakai (berubah saat tugas ditambah)
let nomorTerakhir: number = 5;
// Nilai tetap: jumlah pilihan menu
const JUMLAH_MENU: number = 6; // banyaknya pilihan fitur (tidak termasuk keluar)
// Nilai tetap: nama aplikasi untuk judul menu
const NAMA_APLIKASI: string = "To-Do List Mahasiswa";

// Fungsi tanpa parameter dan tanpa return: menampilkan daftar menu utama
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

// Menghitung sisa hari menuju deadline.
// Pembandingan dilakukan pada tanggal saja (tanpa jam), sehingga tugas
// yang deadline-nya hari ini bernilai 0 dan tidak dianggap terlambat.
function hitungSisaHari(deadline: string): number {
  // Satuan 1 hari dalam milidetik: 1000 ms dikali 60 detik, 60 menit, dan 24 jam
  let satuHariMs: number = 1000;
  satuHariMs *= 60 * 60 * 24;

  // Tanggal hari ini pada pukul 00.00 (jam diabaikan)
  const sekarang: Date = new Date();
  const hariIni: Date = new Date(sekarang.getFullYear(), sekarang.getMonth(), sekarang.getDate());

  const [tahun, bulan, hari] = deadline.split("-").map(Number);
  const batasWaktu: Date = new Date(tahun, bulan - 1, hari);

  const selisihMs: number = batasWaktu.getTime() - hariIni.getTime();
  // Mengubah selisih milidetik menjadi satuan hari
  let sisaHari: number = selisihMs;
  sisaHari /= satuHariMs;

  return Math.round(sisaHari);
}

// Fungsi mengubah angka prioritas menjadi teks label
function getLabelPrioritas(prioritas: number): string {
  // Variabel let karena nilainya ditentukan di dalam switch
  let label: string;

  // Memilih label berdasarkan angka prioritas (3 case + default)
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
      break; // break di default juga, biar rapi dan sesuai ketentuan
  }

  return label;
}

// Fungsi menentukan status urgensi tugas dari deadline dan status selesai
function getStatusUrgensi(deadline: string, selesai: boolean): string {
  // Ambil sisa hari menuju deadline
  const sisa: number = hitungSisaHari(deadline);

  // Rantai if: tugas selesai, terlambat, mendesak, atau aman
  if (selesai === true) {
    return "Selesai";
  // Deadline sudah lewat
  } else if (sisa < 0) {
    return "Terlambat";
  } else if (sisa >= 0 && sisa <= 2) {
    // Belum lewat deadline, tetapi tersisa 2 hari atau kurang
    return "Mendesak";
  } else {
    return "Aman";
  }
}

// Mencetak detail satu tugas (dipakai oleh Read, Update, Delete, dan Search)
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
  // Pola format tanggal: 4 digit tahun, 2 digit bulan, 2 digit hari
  const pola: RegExp = /^\d{4}-\d{2}-\d{2}$/;

  // Tolak jika format tidak sesuai pola
  if (!pola.test(tanggal)) {
    return false;
  }

  // Pecah tanggal menjadi tahun, bulan, dan hari (angka)
  const [tahun, bulan, hari] = tanggal.split("-").map(Number);
  // Bentuk objek Date lalu cocokkan kembali (menolak tanggal seperti 2026-02-31)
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

  // Membaca seluruh input tugas baru dari pengguna
  const judul: string = readlineSync.question("Judul tugas: ").trim();
  const mataKuliah: string = readlineSync.question("Mata kuliah: ").trim();
  const deadline: string = readlineSync.question("Deadline (YYYY-MM-DD): ").trim();
  const prioritasInput: string = readlineSync.question("Prioritas (1 Tinggi, 2 Sedang, 3 Rendah): ").trim();
  const estimasiInput: string = readlineSync.question("Estimasi jam pengerjaan: ").trim();

  // Validasi: judul, mata kuliah, dan deadline tidak boleh kosong
  if (judul === "" || mataKuliah === "" || deadline === "") {
    console.log("Judul, mata kuliah, dan deadline tidak boleh kosong!");
    return;
  }

  // Validasi: format dan keberadaan tanggal deadline
  if (!isFormatTanggalValid(deadline)) {
    console.log("Format deadline salah atau tanggal tidak ada. Gunakan YYYY-MM-DD.");
    return;
  }

  // Validasi: prioritas harus bilangan bulat 1 sampai 3
  const prioritas: number = Number(prioritasInput);
  if (prioritasInput === "" || isNaN(prioritas) || !Number.isInteger(prioritas) || prioritas < 1 || prioritas > 3) {
    console.log("Prioritas harus berupa angka 1, 2, atau 3!");
    return;
  }

  // Validasi: estimasi jam harus angka dan lebih dari 0
  const estimasiJam: number = Number(estimasiInput);
  if (estimasiInput === "" || isNaN(estimasiJam) || estimasiJam <= 0) {
    console.log("Estimasi jam harus berupa angka dan lebih dari 0!");
    return;
  }

  // Nomor urut berikutnya = nomor terakhir + 1, lalu dibentuk menjadi ID unik
  const nomorBaru: number = nomorTerakhir + 1;
  const idBaru: string = "TGS-" + String(nomorBaru).padStart(3, "0");

  // Susun objek tugas baru; status awal belum selesai
  const tugasBaru: Tugas = {
    id: idBaru,
    judul: judul,
    mataKuliah: mataKuliah,
    deadline: deadline,
    prioritas: prioritas,
    estimasiJam: estimasiJam,
    selesai: false,
  };

  // Simpan tugas baru ke array, lalu perbarui nomor terakhir
  daftarTugas.push(tugasBaru);
  nomorTerakhir = nomorBaru;
  console.log(`Tugas berhasil ditambahkan dengan ID ${idBaru}!`);
}

// FITUR READ: LIHAT SEMUA TUGAS
function tampilkanSemuaTugas(): void {
  // Judul daftar beserta jumlah data
  console.log(`\n=== DAFTAR SEMUA TUGAS (${daftarTugas.length} data) ===`);

  // Kasus tepi: data kosong, tampilkan pesan lalu hentikan fungsi
  if (daftarTugas.length === 0) {
    console.log("Belum ada data tugas yang tersimpan.");
    return;
  }

  // Penghitung jumlah tugas selesai dan total jam tugas yang belum selesai
  let jumlahSelesai: number = 0;
  let totalJamBelumSelesai: number = 0;

  // Perulangan for: menelusuri tugas dari indeks pertama sampai terakhir
  for (let i: number = 0; i < daftarTugas.length; i++) {
    const tugasSaatIni: Tugas = daftarTugas[i];
    // Cetak satu tugas dengan format yang sama
    cetakDetailTugas(tugasSaatIni);

    // Hitung ringkasan: jumlah selesai atau akumulasi jam yang belum selesai
    if (tugasSaatIni.selesai === true) {
      jumlahSelesai += 1;
    } else {
      totalJamBelumSelesai += tugasSaatIni.estimasiJam;
    }
  }

  // Jumlah belum selesai = total tugas dikurangi tugas yang selesai
  let jumlahBelumSelesai: number = daftarTugas.length;
  jumlahBelumSelesai -= jumlahSelesai;
  console.log("==============================================");
  // Tampilkan ringkasan seluruh tugas
  console.log("Total Tugas   :", daftarTugas.length);
  console.log("Selesai       :", jumlahSelesai, "| Belum Selesai:", jumlahBelumSelesai);
  console.log("Sisa Beban    :", totalJamBelumSelesai, "jam pengerjaan");
}

// FITUR READ: DETAIL TUGAS BERDASARKAN ID
// Mencari posisi tugas pada array berdasarkan ID (-1 jika tidak ditemukan).
// toUpperCase() dipakai agar "tgs-001" dan "TGS-001" dianggap sama.
function cariIndexTugas(daftar: Tugas[], id: string): number {
  return daftar.findIndex((tugas) => tugas.id.toUpperCase() === id.toUpperCase());
}

// Menampilkan detail lengkap satu tugas berdasarkan ID.
function tampilkanDetailTugas(daftar: Tugas[], id: string): void {
  const index: number = cariIndexTugas(daftar, id);

  if (index === -1) {
    console.log(`\nTugas dengan ID "${id}" tidak ditemukan.`);
    return;
  }

  console.log("\n=== DETAIL TUGAS ===");
  cetakDetailTugas(daftar[index]);
}

// FITUR UPDATE: UBAH TUGAS
function ubahTugasById(id: string): boolean {
  // Cari posisi tugas dengan for; -1 berarti belum ditemukan
  let indexDitemukan: number = -1;

  for (let i: number = 0; i < daftarTugas.length; i++) {
    if (daftarTugas[i].id === id) {
      indexDitemukan = i;
      break;
    }
  }

  // Pesan jika ID tidak ditemukan
  if (indexDitemukan === -1) {
    console.log("Tugas dengan ID " + id + " tidak ditemukan!");
    return false;
  }

  // Tampilkan data lama terlebih dahulu sebelum diubah
  const tugasTarget: Tugas = daftarTugas[indexDitemukan];
  console.log("\nData tugas saat ini:");
  cetakDetailTugas(tugasTarget);

  // Menu bagian data yang dapat diubah
  console.log("\nPilih bagian yang ingin diubah:");
  console.log("1. Tandai Selesai / Belum Selesai");
  console.log("2. Ubah Judul Tugas");
  console.log("3. Ubah Mata Kuliah");
  console.log("4. Ubah Deadline");
  console.log("5. Ubah Prioritas");
  console.log("6. Ubah Estimasi Jam");

  // Membaca pilihan bagian yang akan diubah
  const pilihanUbah: number = Number(readlineSync.question("Pilih opsi (1-6): "));

  // Setiap case mengubah satu properti setelah divalidasi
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

// Fungsi tanpa parameter: meminta ID lalu memanggil proses ubah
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
// Fungsi tanpa parameter dan tanpa return (void)
function hapusTugas(): void {
  console.log("\n=== HAPUS TUGAS ===");

  // kalau datanya kosong, nggak ada yang bisa dihapus
  if (daftarTugas.length === 0) {
    console.log("Belum ada data tugas yang bisa dihapus.");
    return;
  }

  // baca ID, terus cari posisinya pakai cariIndexTugas yang udah ada
  const id: string = readlineSync.question("Masukkan ID tugas: ").trim().toUpperCase();
  const index: number = cariIndexTugas(daftarTugas, id);

  // ID nggak ketemu, langsung berhenti
  if (index === -1) {
    console.log(`Tugas dengan ID "${id}" tidak ditemukan.`);
    return;
  }

  // tampilin dulu tugas yang mau dihapus biar nggak salah hapus
  const tugas: Tugas = daftarTugas[index];
  cetakDetailTugas(tugas);

  // kasih peringatan kalau tugasnya belum selesai
  if (!tugas.selesai) {
    console.log("Peringatan: tugas ini belum selesai!");
  }

  // konfirmasi Y/N sebelum beneran dihapus
  const konfirmasi: string = readlineSync.question("Yakin mau hapus? (Y/N): ").trim().toUpperCase();

  if (konfirmasi === "Y") {
    // splice(index, 1): buang 1 elemen di posisi index, array otomatis menyusut
    daftarTugas.splice(index, 1);
    console.log(`Tugas ${id} berhasil dihapus! Sisa ${daftarTugas.length} tugas.`);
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

  // Baca kata kunci (diubah ke huruf kecil agar tidak sensitif huruf besar/kecil)
  const keyword: string = readlineSync.question("Kata kunci (judul / mata kuliah): ").trim().toLowerCase();
  if (keyword === "") {
    console.log("Kata kunci tidak boleh kosong!");
    return;
  }

  // Filter tambahan berdasarkan status tugas
  console.log("Filter status: 1. Semua  2. Belum Selesai  3. Selesai");
  const filter: number = Number(readlineSync.question("Pilih filter (1-3): "));
  if (!Number.isInteger(filter) || filter < 1 || filter > 3) {
    console.log("Filter harus 1, 2, atau 3!");
    return;
  }

  // Penghitung hasil pencarian dan total jam tugas yang cocok
  let jumlahCocok: number = 0;
  let totalJam: number = 0;

  console.log("\nHasil pencarian:");
  // Perulangan for...of: memeriksa setiap tugas satu per satu
  for (const tugas of daftarTugas) {
    // Cocok jika kata kunci ada di judul ATAU mata kuliah
    const cocokKeyword: boolean =
      tugas.judul.toLowerCase().includes(keyword) ||
      tugas.mataKuliah.toLowerCase().includes(keyword);

    // Cocok jika status sesuai filter yang dipilih
    const cocokStatus: boolean =
      filter === 1 || (filter === 2 && !tugas.selesai) || (filter === 3 && tugas.selesai);

    // Tampilkan tugas yang memenuhi kata kunci DAN filter
    if (cocokKeyword && cocokStatus) {
      cetakDetailTugas(tugas);
      jumlahCocok += 1;
      totalJam += tugas.estimasiJam;
    }
  }

  // Pesan jika tidak ada tugas yang cocok
  if (jumlahCocok === 0) {
    console.log("Tidak ada tugas yang cocok.");
    return;
  }

  // Konversi total jam: 1 hari kerja = 8 jam (/ untuk hari, % untuk sisa jam)
  const hariKerja: number = Math.floor(totalJam / 8);
  const sisaJam: number = totalJam % 8;

  console.log("----------------------------------------------");
  console.log("Ditemukan " + jumlahCocok + " tugas.");
  console.log("Total estimasi: " + totalJam + " jam (" + hariKerja + " hari kerja " + sisaJam + " jam)");
}

// FITUR REKAP: REKAPITULASI & STATISTIK TUGAS
function rekapTugas(): void {
  console.log("\n=== REKAP TUGAS ===");

  // Cek jika daftar tugas masih kosong
  if (daftarTugas.length === 0) {
    console.log("Belum ada data tugas untuk direkap.");
    return;
  }

  let totalTugas: number = daftarTugas.length;
  let jumlahSelesai: number = 0;
  let jumlahBelumSelesai: number = 0;
  let jumlahTerlambat: number = 0;
  let jumlahMendesak: number = 0;
  let jumlahAman: number = 0;
  let totalJamBelumSelesai: number = 0;

  // Hitung statistik setiap tugas
  for (const tugas of daftarTugas) {
    if (tugas.selesai) {
      jumlahSelesai += 1;
    } else {
      jumlahBelumSelesai += 1;
      totalJamBelumSelesai += tugas.estimasiJam;

      // Cek urgensi untuk tugas yang belum selesai
      const urgensi: string = getStatusUrgensi(tugas.deadline, tugas.selesai);
      if (urgensi === "Terlambat") {
        jumlahTerlambat += 1;
      } else if (urgensi === "Mendesak") {
        jumlahMendesak += 1;
      } else {
        jumlahAman += 1;
      }
    }
  }

  // Hitung persentase penyelesaian tugas
  const persentaseSelesai: number = Math.round((jumlahSelesai / totalTugas) * 100);

  console.log("----------------------------------------------");
  console.log(`Total Semua Tugas   : ${totalTugas} tugas`);
  console.log(`Sudah Selesai       : ${jumlahSelesai} tugas (${persentaseSelesai}%)`);
  console.log(`Belum Selesai       : ${jumlahBelumSelesai} tugas`);
  console.log("----------------------------------------------");
  console.log("Rincian Tugas Belum Selesai (Berdasarkan Urgensi):");
  console.log(`- Terlambat         : ${jumlahTerlambat} tugas`);
  console.log(`- Mendesak (<=2 hr) : ${jumlahMendesak} tugas`);
  console.log(`- Aman              : ${jumlahAman} tugas`);
  console.log("----------------------------------------------");
  console.log(`Sisa Beban Kerja    : ${totalJamBelumSelesai} jam pengerjaan`);
  console.log("==============================================");
}

// MENU UTAMA
console.log(`Selamat datang di ${NAMA_APLIKASI}!`);

// Menyimpan pilihan menu dari pengguna
let pilihanInput: string = "";

// Perulangan do...while: menu tampil berulang sampai pengguna memilih 0
do {
  tampilkanMenuUtama();
  // Baca pilihan menu
  pilihanInput = readlineSync.question(`Masukkan pilihan menu (0-${JUMLAH_MENU}): `);

  // Validasi input menu: kosong, bukan angka, atau di luar rentang
  if (pilihanInput.trim() === "") {
    console.log("Input tidak boleh kosong.");
  } else if (isNaN(Number(pilihanInput))) {
    console.log("Input harus berupa angka.");
  } else {
    // Pilihan valid berupa angka
    const pilihan: number = Number(pilihanInput);

    if (pilihan < 0 || pilihan > JUMLAH_MENU) {
      console.log(`Menu tidak tersedia. Masukkan angka 0 sampai ${JUMLAH_MENU}.`);
    } else {
      // Jalankan fitur sesuai pilihan menu (case 1-5 dan 0 untuk keluar)
      switch (pilihan) {
        case 1:
          tambahTugas();
          break;
        case 2: {
          tampilkanSemuaTugas();
          // Detail hanya ditawarkan jika ada data
          if (daftarTugas.length > 0) {
            // Tawarkan detail tugas berdasarkan ID; dikosongkan berarti kembali
            const idDetail: string = readlineSync
              .question("\nMasukkan ID untuk melihat detail (kosongkan untuk kembali): ")
              .trim();
            if (idDetail !== "") {
              tampilkanDetailTugas(daftarTugas, idDetail);
            }
          }
          break;
        }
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
          rekapTugas();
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