# Aplikasi To-Do List Mahasiswa

## Deskripsi Aplikasi
Aplikasi To-Do List Mahasiswa merupakan aplikasi sederhana berbasis TypeScript yang dibuat untuk membantu mahasiswa mencatat dan mengelola tugas kuliah. Melalui aplikasi ini, mahasiswa dapat menambahkan tugas, melihat daftar tugas, mengubah tugas, menghapus tugas, dan mencari tugas dengan lebih mudah.

## Anggota Kelompok
| No | Nama | NIM | GitHub |
|---|---|---|---|
| 1 | Verdina Ananda Putri | 263140701111060 | @verdinaananda |
| 2 | Myisha Zayan Aqila | 263140701111065  | @Myisha-07  |
| 3 | Difenza Rayhan Ahmad Farrosy| 263140701111038  | @Farrosy29 |

## Tabel Kontribusi Anggota

| Nama | NIM | GitHub | Fitur / Bagian | Pull Request Utama |
|---|---|---|---|---|
| Verdina Ananda Putri | 263140701111060 | @verdinaananda | Delete, Search, integrasi program, operator, penyusunan README | https://github.com/verdinaananda/uas-todolist-mahasiswa/pull/17 |
| Difenza Rayhan Ahmad Farrosy | 263140701111038 | @Farrosy29 | Setup repository, struktur data, Create, validasi input, operator | https://github.com/verdinaananda/uas-todolist-mahasiswa/pull/16 |
| Myisha Zayan Aqila | 263140701111065 | @Myisha-07 | Read, Update, Rekap Tugas, flowchart, laporan Problem Solving dan CT | https://github.com/verdinaananda/uas-todolist-mahasiswa/pull/14 |

## Fitur
- [x] Tambah tugas (validasi input & ID unik) — Progress 3
- [x] Lihat semua tugas — Progress 4
- [x] Ubah tugas — Progress 5
- [x] Hapus tugas — Progress 5
- [x] Cari tugas — Progress 6
- [x] Rekap tugas — Progress 6

## Cara Menjalankan

1. `git clone https://github.com/verdinaananda/uas-todolist-mahasiswa.git`
2. `cd uas-todolist-mahasiswa`
3. `npm install`
4. `npx ts-node src/index.ts`

## Screenshot

<img width="925" height="506" alt="image" src="https://github.com/user-attachments/assets/88376fdf-c49d-4575-95bf-f5625275cd93" />


## Dokumen Proposal Singkat

1. Deskripsi Masalah
   
Aplikasi Manajemen Tugas Mahasiswa merupakan program berbasis terminal yang dikembangkan menggunakan TypeScript. Aplikasi ini dibuat untuk membantu mahasiswa mengelola berbagai tugas kuliah agar lebih terorganisir dan mudah dipantau. Aplikasi ini dilatarbelakangi oleh permasalahan pencatatan tugas yang masih tersebar di berbagai tempat, seperti chat grup, catatan ponsel, maupun kertas. Hal tersebut dapat menyebabkan mahasiswa lupa terhadap tugas yang harus dikerjakan atau melewatkan batas waktu pengumpulan. Melalui aplikasi ini, mahasiswa dapat menyimpan dan mengelola data tugas secara terstruktur, mulai dari menambahkan, melihat, mengubah, menghapus, hingga mencari tugas. Aplikasi juga menyediakan fitur rekap untuk mengetahui perkembangan penyelesaian tugas.

2. Tujuan
   
Aplikasi ini dibuat untuk mempermudah mahasiswa dalam mengatur tugas kuliah agar tugas yang harus dikerjakan dapat tercatat dan tidak mudah terlupakan.

3. Fitur Aplikasi

- Menambahkan tugas kuliah
- Melihat daftar tugas
- Mengubah tugas
- Menghapus tugas
- Mencari tugas
- Melihat rekap tugas

4. Entitas Data & Properti (`Tugas`)
Data disimpan di dalam memori menggunakan struktur *array of object* (`Tugas[]`) dengan properti sebagai berikut:
- `id` (`string`): Kode unik tugas (contoh: `"TGS-001"`).
- `judul` (`string`): Nama atau judul tugas kuliah.
- `mataKuliah` (`string`): Nama mata kuliah terkait.
- `deadline` (`string`): Tanggal batas waktu pengumpulan tugas (contoh: `"2026-11-30"`).
- `prioritas` (`number`): Tingkat prioritas tugas (`1` = Tinggi, `2` = Sedang, `3` = Rendah).
- `estimasiJam` (`number`): Perkiraan waktu pengerjaan tugas dalam satuan jam.
- `selesai` (`boolean`): Status penyelesaian tugas (`true` = Selesai, `false` = Belum Selesai).

5. Teknologi yang Digunakan
- TypeScript
- Node.js
- Git
- GitHub

6. Progress Pengerjaan
- [x] Pembuatan repository GitHub & penyusunan README
- [x] Perencanaan fitur aplikasi & struktur data (`Tugas`)
- [x] Kerangka menu utama & struktur data - Progress 2
- [x] Fitur Tambah Tugas (Create) dengan validasi input & ID unik — Progress 3
- [x] Fitur Lihat Semua Tugas & Detail berdasarkan ID (Read) - Progress 4
- [x] Fitur Ubah Tugas (Update) dan Hapus Tugas (Delete) - Progress 5
- [x] Fitur Cari Tugas (Search) dan Rekap Tugas - Progress 6
- [x] Finalisasi program, laporan, dan README - Progress 7
