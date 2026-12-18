import { StarPattern } from "@/components/brand/Ornament";

const BENEFITS = [
  {
    title: "Administrasi lebih ringan",
    text: "Tidak perlu lagi menyalin buku absen ke lembar rekap secara manual.",
  },
  {
    title: "Catatan tertib dan mudah ditelusuri",
    text: "Setiap keterangan kehadiran tersimpan per tanggal, kelas, dan jam pelajaran.",
  },
  {
    title: "Keterbukaan bagi siswa",
    text: "Siswa dapat melihat riwayat kehadirannya sendiri kapan saja.",
  },
  {
    title: "Pemantauan untuk pimpinan",
    text: "Admin sekolah melihat gambaran kehadiran harian tanpa menunggu laporan.",
  },
];

export function Benefits() {
  return (
    <section id="manfaat" className="scroll-mt-20 px-4 sm:px-6">
      <div className="bg-emerald-gradient relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-16 sm:px-12 sm:py-20">
        <StarPattern className="text-gold/15" />
        <div className="relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Manfaat Aplikasi
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-primary-foreground sm:text-4xl">
              Disiplin hadir, tertib mencatat
            </h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-primary-foreground/80">
              SIHADIR membantu sekolah dan madrasah menjaga amanah pencatatan kehadiran dengan
              cara yang sederhana.
            </p>
          </div>
          <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {BENEFITS.map(({ title, text }, i) => (
              <li key={title} className="border-t border-gold/40 pt-5">
                <span className="font-display text-2xl text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-primary-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
