import { createFileRoute } from "@tanstack/react-router";
import { Benefits } from "@/components/landing/Benefits";
import { Features } from "@/components/landing/Features";
import { Hero } from "@/components/landing/Hero";
import { Roles } from "@/components/landing/Roles";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { SiteHeader } from "@/components/landing/SiteHeader";

const TITLE = "SIHADIR — Sistem Informasi Kehadiran Sekolah dan Madrasah";
const DESCRIPTION =
  "Aplikasi absensi digital untuk banyak sekolah dan madrasah dalam satu platform: catat, pantau, dan rekap kehadiran siswa.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <Features />
        <Benefits />
        <Roles />
      </main>
      <SiteFooter />
    </div>
  );
}
