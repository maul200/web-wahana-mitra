export type ItemBerita = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string | null;
  publishedAt: string;
};

// Semua isi di bawah ini hanya CONTOH (fiktif). Ganti dengan berita asli.
const buat = (id: number, title: string, slug: string, hari: string, isi: string[]): ItemBerita => ({
  id, title, slug,
  excerpt: isi[0],
  content: isi.join("\n\n"),
  coverImageUrl: null,
  publishedAt: `2026-12-${hari}T09:00:00+07:00`,
});

export const contohBerita: ItemBerita[] = [
  buat(1, "Wahana Mitra Oil Siapkan Layanan Konsultasi Produk untuk 2027", "layanan-konsultasi-2027", "24", [
    "Wahana Mitra Oil menyiapkan layanan konsultasi untuk membantu pelanggan memilih produk sesuai kebutuhan operasional.",
    "Pelanggan dapat menyampaikan jenis peralatan, kondisi kerja, dan jadwal perawatan sebagai bahan rekomendasi.",
  ]),
  buat(2, "Lima Kebiasaan Sederhana agar Peralatan Kerja Lebih Awet", "kebiasaan-peralatan-awet", "17", [
    "Perawatan rutin membantu menemukan masalah sebelum berkembang menjadi kerusakan besar.",
    "Periksa kebocoran, catat jam kerja, jaga kebersihan, ikuti jadwal pabrikan, dan latih operator.",
  ]),
  buat(3, "Tim Teknis Ikuti Pelatihan Keselamatan Kerja", "pelatihan-keselamatan", "10", [
    "Tim teknis mengikuti pelatihan untuk menyegarkan pemahaman tentang prosedur keselamatan di lapangan.",
    "Materi mencakup alat pelindung diri, penanganan tumpahan, dan pelaporan kondisi tidak aman.",
  ]),
  buat(4, "Cara Menyimpan Drum Pelumas dengan Benar", "menyimpan-drum-pelumas", "03", [
    "Penyimpanan yang baik menjaga mutu pelumas sebelum digunakan.",
    "Simpan di tempat teduh dan kering, tutup rapat, beri label, dan pakai stok yang lebih lama lebih dulu.",
  ]),
];