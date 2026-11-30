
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
  // Operator aritmatika *: membentuk satuan 1 hari dalam milidetik
  const satuHariMs: number = 1000 * 60 * 60 * 24;
  const sekarang: Date = new Date();
  const batasWaktu: Date = new Date(deadline);

  // Operator aritmatika -: selisih waktu dalam milidetik
  const selisihMs: number = batasWaktu.getTime() - sekarang.getTime();
  // Operator aritmatika /: mengubah milidetik menjadi satuan hari
  const sisaHari: number = selisihMs / satuHariMs;

  return Math.floor(sisaHari);
}

/**
 * Fungsi DENGAN parameter, mengembalikan nilai (string).
 * Memakai switch-case untuk mengubah angka prioritas menjadi label teks.
 */
function getLabelPrioritas(prioritas: number): string {
  let label: string; // "let" karena nilainya ditentukan di dalam switch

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

function tampilkanSemuaTugas(daftar: Tugas[]): void {

  if (daftar.length === 0) {
    console.log("\nBelum ada data tugas yang tersimpan.");
    return;
  }

  //VALIDASI TANGGAL
function isFormatTanggalValid(tanggal: string): boolean {
  const pola: RegExp = /^\d{4}-\d{2}-\d{2}$/;

  // if: format salah langsung ditolak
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


//FUNGSI VALIDASI TANGGAL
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

  // Operator compound +=: ID tidak pernah terpakai ulang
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


  
  console.log(`\nDaftar Tugas (${daftar.length} data):`);
  console.log("----------------------------------------------");

  // Perulangan for...of untuk menelusuri setiap elemen array Tugas[]
  for (const tugas of daftar) {
    const sisaHari: number = hitungSisaHari(tugas.deadline);
    const labelPrioritas: string = getLabelPrioritas(tugas.prioritas);
    const statusTampil: string = tugas.selesai ? "Selesai" : "Belum Selesai";

    console.log(`[${tugas.id}] ${tugas.judul} (${tugas.mataKuliah})`);
    console.log(`   Deadline : ${tugas.deadline} | Prioritas: ${labelPrioritas} | Estimasi: ${tugas.estimasiJam} jam`);

    // if (2), NESTED tingkat 1: lebih dari 1 kondisi, memakai operator logika && dan !
    if (!tugas.selesai && sisaHari <= 2) {
      // if (3), NESTED tingkat 2: bersarang di dalam blok if (2) di atas
      if (sisaHari < 0) {
        console.log("   Status   : Belum Selesai (LEWAT DEADLINE!)");
      } else {
        console.log("   Status   : Belum Selesai (Mendekati deadline!)");
      }
    } else {
      console.log(`   Status   : ${statusTampil}`);
    }

    console.log("----------------------------------------------");
  }


      console.log("----------------------------------------------");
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
          console.log("\n[Fitur Tambah Tugas - Progress 3]");
          break;
        case 2:
          tampilkanSemuaTugas(daftarTugas);
          break;
        case 3:
          console.log("\n[Fitur Ubah Tugas - Progress 5]");
          break;
        case 4:
          console.log("\n[Fitur Hapus Tugas - Progress 5]");
          break;
        case 5:
          console.log("\n[Fitur Cari Tugas - Progress 6]");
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