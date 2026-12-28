export interface ProjectItem {
  id: string;
  slug: string;
  serviceLabel: string; // Pojok kiri atas hero (mis. "Penyewaan")
  unitSeries: string;   // Pojok kanan atas hero (mis. "Sany SY215C")
  title: string;        // Overlay utama hero (mis. "Living Plaza")
  location: string;     // Sub-overlay lokasi (mis. "Rajabasa, Bandar Lampung")
  period: string;       // Rentang bulan/tahun (mis. "Juli – Desember 2026" atau "Maret 2026")
  client: string;
  shortDescription: string;
  scope: string[];
  heroImage: string;
  unitImage: string;
}

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: "proj-01",
    slug: "living-plaza-rajabasa",
    serviceLabel: "Penyewaan",
    unitSeries: "Sany SY215C",
    title: "Living Plaza",
    location: "Rajabasa, Bandar Lampung",
    period: "Juli – Desember 2026",
    client: "PT Graha Nusantara Konstruksi",
    shortDescription:
      "Penyediaan unit excavator hidraulik 21 ton untuk pekerjaan galian pondasi, perataan lahan area parkir, serta pemindahan material tanah pada tahap persiapan struktur utama Living Plaza Rajabasa.",
    scope: [
      "Galian pondasi & saluran drainase",
      "Pemotongan & perataan elevasi lahan",
      "Dukungan operator tersertifikasi & maintenance berkala",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1600&q=80",
    unitImage:
      "https://images.unsplash.com/photo-1579412690850-bd41cd0af397?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "proj-02",
    slug: "kawasan-industri-tanjung-bintang",
    serviceLabel: "Penyewaan",
    unitSeries: "Komatsu PC200-8",
    title: "Kawasan Industri",
    location: "Tanjung Bintang, Lampung Selatan",
    period: "Maret – Juni 2026",
    client: "CV Mitra Karya Mandiri",
    shortDescription:
      "Dukungan armada alat berat untuk pematangan lahan kavling industri seluas 4 hektar, mencakup pekerjaan cut and fill, pemadatan jalur logistik utama, dan pembuatan parit keliling.",
    scope: [
      "Pematangan lahan & cut and fill",
      "Pembuatan jalan akses proyek",
      "Mobilisasi unit tepat waktu ke lokasi",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80",
    unitImage:
      "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "proj-03",
    slug: "rehabilitasi-jalur-lintas-sumatera",
    serviceLabel: "Penyewaan",
    unitSeries: "CAT 320 Next Gen",
    title: "Jalur Lintas Sumatera",
    location: "Natar, Lampung Selatan",
    period: "November 2025",
    client: "PT Bina Marga Sejahtera",
    shortDescription:
      "Operasional unit excavator efisiensi tinggi untuk pekerjaan penggalian bahu jalan, penguatan lereng, dan normalisasi saluran air di sepanjang koridor utama lintas Sumatera.",
    scope: [
      "Pelebaran bahu jalan utama",
      "Normalisasi saluran air tepi jalan",
      "Inspeksi teknis harian di lapangan",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
    unitImage:
      "https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "proj-04",
    slug: "pengembangan-pergudangan-panjang",
    serviceLabel: "Pengadaan",
    unitSeries: "Kobelco SK200-10",
    title: "Pergudangan Terpadu",
    location: "Panjang, Bandar Lampung",
    period: "Agustus – Oktober 2025",
    client: "PT Logistik Samudera Utama",
    shortDescription:
      "Pengiriman dan pengoperasian unit excavator hemat bahan bakar guna mempercepat pengerjaan pondasi gudang logistik serta perataan area bongkar muat kontainer dekat pelabuhan.",
    scope: [
      "Penggalian pondasi tapak gudang",
      "Perataan lantai kerja area kontainer",
      "Monitoring jam kerja unit & laporan berkala",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?auto=format&fit=crop&w=1600&q=80",
    unitImage:
      "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "proj-05",
    slug: "normalisasi-drainase-kalianda",
    serviceLabel: "Penyewaan",
    unitSeries: "Hitachi ZX210F",
    title: "Normalisasi Drainase",
    location: "Kalianda, Lampung Selatan",
    period: "Mei 2025",
    client: "Dinas Pekerjaan Umum Daerah",
    shortDescription:
      "Pengerukan sedimentasi dan perapihan tanggul aliran drainase utama guna meningkatkan kapasitas tampung air saat musim hujan serta mencegah genangan di kawasan permukiman.",
    scope: [
      "Pengerukan sedimentasi aliran air",
      "Perkuatan dan perapihan tanggul",
      "Koordinasi jadwal kerja lintas tim",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80",
    unitImage:
      "https://images.unsplash.com/photo-1535732759880-bbd5c7265e3f?auto=format&fit=crop&w=900&q=80",
  },

  {
    id: "proj-06",
    slug: "placeholder-proyek-06",
    serviceLabel: "Penyewaan",
    unitSeries: "Unit TBA",
    title: "Slot Proyek 06",
    location: "Lokasi Belum Diisi",
    period: "Segera Hadir",
    client: "-",
    shortDescription:
      "Data proyek kosong sementara untuk menguji animasi perpindahan dan pembesaran kartu aktif di tengah layar.",
    scope: ["Belum ada rincian pekerjaan"],
    heroImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80",
    unitImage:
      "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "proj-07",
    slug: "placeholder-proyek-07",
    serviceLabel: "Pengadaan",
    unitSeries: "Unit TBA",
    title: "Slot Proyek 07",
    location: "Lokasi Belum Diisi",
    period: "Segera Hadir",
    client: "-",
    shortDescription:
      "Data proyek kosong sementara untuk menguji animasi perpindahan dan pembesaran kartu aktif di tengah layar.",
    scope: ["Belum ada rincian pekerjaan"],
    heroImage:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
    unitImage:
      "https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=900&q=80",
  },
];