export interface ItemBerita {
  id: string;
  title: string;
  publishedAt: string;
  coverImageUrl: string | null;
  content: string;
}

export const contohBerita: ItemBerita[] = [
  {
    id: "brt-01",
    title: "Wahana Mitra Perkuat Armada Excavator untuk Proyek Infrastruktur Lampung",
    publishedAt: "2026-12-26T09:00:00+07:00",
    coverImageUrl:
      "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1600&q=80",
    content:
      "Wahana Mitra Indonesia resmi menambah beberapa unit excavator kelas 20 ton untuk mendukung kebutuhan proyek infrastruktur dan kawasan industri di wilayah Lampung.\n\nPenambahan unit ini difokuskan pada peningkatan ketersediaan armada siap pakai dengan dukungan perawatan berkala dan inspeksi teknis sebelum pengiriman ke lokasi kerja.",
  },
  {
    id: "brt-02",
    title: "Dukungan Alat Berat pada Proyek Normalisasi Drainase Kalianda",
    publishedAt: "2026-12-20T10:30:00+07:00",
    coverImageUrl:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80",
    content:
      "Tim lapangan Wahana Mitra menyelesaikan dukungan operasional alat berat untuk pekerjaan normalisasi saluran drainase di area Kalianda, Lampung Selatan.\n\nSelama pelaksanaan proyek, unit beroperasi sesuai jadwal harian dengan pemantauan teknis rutin guna memastikan pekerjaan berjalan aman dan tepat waktu.",
  },
  {
    id: "brt-03",
    title: "Pemeliharaan Rutin dan Standar Kesiapan Unit Sebelum Mobilisasi",
    publishedAt: "2026-12-14T08:15:00+07:00",
    coverImageUrl:
      "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1600&q=80",
    content:
      "Setiap unit alat berat yang akan dimobilisasi ke lokasi proyek wajib melewati tahapan pemeriksaan sistem hidrolik, mesin, dan komponen undercarriage.\n\nLangkah ini diterapkan untuk menjaga keandalan unit di lapangan serta meminimalkan potensi kendala selama masa operasional.",
  },
  {
    id: "brt-04",
    title: "Evaluasi Kinerja Layanan Penyewaan Semester Kedua 2026",
    publishedAt: "2026-12-05T14:00:00+07:00",
    coverImageUrl:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
    content:
      "Menjelang akhir tahun 2026, Wahana Mitra melakukan evaluasi menyeluruh terhadap layanan penyewaan dan dukungan teknis di berbagai lokasi proyek.\n\nHasil evaluasi menjadi dasar peningkatan kecepatan respons tim servis serta perencanaan pengadaan unit untuk tahun mendatang.",
  },
  {
    id: "brt-05",
    title: "Koordinasi Lapangan Proyek Pematangan Lahan Kawasan Industri",
    publishedAt: "2026-11-28T09:45:00+07:00",
    coverImageUrl: null,
    content:
      "Wahana Mitra terus berkoordinasi dengan mitra konstruksi untuk memastikan kelancaran pekerjaan pematangan lahan di kawasan industri Tanjung Bintang.\n\nDukungan operator berpengalaman dan penjadwalan unit yang terstruktur membantu menjaga progres pekerjaan tetap sesuai target.",
  },
];