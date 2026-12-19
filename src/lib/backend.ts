/**
 * Status data SIHADIR. Lovable Cloud sudah aktif, tetapi tabel dan alur akun
 * belum dipasang, jadi nilainya tetap `false`. Ubah menjadi `true` hanya
 * setelah masuk, pendaftaran, dan pembacaan data benar-benar tersambung.
 * Selama `false`, layar menampilkan "data belum tersedia" dan formulir
 * memberi tahu bahwa fiturnya belum aktif.
 */
export const BACKEND_CONNECTED: boolean = false;

export const BACKEND_PENDING_MESSAGE =
  "Akun dan data sekolah belum disambungkan. Data akan tampil di sini setelah penyimpanan data diaktifkan.";
