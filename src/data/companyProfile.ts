export interface MissionPoint {
  title: string;
  description: string;
}

export interface CoreValuePoint {
  title: string;
  description: string;
}

export interface StaticCompanyProfile {
  companyName: string;
  taglines: [string, string, string];
  foundedYear: number;
  aboutParagraphs: string[];
  vision: string;
  missions: MissionPoint[];
  coreValues: CoreValuePoint[];
  primaryServices: string[];
  additionalServices: string[];
  contact: {
    address: string;
    googleMapsShareUrl: string;
    googleMapsEmbedUrl: string;
    whatsappNumbers: {
      label: string;
      display: string;
      waUrl: string;
      telUrl: string;
    }[];
    operatingHours: string;
    tokopedia: {
      storeName: string;
      url: string;
    };
  };
}

export const COMPANY_PROFILE: StaticCompanyProfile = {
  companyName: "Wahana Mitra Indonesia",
  taglines: [
    "GENERAL CONTRACTOR",
    "HEAVY EQUIPMENT",
    "SUPPLIER",
  ],
  foundedYear: 2022,
  aboutParagraphs: [
    "Wahana Mitra Indonesia Group merupakan perusahaan yang berkomitmen untuk menghadirkan solusi terintegrasi dan berkualitas tinggi di berbagai sektor industri. Didirikan pada tahun 2022, perusahaan ini terus berkembang pesat dan telah membangun reputasi sebagai mitra terpercaya dalam penyediaan, penyewaan, serta layanan alat berat dan mesin industri di seluruh Indonesia.",
    "Dengan cakupan bisnis yang luas, Wahana Mitra Indonesia Group tidak hanya berfokus pada penyediaan alat berat dan mesin industri, tetapi juga mengembangkan lini usaha strategis lainnya, meliputi karoseri towing, layanan towing service, perdagangan hasil bumi, serta sebagai distributor oil untuk mendukung kebutuhan operasional berbagai sektor industri secara menyeluruh. Didukung oleh tim profesional dan berpengalaman, kami berkomitmen untuk memberikan layanan yang unggul, efisien, dan berorientasi pada kepuasan pelanggan.",
    "Sebagai perusahaan yang terus berinovasi, Wahana Mitra Indonesia Group senantiasa berupaya menjadi solusi utama bagi kebutuhan industri nasional dengan mengedepankan kualitas, keandalan terpercaya, dan integritas dalam setiap layanan yang kami berikan.",
  ],
  vision:
    "Menjadi pemimpin global dalam penyediaan solusi alat berat yang inovatif, handal, dan berkelanjutan, mendorong kemajuan industri konstruksi dan infrastruktur di seluruh dunia.",
  missions: [
    {
      title: "Memberikan Solusi Inovatif",
      description:
        "Mengembangkan dan menyediakan alat berat yang inovatif untuk memenuhi kebutuhan pelanggan, memberikan solusi yang efisien, dan meningkatkan produktivitas konstruksi.",
    },
    {
      title: "Kualitas dan Keandalan Terbaik",
      description:
        "Menegakkan standar kualitas tertinggi dalam desain, pembuatan, dan layanan pelanggan, sehingga alat berat yang diproduksi selalu handal, tahan lama, dan memberikan nilai maksimal bagi pengguna.",
    },
    {
      title: "Kemitraan Jangka Panjang",
      description:
        "Membangun hubungan yang kokoh dan berkelanjutan dengan pelanggan, mitra, dan pemasok, menciptakan lingkungan kemitraan yang saling menguntungkan.",
    },
  ],
  coreValues: [
    {
      title: "PROFESIONAL",
      description:
        "Kami selalu memberikan solusi dan ide-ide terbaik dalam menyelesaikan permasalahan dan pencapaian yang terbaik dalam hal pelayanan, waktu dan pengiriman yang diharapkan pelanggan.",
    },
    {
      title: "HAL TERBAIK",
      description:
        "Hanya hasil terbaik yang telah melewati seluruh proses pengendalian kualitas (Quality Control) yang akan kami berikan kepada pelanggan.",
    },
  ],
  primaryServices: [
    "Penyediaan Alat Berat & Mesin Industri",
    "Penyewaan Alat Berat & Mesin Industri",
    "Layanan Alat Berat & Mesin Industri",
  ],
  additionalServices: [
    "Karoseri Towing",
    "Layanan Towing Service",
    "Perdagangan Hasil Bumi",
    "Distributor Oil",
  ],
  contact: {
    address:
      "Jl. Pemuda No.101, Karang Anyar, Kec. Jati Agung, Kabupaten Lampung Selatan, Lampung 35365",
    googleMapsShareUrl: "https://share.google/gKXxwbgHgriVtb16V",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Jl.%20Pemuda%20No.101%2C%20Karang%20Anyar%2C%20Kec.%20Jati%20Agung%2C%20Kabupaten%20Lampung%20Selatan%2C%20Lampung%2035365&t=&z=16&ie=UTF8&iwloc=&output=embed",
    whatsappNumbers: [
      {
        label: "WA / Telepon 1",
        display: "081278933150",
        waUrl: "https://wa.me/6281278933150",
        telUrl: "tel:+6281278933150",
      },
      {
        label: "WA / Telepon 2",
        display: "082373361858",
        waUrl: "https://wa.me/6282373361858",
        telUrl: "tel:+6282373361858",
      },
    ],
    operatingHours: "Senin – Sabtu: 08.00 – 17.00 WIB\nMinggu & Hari Libur Nasional: Tutup",
    tokopedia: {
      storeName: "WMI STORE",
      url: "https://www.tokopedia.com/wmistore",
    },
  },
};