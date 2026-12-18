import {
  BookOpen,
  Building2,
  CalendarDays,
  ClipboardCheck,
  FileBarChart,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  UserCog,
  UserRound,
  Users,
  UserX,
  School,
  Percent,
  type LucideIcon,
} from "lucide-react";

export type RoleId = "super-admin" | "admin-sekolah" | "guru" | "siswa";

export type StatTone = "primary" | "gold" | "info" | "destructive";

export interface StatDef {
  label: string;
  hint: string;
  icon: LucideIcon;
  tone: StatTone;
}

export interface SectionDef {
  slug: string;
  label: string;
  icon: LucideIcon;
  description: string;
  /** "table" menampilkan daftar; "fields" menampilkan rincian satu data. */
  layout: "table" | "fields";
  columns: string[];
}

export interface RoleDef {
  id: RoleId;
  label: string;
  summary: string;
  icon: LucideIcon;
  dashboardIcon: LucideIcon;
  stats: StatDef[];
  chartTitle: string;
  chartDescription: string;
  sections: SectionDef[];
}

const attendanceStats = (hint: string): StatDef[] => [
  { label: "Hadir", hint, icon: UserCheck, tone: "primary" },
  { label: "Izin", hint, icon: FileText, tone: "gold" },
  { label: "Sakit", hint, icon: Stethoscope, tone: "info" },
  { label: "Alpa", hint, icon: UserX, tone: "destructive" },
];

export const ROLES: Record<RoleId, RoleDef> = {
  "super-admin": {
    id: "super-admin",
    label: "Super Admin",
    summary: "Mengelola seluruh sekolah dan madrasah yang terdaftar di platform.",
    icon: ShieldCheck,
    dashboardIcon: LayoutDashboard,
    stats: [
      { label: "Sekolah Terdaftar", hint: "Seluruh platform", icon: School, tone: "primary" },
      { label: "Total Siswa", hint: "Seluruh sekolah", icon: GraduationCap, tone: "gold" },
      { label: "Total Guru", hint: "Seluruh sekolah", icon: Users, tone: "info" },
      { label: "Rata-rata Kehadiran", hint: "Bulan ini", icon: Percent, tone: "primary" },
    ],
    chartTitle: "Kehadiran Seluruh Sekolah",
    chartDescription: "Persentase kehadiran per hari dari semua sekolah.",
    sections: [
      {
        slug: "sekolah",
        label: "Data Sekolah",
        icon: Building2,
        description: "Daftar sekolah dan madrasah yang menggunakan SIHADIR.",
        layout: "table",
        columns: ["Nama Sekolah", "Jenjang", "NPSN", "Admin", "Status"],
      },
      {
        slug: "admin-sekolah",
        label: "Admin Sekolah",
        icon: UserCog,
        description: "Akun pengelola untuk tiap sekolah.",
        layout: "table",
        columns: ["Nama", "Email", "Sekolah", "Status"],
      },
      {
        slug: "laporan",
        label: "Laporan Platform",
        icon: FileBarChart,
        description: "Ringkasan kehadiran lintas sekolah.",
        layout: "table",
        columns: ["Sekolah", "Periode", "Hadir", "Izin", "Sakit", "Alpa"],
      },
      {
        slug: "pengaturan",
        label: "Pengaturan Platform",
        icon: Settings,
        description: "Pengaturan umum yang berlaku untuk seluruh platform.",
        layout: "fields",
        columns: ["Nama Platform", "Email Kontak", "Tahun Ajaran Aktif", "Zona Waktu"],
      },
    ],
  },
  "admin-sekolah": {
    id: "admin-sekolah",
    label: "Admin Sekolah",
    summary: "Mengelola data siswa, guru, kelas, jadwal, dan absensi satu sekolah.",
    icon: Building2,
    dashboardIcon: LayoutDashboard,
    stats: attendanceStats("Hari ini"),
    chartTitle: "Grafik Kehadiran Mingguan",
    chartDescription: "Jumlah siswa hadir, izin, sakit, dan alpa per hari.",
    sections: [
      {
        slug: "siswa",
        label: "Data Siswa",
        icon: GraduationCap,
        description: "Daftar siswa beserta kelas dan nomor induknya.",
        layout: "table",
        columns: ["NIS", "Nama Siswa", "Kelas", "Jenis Kelamin", "Status"],
      },
      {
        slug: "guru",
        label: "Data Guru",
        icon: Users,
        description: "Daftar guru dan mata pelajaran yang diampu.",
        layout: "table",
        columns: ["NIP / NUPTK", "Nama Guru", "Mata Pelajaran", "Email", "Status"],
      },
      {
        slug: "kelas",
        label: "Data Kelas",
        icon: School,
        description: "Daftar kelas, wali kelas, dan jumlah siswanya.",
        layout: "table",
        columns: ["Nama Kelas", "Tingkat", "Wali Kelas", "Jumlah Siswa"],
      },
      {
        slug: "jadwal",
        label: "Jadwal Pelajaran",
        icon: CalendarDays,
        description: "Jadwal pelajaran tiap kelas per hari.",
        layout: "table",
        columns: ["Hari", "Jam", "Kelas", "Mata Pelajaran", "Guru"],
      },
      {
        slug: "absensi",
        label: "Absensi",
        icon: ClipboardCheck,
        description: "Pencatatan kehadiran siswa per kelas dan jam pelajaran.",
        layout: "table",
        columns: ["Tanggal", "Kelas", "Mata Pelajaran", "Nama Siswa", "Keterangan"],
      },
      {
        slug: "rekap",
        label: "Rekap Kehadiran",
        icon: FileBarChart,
        description: "Rekapitulasi kehadiran per siswa dalam satu periode.",
        layout: "table",
        columns: ["Nama Siswa", "Kelas", "Hadir", "Izin", "Sakit", "Alpa", "Persentase"],
      },
      {
        slug: "pengaturan",
        label: "Pengaturan Sekolah",
        icon: Settings,
        description: "Identitas sekolah dan pengaturan tahun ajaran.",
        layout: "fields",
        columns: [
          "Nama Sekolah",
          "NPSN",
          "Jenjang",
          "Alamat",
          "Kepala Sekolah",
          "Tahun Ajaran Aktif",
          "Jam Masuk",
        ],
      },
    ],
  },
  guru: {
    id: "guru",
    label: "Guru",
    summary: "Mencatat kehadiran siswa di kelas yang diajar dan melihat rekapnya.",
    icon: BookOpen,
    dashboardIcon: LayoutDashboard,
    stats: [
      { label: "Kelas Hari Ini", hint: "Jadwal mengajar", icon: CalendarDays, tone: "primary" },
      { label: "Siswa Hadir", hint: "Hari ini", icon: UserCheck, tone: "primary" },
      { label: "Izin & Sakit", hint: "Hari ini", icon: FileText, tone: "gold" },
      { label: "Alpa", hint: "Hari ini", icon: UserX, tone: "destructive" },
    ],
    chartTitle: "Kehadiran Kelas yang Diajar",
    chartDescription: "Kehadiran siswa per hari di kelas Anda.",
    sections: [
      {
        slug: "jadwal",
        label: "Jadwal Mengajar",
        icon: CalendarDays,
        description: "Jadwal mengajar Anda dalam sepekan.",
        layout: "table",
        columns: ["Hari", "Jam", "Kelas", "Mata Pelajaran"],
      },
      {
        slug: "absensi",
        label: "Absensi Kelas",
        icon: ClipboardCheck,
        description: "Catat kehadiran siswa pada jam pelajaran Anda.",
        layout: "table",
        columns: ["NIS", "Nama Siswa", "Keterangan", "Catatan"],
      },
      {
        slug: "rekap",
        label: "Rekap Kelas",
        icon: FileBarChart,
        description: "Rekap kehadiran siswa di kelas yang Anda ajar.",
        layout: "table",
        columns: ["Nama Siswa", "Kelas", "Hadir", "Izin", "Sakit", "Alpa"],
      },
      {
        slug: "profil",
        label: "Profil",
        icon: UserRound,
        description: "Data diri dan akun Anda.",
        layout: "fields",
        columns: ["Nama Lengkap", "NIP / NUPTK", "Email", "Mata Pelajaran"],
      },
    ],
  },
  siswa: {
    id: "siswa",
    label: "Siswa",
    summary: "Melihat jadwal pelajaran dan riwayat kehadiran pribadi.",
    icon: GraduationCap,
    dashboardIcon: LayoutDashboard,
    stats: attendanceStats("Bulan ini"),
    chartTitle: "Kehadiran Saya",
    chartDescription: "Riwayat kehadiran Anda per hari.",
    sections: [
      {
        slug: "jadwal",
        label: "Jadwal Pelajaran",
        icon: CalendarDays,
        description: "Jadwal pelajaran kelas Anda.",
        layout: "table",
        columns: ["Hari", "Jam", "Mata Pelajaran", "Guru"],
      },
      {
        slug: "riwayat",
        label: "Riwayat Kehadiran",
        icon: ClipboardCheck,
        description: "Catatan kehadiran Anda di setiap jam pelajaran.",
        layout: "table",
        columns: ["Tanggal", "Mata Pelajaran", "Keterangan", "Catatan"],
      },
      {
        slug: "profil",
        label: "Profil",
        icon: UserRound,
        description: "Data diri dan akun Anda.",
        layout: "fields",
        columns: ["Nama Lengkap", "NIS", "Kelas", "Email"],
      },
    ],
  },
};

export const ROLE_LIST: RoleDef[] = [
  ROLES["super-admin"],
  ROLES["admin-sekolah"],
  ROLES.guru,
  ROLES.siswa,
];

export function getRole(id: string): RoleDef | undefined {
  return ROLE_LIST.find((r) => r.id === id);
}

export function getSection(role: RoleDef, slug: string): SectionDef | undefined {
  return role.sections.find((s) => s.slug === slug);
}
