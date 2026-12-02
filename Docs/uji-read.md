\# Pengujian Fitur Read (Progress 4)



| No | Skenario | Langkah | Hasil yang diharapkan | Hasil | Status |

|---|---|---|---|---|---|

| 1 | Lihat semua data | Menu 2 | Daftar bernomor, status, dan ringkasan tampil | | |

| 2 | Detail dengan ID valid | Menu 2, ID `TGS-001` | Detail lengkap tampil | | |

| 3 | ID huruf kecil | Menu 2, ID `tgs-002` | Detail tampil (tidak peka huruf besar/kecil) | | |

| 4 | ID tidak ada | Menu 2, ID `TGS-999` | "Tugas dengan ID ... tidak ditemukan." | | |

| 5 | Lewati detail | Menu 2, kosongkan ID | Kembali ke menu utama | | |

| 6 | Data kosong | Kosongkan array sementara, Menu 2 | "Belum ada data tugas yang tersimpan." | | |

