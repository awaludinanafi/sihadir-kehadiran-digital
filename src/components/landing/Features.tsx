import {
  Building2,
  CalendarClock,
  ClipboardCheck,
  FileBarChart,
  MonitorSmartphone,
  UsersRound,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const FEATURES = [
  {
    icon: Building2,
    title: "Multi-sekolah dalam satu platform",
    text: "Setiap sekolah dan madrasah memiliki ruang kelola sendiri dengan data yang terpisah.",
  },
  {
    icon: ClipboardCheck,
    title: "Absensi per jam pelajaran",
    text: "Guru mencatat Hadir, Izin, Sakit, atau Alpa langsung dari kelas yang diajarnya.",
  },
  {
    icon: CalendarClock,
    title: "Terhubung dengan jadwal",
    text: "Absensi mengikuti jadwal pelajaran dan data kelas yang diatur oleh admin sekolah.",
  },
  {
    icon: FileBarChart,
    title: "Rekap kehadiran",
    text: "Rekapitulasi per siswa, per kelas, dan per periode tersusun rapi di satu halaman.",
  },
  {
    icon: UsersRound,
    title: "Empat peran pengguna",
    text: "Super Admin, Admin Sekolah, Guru, dan Siswa mendapat tampilan sesuai tugasnya.",
  },
  {
    icon: MonitorSmartphone,
    title: "Nyaman di semua perangkat",
    text: "Tampilan menyesuaikan layar komputer, tablet, maupun ponsel.",
  },
];

export function Features() {
  return (
    <section id="fitur" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Fitur Unggulan"
          title="Dirancang untuk keseharian sekolah"
          description="Semua yang dibutuhkan untuk mengelola kehadiran, dari data siswa hingga rekap akhir periode."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="group rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-soft"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-5.5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
