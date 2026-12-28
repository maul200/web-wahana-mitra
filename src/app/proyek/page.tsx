import type { Metadata } from "next";
import { INITIAL_PROJECTS } from "@/data/projects";
import ProjectShowcase from "@/components/proyek/ProjectShowcase";

export const metadata: Metadata = {
  title: "Proyek & Portofolio | Wahana Mitra Indonesia",
  description:
    "Dokumentasi proyek penyewaan dan pengadaan alat berat Wahana Mitra Indonesia di berbagai lokasi proyek.",
};

export default function ProyekPage() {
  return <ProjectShowcase projects={INITIAL_PROJECTS} />;
}