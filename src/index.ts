import * as readlineSync from "readline-sync";

// bentuk data satu tugas
interface Tugas {
  id: string;
  judul: string;
  mataKuliah: string;
  deadline: string;
  prioritas: number;
  estimasiJam: number;
  selesai: boolean;
}

const NAMA_APLIKASI = "TO-DO LIST MAHASISWA";
const JUMLAH_MENU = 6; // menu ke-6 = keluar

// tempat nyimpen semua tugas
const daftarTugas: Tugas[] = [];

// ubah angka prioritas jadi teks
function getLabelPrioritas(prioritas: number): string {
  if (prioritas === 1) return "Tinggi";
  if (prioritas === 2) return "Sedang";
  return "Rendah";
}

// hitung sisa hari dari hari ini sampai deadline
function hitungSisaHari(deadline: string): number {
  const hariIni = new Date();
  const tglDeadline = new Date(deadline);
  const selisih = tglDeadline.getTime() - hariIni.getTime();
  return Math.ceil(selisih / (1000 * 60 * 60 * 24));
}

// nampilin semua tugas yang ada
function tampilkanTugas(): void {
  console.log("\n=== DAFTAR TUGAS ===");

  if (daftarTugas.length === 0) {
    console.log("Belum ada tugas.");
    return;
  }

  for (const tugas of daftarTugas) {
    console.log("-------------------------");
    console.log("ID          :", tugas.id);
    console.log("Judul       :", tugas.judul);
    console.log("Mata Kuliah :", tugas.mataKuliah);
    console.log("Deadline    :", tugas.deadline);
    console.log("Prioritas   :", getLabelPrioritas(tugas.prioritas));
    console.log("Estimasi    :", tugas.estimasiJam, "jam");
    console.log("Status      :", tugas.selesai ? "Selesai" : "Belum selesai");
    console.log("Sisa Hari   :", hitungSisaHari(tugas.deadline));
  }
}

// nambah tugas baru, sekalian validasi input
function tambahTugas(): void {
  console.log("\n=== TAMBAH TUGAS ===");

  const judul = readlineSync.question("Judul tugas: ");
  const mataKuliah = readlineSync.question("Mata kuliah: ");
  const deadline = readlineSync.question("Deadline (YYYY-MM-DD): ");
  const prioritas = Number(readlineSync.question("Prioritas (1 Tinggi, 2 Sedang, 3 Rendah): "));
  const estimasiJam = Number(readlineSync.question("Estimasi jam pengerjaan: "));

  // cek ada yang kosong atau nggak
  if (judul === "" || mataKuliah === "" || deadline === "") {
    console.log("Data tidak boleh kosong!");
    return;
  }

  // prioritas cuma boleh 1, 2, atau 3
  if (prioritas < 1 || prioritas > 3 || !Number.isInteger(prioritas)) {
    console.log("Prioritas harus 1, 2, atau 3!");
    return;
  }

  // estimasi harus angka dan lebih dari 0
  if (estimasiJam <= 0 || isNaN(estimasiJam)) {
    console.log("Estimasi jam harus lebih dari 0!");
    return;
  }

  // bikin ID otomatis, contoh: TGS-001
  const nomorTugas = daftarTugas.length + 1;
  const idBaru = "TGS-" + String(nomorTugas).padStart(3, "0");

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
  console.log("Tugas berhasil ditambahkan!");
}

// tandain tugas jadi selesai berdasarkan ID
function tandaiSelesai(): void {
  console.log("\n=== SELESAIKAN TUGAS ===");

  const id = readlineSync.question("Masukkan ID tugas: ");
  const index = daftarTugas.findIndex((tugas) => tugas.id === id);

  if (index === -1) {
    console.log("Tugas tidak ditemukan!");
    return;
  }

  daftarTugas[index].selesai = true;
  console.log("Tugas berhasil ditandai selesai!");
}

// hapus tugas berdasarkan ID
function hapusTugas(): void {
  console.log("\n=== HAPUS TUGAS ===");

  const id = readlineSync.question("Masukkan ID tugas: ");
  const index = daftarTugas.findIndex((tugas) => tugas.id === id);

  if (index === -1) {
    console.log("Tugas tidak ditemukan!");
    return;
  }

  daftarTugas.splice(index, 1);
  console.log("Tugas berhasil dihapus!");
}

// cari tugas lewat judul atau mata kuliah
function cariTugas(): void {
  console.log("\n=== CARI TUGAS ===");

  const keyword = readlineSync.question("Masukkan judul atau mata kuliah: ").toLowerCase();

  const hasil = daftarTugas.filter(
    (tugas) =>
      tugas.judul.toLowerCase().includes(keyword) ||
      tugas.mataKuliah.toLowerCase().includes(keyword)
  );

  if (hasil.length === 0) {
    console.log("Tugas tidak ditemukan!");
    return;
  }

  for (const tugas of hasil) {
    console.log("-------------------------");
    console.log("ID          :", tugas.id);
    console.log("Judul       :", tugas.judul);
    console.log("Mata Kuliah :", tugas.mataKuliah);
    console.log("Deadline    :", tugas.deadline);
    console.log("Status      :", tugas.selesai ? "Selesai" : "Belum selesai");
  }
}

// menu utama, ngulang terus sampe pilih keluar
function main(): void {
  let pilihan: number;

  do {
    console.log("\n================================");
    console.log("   " + NAMA_APLIKASI);
    console.log("================================");
    console.log("1. Lihat daftar tugas");
    console.log("2. Tambah tugas");
    console.log("3. Tandai tugas selesai");
    console.log("4. Hapus tugas");
    console.log("5. Cari tugas");
    console.log("6. Keluar");

    pilihan = Number(readlineSync.question("Pilih menu: "));

    switch (pilihan) {
      case 1:
        tampilkanSemuaTugas();
        break;
      case 2:
        tambahTugas();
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
        console.log("Terima kasih telah menggunakan To-Do List Mahasiswa!");
        break;
      default:
        console.log("Pilihan tidak valid!");
    }
  } while (pilihan !== JUMLAH_MENU);
}



// Fungsi untuk menentukan status urgensi tugas berdasarkan sisa hari dan status selesai
function getStatusUrgensi(deadline: string, selesai: boolean): string {
  const sisa: number = hitungSisaHari(deadline);

  // Mengecek status selesai dan sisa hari menggunakan operator perbandingan (===, <, <=)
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

// Menampilkan detail satu tugas agar dapat dipakai ulang oleh Read
function cetakDetailTugasRead(tugas: Tugas): void {
  console.log("-------------------------");
  console.log("ID          :", tugas.id);
  console.log("Judul       :", tugas.judul);
  console.log("Mata Kuliah :", tugas.mataKuliah);
  console.log("Deadline    :", tugas.deadline);
  console.log("Prioritas   :", getLabelPrioritas(tugas.prioritas));
  console.log("Estimasi    :", tugas.estimasiJam, "jam");
  console.log("Status      :", tugas.selesai ? "Selesai" : "Belum selesai");
  console.log("Urgensi     :", getStatusUrgensi(tugas.deadline, tugas.selesai));
}

// Fitur Read: menampilkan seluruh daftar tugas dan statistik pengerjaan
function tampilkanSemuaTugas(): void {
  console.log("\n=== DAFTAR SEMUA TUGAS ===");

  if (daftarTugas.length === 0) {
    console.log("Belum ada tugas yang tersimpan.");
    return;
  }

  let jumlahSelesai: number = 0;
  let totalJamBelumSelesai: number = 0;

  // Perulangan for untuk menampilkan semua tugas di dalam array
  for (let i: number = 0; i < daftarTugas.length; i++) {
    const tugasSaatIni: Tugas = daftarTugas[i];
    cetakDetailTugasRead(tugasSaatIni);

    // Operator compound assignment (+=) untuk menghitung statistik
    if (tugasSaatIni.selesai === true) {
      jumlahSelesai += 1;
    } else {
      totalJamBelumSelesai += tugasSaatIni.estimasiJam;
    }
  }

  const jumlahBelumSelesai: number = daftarTugas.length - jumlahSelesai;

  console.log("=========================");
  console.log("Total Tugas   :", daftarTugas.length);
  console.log("Selesai       :", jumlahSelesai, "| Belum Selesai:", jumlahBelumSelesai);
  console.log("Sisa Beban    :", totalJamBelumSelesai, "jam pengerjaan");
}

// Fitur Update: mengubah data atau status selesai tugas berdasarkan ID
function ubahTugasById(id: string): boolean {
  let indexDitemukan: number = -1;

  // Perulangan for untuk mencari posisi tugas berdasarkan ID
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
  cetakDetailTugasRead(tugasTarget);

  console.log("\nPilih bagian yang ingin diubah:");
  console.log("1. Tandai Selesai / Belum Selesai");
  console.log("2. Ubah Judul Tugas");
  console.log("3. Ubah Mata Kuliah");
  console.log("4. Ubah Deadline");
  console.log("5. Ubah Prioritas");
  console.log("6. Ubah Estimasi Jam");

  const pilihanUbah: number = Number(readlineSync.question("Pilih opsi (1-6): "));

  // Seleksi kondisi switch untuk memperbarui properti yang dipilih
  switch (pilihanUbah) {
    case 1:
      tugasTarget.selesai = !tugasTarget.selesai;
      console.log("Status tugas diperbarui menjadi:", tugasTarget.selesai ? "Selesai" : "Belum selesai");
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
      if (deadlineBaru === "") {
        console.log("Deadline tidak boleh kosong! Perubahan dibatalkan.");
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

// Fungsi pemanggil menu Update dari menu utama
function menuUbahTugas(): void {
  console.log("\n=== UBAH / SELESAIKAN TUGAS ===");

  if (daftarTugas.length === 0) {
    console.log("Belum ada tugas yang bisa diubah.");
    return;
  }

  const idInput: string = readlineSync.question("Masukkan ID tugas (contoh: TGS-001): ").trim().toUpperCase();
  ubahTugasById(idInput);
}


// nampilin satu tugas, dipake Search sama Delete biar ga nulis ulang
function cetakTugas(tugas: Tugas): void {
  console.log("-------------------------");
  console.log("ID          :", tugas.id);
  console.log("Judul       :", tugas.judul);
  console.log("Mata Kuliah :", tugas.mataKuliah);
  console.log("Deadline    :", tugas.deadline);
  console.log("Prioritas   :", getLabelPrioritas(tugas.prioritas));
  console.log("Estimasi    :", tugas.estimasiJam, "jam");
  console.log("Status      :", tugas.selesai ? "Selesai" : "Belum selesai");
}

main();