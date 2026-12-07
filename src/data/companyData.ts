export type ProductCategory =
  | 'Semua'
  | 'Tas TNI & Polri'
  | 'Kopelrim & Draghim'
  | 'Perlengkapan & Aksesoris';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Semua'>;
  summary: string;
  description: string;
  image: string;
  specs: {
    material: string;
    customization: string;
    usage: string;
    certification?: string;
  };
}

export interface LegalRecord {
  label: string;
  value: string;
  detail: string;
}

export interface KbliItem {
  code: string;
  title: string;
  scope: string;
}

export interface FacilityPhoto {
  id: string;
  title: string;
  caption: string;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const COMPANY_INFO = {
  name: 'PT. Risvik Abadi Nugraha',
  shortName: 'RAN',
  establishedYear: 2005,
  tagline: 'Kepuasan dan Kenyamanan Pelanggan adalah kebanggaan kami.',
  director: 'Tuan Aceng',
  entityType: 'Perseroan Perorangan (PMDN · Skala Usaha Kecil)',
  capital: 'Rp 1.000.000.000',
  officeAddress:
    'PARKEN Blok C-11 No.16 RT.001/007, Desa Nagrak, Kec. Cangkuang, Kab. Bandung, Jawa Barat 40238',
  factoryAddress:
    'Katapang Indah Lestari, Jl. Raya Terusan Kopo No. 611 - B.1 Km 13,2, Desa Pangauban, Kec. Katapang, Kab. Bandung, Jawa Barat 40971',
  phones: [
    {display: '0813-2239-5190', wa: '6281322395190', label: 'WhatsApp Utama'},
    {display: '0823-2190-9219', wa: '6282321909219', label: 'Layanan Pelanggan'},
  ],
  email: 'risvikabadinugraha@gmail.com',
  bank: 'BCA a/n PT. Risvik Abadi Nugraha',
  pdfUrl: '/assets/aistudio/compro_pt_ran_2026_e25aeb90.pdf',
  pdfFileName: 'Company-Profile-PT-Risvik-Abadi-Nugraha-2026.pdf',
};

export const CORE_VALUES = [
  {
    number: '01',
    title: 'Berkualitas',
    description:
      'Diproduksi langsung di pabrik sendiri dengan kontrol kualitas ketat dan material dinas berdaya tahan tinggi.',
  },
  {
    number: '02',
    title: 'Elegan',
    description:
      'Presisi potongan, kerapian jahitan industri, dan tampilan profesional untuk kebutuhan kedinasan serta instansi.',
  },
  {
    number: '03',
    title: 'Terpercaya',
    description:
      'Berpengalaman sejak 2005 melayani pengadaan skala kecil hingga massal ke seluruh Indonesia.',
  },
];

export const VISION_TEXT =
  'Menjadi perusahaan Tas Terkemuka di Indonesia yang berorientasi pada kepuasan pelanggan, kesejahteraan karyawan dan nilai manfaat untuk Ummat.';

export const MISSION_LIST = [
  {
    number: '01',
    text: 'Menjadikan Perusahaan Tas yang kompeten di bidangnya.',
  },
  {
    number: '02',
    text: 'Memberikan pelayanan yang berkualitas untuk memenuhi kepuasan pelanggan.',
  },
  {
    number: '03',
    text: 'Mengembangkan Sumber Daya Manusia yang berkualitas.',
  },
  {
    number: '04',
    text: 'Mengutamakan kinerja keuangan perusahaan yang sehat dan senantiasa menghasilkan profit yang optimal.',
  },
];

export const SERVICE_ADVANTAGES = [
  {
    title: 'Sesuai Ekspektasi',
    detail:
      'Desain, logo emboss/bordir, dimensi, dan spesifikasi material dapat disesuaikan dengan juknis pengadaan instansi.',
  },
  {
    title: 'Pengerjaan Tepat Waktu',
    detail:
      'Manajemen lini jahit internal menjaga jadwal produksi dan ketepatan pengiriman sesuai kesepakatan kontrak.',
  },
  {
    title: 'Fast Response (< 5 Menit)',
    detail:
      'Tim layanan pelanggan siap merespons konsultasi pemesanan dalam waktu kurang dari 5 menit.',
  },
  {
    title: 'Gratis Ongkir Jabodetabek',
    detail:
      'Mendukung pengadaan praktis dengan fasilitas bebas ongkos kirim wilayah Jabodetabek (syarat & ketentuan berlaku).',
  },
  {
    title: 'Sampel & Tim Desain',
    detail:
      'Tersedia pembuatan sampel pra-produksi massal dan pendampingan tim desain untuk visualisasi model tas seminar atau dinas.',
  },
];

export const CERTIFICATIONS = [
  {
    code: 'ISO 9001:2015',
    number: 'ID240619015',
    issuer: 'LMS Assessments Limited (EGAC · IAF)',
    validity: '19 Juni 2024 – 18 Juni 2027',
    scope:
      'Sistem Manajemen Mutu untuk Industri Barang Kulit, Konveksi Industri, Pakaian, dan Perdagangan Umum Tekstil.',
  },
  {
    code: 'TKDN 60,67%',
    number: '336/SJ-IND.8/TKDN/LVI/02/2026',
    issuer: 'Kementerian Perindustrian RI',
    validity: '18 Februari 2026 – 18 Februari 2031',
    scope:
      'Sertifikat Tingkat Komponen Dalam Negeri resmi untuk produk Ikat Pinggang — Draghim / Sabuk Dada (Kode HS 54071099).',
  },
  {
    code: 'SIINas Kemenperin',
    number: 'No. 38588632 & 38588663',
    issuer: 'Sistem Informasi Industri Nasional',
    validity: 'Pelaporan Tahap Pembangunan & Produksi 2025',
    scope:
      'Pelaporan aktif industri manufaktur perlengkapan pakaian dari tekstil dan barang kulit untuk transparansi kapasitas pabrik.',
  },
];

export const LEGAL_RECORDS: LegalRecord[] = [
  {
    label: 'Nomor Induk Berusaha (NIB)',
    value: '0802240020869',
    detail: 'Terbit 8 Februari 2024 · OSS RBA · Status Penanaman Modal Dalam Negeri (PMDN)',
  },
  {
    label: 'SK Kemenkumham RI (Pendirian)',
    value: 'AHU-008217.AH.01.30.Tahun 2024',
    detail: 'Sertifikat Pendaftaran Pendirian Perseroan Perorangan · 8 Februari 2024',
  },
  {
    label: 'SK Kemenkumham RI (Perubahan)',
    value: 'AHU-001455.AH.01.31.Tahun 2024',
    detail: 'Sertifikat Pernyataan Perubahan · 24 Februari 2024',
  },
  {
    label: 'Akta Penegasan Pendirian',
    value: 'Nomor 53 · 10 Juli 2026',
    detail: 'Notaris & PPAT Tianca Renieta, S.H., M.Kn. · Kab. Tangerang',
  },
  {
    label: 'NPWP Badan Usaha',
    value: '04.598.786.4-445.000',
    detail: 'NPWP 16 Digit: 0045 9878 6444 5000 · KPP Pratama Soreang',
  },
  {
    label: 'Pengukuhan PKP & SKT',
    value: 'S-152/PKP/KPP.091303/2024',
    detail: 'Pengusaha Kena Pajak sejak 1 Juni 2024 · SKT No. S-31771/SKT-WP-CT/KPP.0913/2025',
  },
];

export const KBLI_LIST: KbliItem[] = [
  {
    code: '14120',
    title: 'Penjahitan & Pembuatan Pakaian Sesuai Pesanan',
    scope: 'Produksi seragam dinas, rompi taktis, dan perlengkapan jahit kustom instansi.',
  },
  {
    code: '14131',
    title: 'Industri Perlengkapan Pakaian dari Tekstil',
    scope: 'Pembuatan kopelrim, draghim/sabuk dada, topi pet dinas, dan aksesori tekstil.',
  },
  {
    code: '15121',
    title: 'Industri Barang dari Kulit dan Kulit Komposisi',
    scope: 'Ransel dinas, tas dokumen, duffel lapangan, holster, dan perlengkapan pribadi.',
  },
  {
    code: '46411',
    title: 'Perdagangan Besar Tekstil',
    scope: 'Distribusi bahan tekstil teknis dan kebutuhan pengadaan kain skala besar.',
  },
  {
    code: '46900',
    title: 'Perdagangan Besar Berbagai Macam Barang',
    scope: 'Penyaluran paket pengadaan perlengkapan operasional dan logistik instansi.',
  },
  {
    code: '47714',
    title: 'Perdagangan Eceran Tas, Dompet, Koper, Ransel & Sejenisnya',
    scope: 'Pelayanan pemesanan tas kustom, tas seminar/pelatihan, dan kebutuhan ritel.',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'ransel-taktis-polri',
    name: 'Ransel Taktis Laser-Cut POLRI',
    category: 'Tas TNI & Polri',
    summary: 'Ransel lapangan hitam dengan sistem webbing laser-cut MOLLE dan kompartemen terstruktur.',
    description:
      'Dirancang untuk mobilitas operasional anggota kepolisian dengan material nilon/cordura tebal tahan gesek, ritsleting heavy-duty, serta panel depan siap pasang emblem satuan atau bordir instansi.',
    image: '/assets/ran/ransel-polri.jpg',
    specs: {
      material: 'Cordura / Ballistic Nylon Heavy-Duty · Jahitan Penguat Bartack',
      customization: 'Bordir atau emboss logo Tribrata / nama satuan / kode angkatan',
      usage: 'Tugas operasional lapangan, pendidikan, dan pengadaan satuan',
    },
  },
  {
    id: 'paket-tas-dinas-polri',
    name: 'Set Ransel & Tas Dokumen Emboss',
    category: 'Tas TNI & Polri',
    summary: 'Paket lengkap ransel kerja dan tas selempang dokumen dengan logo instansi cetak emboss.',
    description:
      'Kombinasi tas punggung berkapasitas besar dan tas dokumen selempang yang dilengkapi saku kartu nama transparan serta pengunci buckle ganda untuk kegiatan pelatihan, diklat, maupun dinas harian.',
    image: '/assets/ran/set-tas-polri.jpg',
    specs: {
      material: 'Kombinasi Kain Balistik Hitam & Kulit Imitasi Emboss',
      customization: 'Cetak emboss timbul logo instansi & label identitas transparan',
      usage: 'Diklat, seminar kedinasan, dan perlengkapan siswa pendidikan',
    },
  },
  {
    id: 'ransel-lapangan-tni',
    name: 'Ransel Lapangan TNI & Pengikat Matras',
    category: 'Tas TNI & Polri',
    summary: 'Tas punggung hijau militer lengkap dengan tali pengikat matras bawah dan kompartemen samping.',
    description:
      'Ransel tempur hijau army yang dilengkapi panel velcro nama/pangkat, baris webbing MOLLE, dua saku samping berkapasitas besar, serta strap kompresi bawah untuk membawa matras gulung loreng.',
    image: '/assets/ran/ransel-tni-hijau.jpg',
    specs: {
      material: 'Kanvas/Cordura Hijau Army · Webbing Nylon Lebar',
      customization: 'Velcro patch satuan, warna hijau TNI atau loreng Malvinas',
      usage: 'Latihan lapangan, penugasan hutan/gunung, dan pembekalan prajurit',
    },
  },
  {
    id: 'ransel-loreng-ergonomis',
    name: 'Ransel Loreng Punggung Ergonomis',
    category: 'Tas TNI & Polri',
    summary: 'Ransel motif loreng digital dengan bantalan punggung breathable mesh, sabuk dada, dan sabuk pinggang.',
    description:
      'Mengutamakan kenyamanan angkut beban berat dengan konstruksi bantalan jaring berongga (air-mesh), tali bahu melengkung ergonomis, serta waist-strap berpenyangga untuk distribusi beban optimal.',
    image: '/assets/ran/ransel-tni-loreng.jpg',
    specs: {
      material: 'Polyester Camo Digital · Busa High-Density + Air-Mesh',
      customization: 'Motif loreng sesuai matra & penambahan sablon/bordir identitas',
      usage: 'Operasi lapangan jarak jauh & ekspedisi dinas',
    },
  },
  {
    id: 'duffel-kantong-tidur',
    name: 'Tas Duffel Loreng & Kantong Tidur TNI',
    category: 'Tas TNI & Polri',
    summary: 'Duffel bag silinder berkapasitas besar serta carrier kantong tidur bermotif loreng TNI.',
    description:
      'Paket pengangkutan perlengkapan pribadi prajurit meliputi tas duffel multi-mode (bisa dijinjing maupun digendong) dengan buckle besar serta set carrier kantong tidur bertali bahu.',
    image: '/assets/ran/duffel-tni.jpg',
    specs: {
      material: 'Dinir/Cordura Loreng Tahan Air · Buckle Acetal Tugas Berat',
      customization: 'Penyesuaian kapasitas liter, bordir emblem matra, dan label inventaris',
      usage: 'Pergeseran pasukan, pengisian gudang logistik, dan penugasan',
    },
  },
  {
    id: 'duffel-operasional-horizontal',
    name: 'Tas Duffel Operasional Heavy-Duty',
    category: 'Tas TNI & Polri',
    summary: 'Duffel kompartemen utama ritsleting panjang dengan dua sabuk kompresi pengaman.',
    description:
      'Didesain untuk daya angkut perlengkapan seragam dan logistik pribadi yang ringkas, tahan sobek, dan mudah disusun dalam kendaraan taktis maupun kapal.',
    image: '/assets/ran/duffel-horizontal.jpg',
    specs: {
      material: 'Tekstil Loreng Waterproof · Tali Bahu Berbantalan Empuk',
      customization: 'Dimensi kustom, saku sepatu terpisah, dan branding unit',
      usage: 'Logistik angkut darat, laut, dan pendidikan militer',
    },
  },
  {
    id: 'paket-tas-pendidikan',
    name: 'Paket Tas Pendidikan & Pelatihan (AKPOL)',
    category: 'Tas TNI & Polri',
    summary: 'Tas dokumen selempang, ransel taruna, kantong veples, dan perlengkapan pendidikan terpadu.',
    description:
      'Paket pengadaan menyeluruh untuk lembaga pendidikan kedinasan (Taruna, Dikmaba, Diklat Instansi), mulai dari tas selempang loreng/hijau zaitun beremblem hingga matras dan perlengkapan lapangan.',
    image: '/assets/ran/paket-akpol.jpg',
    specs: {
      material: 'Dinir/Canvas Militer · Bordir Komputer Presisi Tinggi',
      customization: 'Tersedia sampel pra-produksi & desain sesuai logo angkatan',
      usage: 'Pembekalan siswa, taruna, diklat kementerian, dan seminar nasional',
    },
  },
  {
    id: 'draghim-tkdn',
    name: 'Draghim / Sabuk Dada H-Harness (TKDN 60,67%)',
    category: 'Kopelrim & Draghim',
    summary: 'Sabuk bahu taktis silang penopang beban kopelrim dengan sertifikat TKDN Kemenperin resmi 60,67%.',
    description:
      'Produk unggulan PT. RAN yang telah mengantongi Sertifikat TKDN No. 336/SJ-IND.8/TKDN/LVI/02/2026 sebesar 60,67% (Kode HS 54071099). Mendistribusikan beban kopelrim secara seimbang ke bahu dengan pengait logam kokoh.',
    image: '/assets/ran/draghim-harness.jpg',
    specs: {
      material: 'Webbing Nylon Padat + Bantalan Bahu Busa & Pengait Logam',
      customization: 'Model H-Harness atau Y-Harness · Hitam atau Hijau TNI',
      usage: 'Penopang kopelrim, kantong magazen, dan perlengkapan sabuk tempur',
      certification: 'Sertifikat TKDN Kemenperin 60,67%',
    },
  },
  {
    id: 'kopelrim-taktis-hitam',
    name: 'Kopelrim Taktis Quick-Release & D-Ring',
    category: 'Kopelrim & Draghim',
    summary: 'Sabuk dinas kaku dengan gesper pengunci cepat (cobra/quick-release), ring gantungan, dan eyelet.',
    description:
      'Kopelrim kokoh berbahan webbing anyaman rapat yang tidak melengkung saat menahan beban holster, sarung HT, maupun kantong magazen. Dilengkapi pengatur panjang berlubang eyelet ganda.',
    image: '/assets/ran/kopelrim-set.jpg',
    specs: {
      material: 'Webbing Anyaman Tebal 5,5 cm · Buckle Heavy-Duty / Logam',
      customization: 'Logo emboss pada kepala kopel · Variasi ring D & pengunci',
      usage: 'Dinas harian lapangan TNI, POLRI, Brimob, Satpol PP, dan Pengamanan',
    },
  },
  {
    id: 'kopelrim-putih-provost',
    name: 'Kopelrim Putih Provost / Polantas & Emblem Kuningan',
    category: 'Kopelrim & Draghim',
    summary: 'Kopelrim putih upacara dan lalu lintas dengan gesper serta pengait kuningan mengkilap.',
    description:
      'Diproduksi dalam skala massal untuk kebutuhan kesatuan Provost, Polisi Militer (PM), dan Polisi Lalu Lintas, lengkap dengan emblem kuningan timbul bermutu tinggi dan lapisan pelindung.',
    image: '/assets/ran/kopelrim-putih.jpg',
    specs: {
      material: 'Webbing Putih Densitas Tinggi + Aksesoris Plat Kuningan Murni',
      customization: 'Cetak emblem kesatuan khusus pada plat kuningan (POLRI/TNI/Dishub)',
      usage: 'Tugas pengaturan lalu lintas, pengamanan upacara, dan kesatuan Provost',
    },
  },
  {
    id: 'pouch-magazen-modular',
    name: 'Waist Belt & Magazine Pouch Modular Laser-Cut',
    category: 'Perlengkapan & Aksesoris',
    summary: 'Kombinasi sabuk pinggang berbantalan, kantong magazen elastis laser-cut, dan pouch utilitas.',
    description:
      'Sistem pembawa perlengkapan modular dengan panel velcro depan untuk patch identitas satuan dan tali pengikat magazen cepat agar perlengkapan tetap stabil saat bergerak.',
    image: '/assets/ran/pouch-tactical.jpg',
    specs: {
      material: 'Cordura 1000D + Laser-Cut Hypalon/Composite + Shock Cord',
      customization: 'Konfigurasi jumlah kantong magazen, medis (IFAK), dan sarung HT',
      usage: 'Operasi taktis khusus, patroli, dan latihan menembak',
    },
  },
  {
    id: 'veples-lapangan-tni',
    name: 'Sarung Veples & Botol Minum Lapangan TNI',
    category: 'Perlengkapan & Aksesoris',
    summary: 'Tempat botol minum lapangan hijau militer dengan kait pengunci klip alice untuk kopelrim.',
    description:
      'Diproduksi massal menggunakan bahan kain militer tahan gesek, kancing tekan logam anti karat, serta pengait belakang standar militer agar terpasang erat di kopelrim.',
    image: '/assets/ran/veples-tni.jpg',
    specs: {
      material: 'Kain Dinir/Kanvas Hijau Militer · Kancing Logam & Klip Pengait',
      customization: 'Warna hitam POLRI atau hijau TNI + emboss/sablon label instansi',
      usage: 'Pembekalan prajurit lapangan dan siswa pendidikan',
    },
  },
  {
    id: 'selimut-handuk-dinas',
    name: 'Selimut Fleece & Handuk Perlengkapan TNI',
    category: 'Perlengkapan & Aksesoris',
    summary: 'Perlengkapan barak dan lapangan berupa selimut loreng bertepi lis serta handuk beridentitas TNI.',
    description:
      'Selain tas dan kopelrim, lini konveksi PT. RAN memenuhi kebutuhan tekstil perlengkapan dinas seperti selimut fleece lembut motif loreng dan handuk tenun khusus berlabel kode produksi resmi.',
    image: '/assets/ran/selimut-tni.jpg',
    specs: {
      material: 'Polar Fleece Tebal / Katun Tenun Daya Serap Tinggi',
      customization: 'Label jahit kode kontrak pengadaan, bordir atau tenun logo satuan',
      usage: 'Kebutuhan barak asrama, pendidikan militer, dan logistik tanggap darurat',
    },
  },
];

export const FACILITY_PHOTOS: FacilityPhoto[] = [
  {
    id: 'facade',
    title: 'Gedung Workshop & Kantor Operasional PT. RAN',
    caption:
      'Area penerimaan tamu, kantor administrasi, serta akses langsung ke lini mesin jahit di Katapang, Kab. Bandung.',
    image: '/assets/ran/pabrik-depan.jpg',
  },
  {
    id: 'sewing-line',
    title: 'Lini Mesin Jahit Industri & Operator Berpengalaman',
    caption:
      'Produksi internal dikerjakan oleh tenaga penjahit terampil untuk menjaga kerapatan jahitan dan target waktu.',
    image: '/assets/ran/lini-jahit.jpg',
  },
  {
    id: 'machinery',
    title: 'Area Mesin Khusus & Dinding Display Sampel',
    caption:
      'Dilengkapi mesin bartack, mesin jahit jarum dua, serta rak sampel berbagai model tas dan perlengkapan dinas.',
    image: '/assets/ran/area-produksi.jpg',
  },
  {
    id: 'warehouse',
    title: 'Gudang Stok & Pengemasan Skala Besar (POLRI)',
    caption:
      'Kapasitas penyimpanan dan pengepakan dus standar kontrak instansi siap kirim ke seluruh wilayah Indonesia.',
    image: '/assets/ran/gudang-polri.jpg',
  },
  {
    id: 'meeting-room',
    title: 'Ruang Rapat & Galeri Sertifikasi Legalitas',
    caption:
      'Tempat koordinasi desain, pengecekan sampel bersama klien, serta pajangan dokumen mutu dan legalitas.',
    image: '/assets/ran/ruang-rapat.jpg',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Berapa minimal pemesanan produk?',
    answer:
      'Minimal pemesanan tas atau perlengkapan dinas akan disesuaikan dengan kebutuhan dan kesepakatan bersama pelanggan (melayani pesanan skala kecil maupun pengadaan massal).',
  },
  {
    question: 'Apakah tersedia sampel tas sebelum produksi massal?',
    answer:
      'Ya, kami menyediakan layanan pembuatan sampel tas pelatihan maupun tas dinas terlebih dahulu agar spesifikasi bahan, ukuran, dan logo sesuai sebelum masuk produksi massal.',
  },
  {
    question: 'Apakah PT. RAN membantu pembuatan desain model tas?',
    answer:
      'Tentu. Kami memiliki tim desain khusus yang siap membantu memvisualisasikan model tas seminar, tas pelatihan, maupun perlengkapan kustom sesuai identitas instansi Anda.',
  },
  {
    question: 'Bagaimana jangkauan dan ketentuan pengiriman barang?',
    answer:
      'Kami melayani pengiriman ke seluruh Indonesia dengan layanan gratis ongkos kirim khusus wilayah Jabodetabek (syarat dan ketentuan berlaku).',
  },
  {
    question: 'Bagaimana sistem pembayaran yang berlaku?',
    answer:
      'Pembayaran dilakukan dengan uang muka (DP) sebesar 50% sebagai tanda mulai produksi, sedangkan pelunasan sisa 50% diselesaikan sebelum barang dikirim melalui rekening BCA a/n PT. Risvik Abadi Nugraha.',
  },
];
