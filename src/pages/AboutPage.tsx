import React, { useState } from 'react';
import { useLunia } from '../context/LuniaContext';
import {
  Sparkles,
  ShieldCheck,
  Award,
  Heart,
  Leaf,
  Users,
  Compass,
  ArrowRight,
  Calendar,
  Briefcase,
  TrendingUp,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Network,
  DollarSign,
  Megaphone,
  Settings,
  Layers,
  ArrowDown
} from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  division: string;
  photo: string;
  quote: string;
  summary: string;
  responsibilities: string[];
  governancePillars: {
    pillar: string;
    description: string;
  }[];
  kpis: string[];
  competencies: string[];
}

export const AboutPage: React.FC = () => {
  const { openBookingModal, navigateTo } = useLunia();
  const [expandedMemberId, setExpandedMemberId] = useState<string | null>('widya');
  const [coordinationView, setCoordinationView] = useState<'flow' | 'matrix'>('flow');

  const coreValues = [
    {
      title: 'Heritage Respect',
      desc: 'Menghormati dan melestarikan kearifan rempah, jamu, dan ritual kecantikan Nusantara yang diwariskan turun-temurun oleh leluhur keraton.',
      icon: Leaf
    },
    {
      title: 'Clinical Precision',
      desc: 'Setiap formulasi dan prosedur didukung oleh riset dermatologi modern dengan protokol higienitas berstandar medis ketat.',
      icon: ShieldCheck
    },
    {
      title: 'Holistic Well-being',
      desc: 'Meyakini bahwa kesehatan kulit luar tidak dapat dipisahkan dari kedamaian emosional, keseimbangan pikiran, dan relaksasi tubuh.',
      icon: Heart
    },
    {
      title: 'Uncompromising Integrity',
      desc: 'Hanya merekomendasikan tindakan yang benar-benar dibutuhkan klien. Tidak pernah menawarkan prosedur invasif tanpa penilaian medis objektif.',
      icon: Award
    }
  ];

  const targetAudiences = [
    {
      group: 'Perempuan & Laki-laki Peduli Kulit',
      desc: 'Individu modern yang memprioritaskan kesehatan jangka panjang dan skin barrier yang kuat di atas perubahan instan yang merusak.'
    },
    {
      group: 'Remaja Akhir & Dewasa Muda',
      desc: 'Mencari edukasi perawatan tepat untuk mengatasi jerawat, kusam akibat gaya hidup aktif perkotaan, dan paparan polusi.'
    },
    {
      group: 'Profesional & Konsumen Kelas Menengah-Atas',
      desc: 'Menginginkan tempat suaka privat untuk relaksasi tubuh berkualitas, bebas kebisingan, dengan sentuhan keramahan Indonesia.'
    },
    {
      group: 'Calon Pengantin & Self-Reward Seeker',
      desc: 'Membutuhkan rangkaian ritual lengkap (Lulur, Body Scrub, Flower Bath, Facial) menjelang momen istimewa atau pemulihan energi.'
    }
  ];

  // Executive Leadership Team Data
  const executiveTeam: TeamMember[] = [
    {
      id: 'widya',
      name: 'Widya Almaida',
      role: 'CEO / Founder — LUNIA Face & Body Wellness Center',
      division: 'Chief Executive & Strategic Direction',
      photo: '/assets/aistudio/Gemini_Generated_Image_zhrtv7zhrtv7zhrt_694c2afa.jpeg',
      quote: 'Kecantikan sejati bermula saat kita merawat diri secara utuh—menghormati kearifan alam Nusantara, memadukannya dengan sains modern, dan memimpin dengan ketulusan rasa.',
      summary: 'Menetapkan visi besar, arah strategis jangka panjang, kepemimpinan transformasional, pengambilan keputusan utama, kemitraan bisnis, serta menjaga keselarasan nilai brand dan keberlanjutan usaha LUNIA.',
      responsibilities: [
        'Menetapkan visi, misi, dan cetak biru strategis ekspansi LUNIA Face & Body Wellness Center.',
        'Menerapkan gaya kepemimpinan transformasional (Transformational Leadership) yang menginspirasi seluruh jajaran manajerial dan terapis.',
        'Mengambil keputusan eksekutif tertinggi terkait alokasi modal besar, standarisasi etika klinik, dan ekspansi cabang.',
        'Membangun kemitraan strategis dengan kelompok tani herbal lokal, asosiasi spa Indonesia, dan konsultan dermatologi.',
        'Menjaga keselarasan nilai brand (Brand Integrity) agar tetap menjadi suaka kecantikan otentik yang berpihak pada kesehatan kulit alami.'
      ],
      governancePillars: [
        {
          pillar: 'Arah Strategis & Tata Kelola Organisasi (Strategic Planning & Organizing)',
          description: 'Memimpin fungsi perencanaan jangka panjang, perumusan target korporat, alokasi sumber daya modal, dan pembentukan hierarki fungsional terpadu untuk mencapai keunggulan layanan suaka kecantikan.'
        },
        {
          pillar: 'Kepemimpinan Visioner & Keteladanan (Transformational Leadership)',
          description: 'Menerapkan 4 pilar kepemimpinan: Idealized Influence (keteladanan integritas etis), Inspirational Motivation (menggaungkan visi suaka), Intellectual Stimulation (mendorong inovasi formula), dan Individualized Consideration (pembinaan potensi talenta).'
        }
      ],
      kpis: [
        'Pertumbuhan pendapatan klinik & e-commerce tahunan (+35% YoY)',
        'Skor integritas brand dan loyalitas pelanggan (NPS > 90)',
        'Keberhasilan ekspansi kemitraan bahan organik bersertifikat'
      ],
      competencies: [
        'Strategic Thinking & Visioning',
        'Transformational Leadership',
        'Corporate Governance & Ethics',
        'Holistic Brand Architecture'
      ]
    },
    {
      id: 'syamil',
      name: 'M. Syamil Sastrawiguna',
      role: 'Head of Finance — LUNIA Face & Body Wellness Center',
      division: 'Keuangan, Akuntansi & Manajemen Modal',
      photo: '/assets/aistudio/Gemini_Generated_Image_9w6owl9w6owl9w6o_78a4573b.jpeg',
      quote: 'Ketahanan finansial dan akurasi alokasi modal adalah jangkar yang memastikan setiap inovasi wellness LUNIA berjalan stabil dan berkelanjutan.',
      summary: 'Mengelola anggaran perusahaan, arus kas, perencanaan modal awal & operasional (CAPEX/OPEX), pencatatan siklus akuntansi, laporan keuangan (laba rugi & neraca), serta kepatuhan keuangan.',
      responsibilities: [
        'Menyusun dan mengawasi anggaran operasional tahunan (OPEX) dan belanja modal peralatan treatment (CAPEX).',
        'Mengontrol likuiditas arus kas (cash flow) harian dari transaksi klinik dan kanal e-commerce digital.',
        'Mengawasi siklus akuntansi berkala: jurnal umum, buku besar, neraca saldo, laporan laba rugi, dan neraca tahunan.',
        'Menghitung titik impas (Break-Even Point / BEP) setiap menu perawatan dan menguji kelayakan finansial investasi baru.',
        'Memastikan kepatuhan perpajakan (PPh/PPN), manajemen pinjaman perbankan (KUR), dan audit internal berkala.'
      ],
      governancePillars: [
        {
          pillar: 'Akuntansi & Transparansi Laporan Finansial',
          description: 'Penerapan pencatatan akuntansi double-entry, penyusunan laporan laba rugi berkala, neraca keuangan, serta audit kepatuhan perpajakan.'
        },
        {
          pillar: 'Manajemen Modal, Arus Kas & Analisis Titik Impas (CAPEX/OPEX)',
          description: 'Optimalisasi alokasi belanja modal alat spa, efisiensi biaya operasional bulanan, perhitungan Break-Even Point (BEP), dan likuiditas kas operasional.'
        },
        {
          pillar: 'Fungsi Pengendalian Anggaran (Budgetary Controlling)',
          description: 'Pengawasan ketat deviasi anggaran operasional terhadap realisasi bulanan klinik untuk menjamin profitabilitas sehat.'
        }
      ],
      kpis: [
        'Rasio efisiensi OPEX terhadap omzet (<62%)',
        'Akurasi pelaporan keuangan & rekonsiliasi kas (100%)',
        'Optimalisasi arus kas operasional positif setiap kuartal'
      ],
      competencies: [
        'Financial Modeling & CAPEX/OPEX',
        'Corporate Accounting & Tax Compliance',
        'Risk Management & Cash Flow Control',
        'Break-Even & Valuation Analysis'
      ]
    },
    {
      id: 'rizki',
      name: 'Rizki Akbar Ramadhan',
      role: 'Head of Operations — LUNIA Face & Body Wellness Center',
      division: 'Operasional Klinik & Kualitas Layanan',
      photo: '/assets/aistudio/Gemini_Generated_Image_tgg5rqtgg5rqtgg5_0e0ee858.jpeg',
      quote: 'Kenyamanan klien adalah buah dari disiplin operasional tanpa kompromi—dari kebersihan serat handuk hingga kehangatan sentuhan terapis.',
      summary: 'Mengatur kelancaran operasional harian klinik/wellness center, penjadwalan reservasi & shift terapis, standar kualitas layanan dan kebersihan (SOP), ketersediaan perlengkapan/stok operasional, serta pengalaman klien di lokasi.',
      responsibilities: [
        'Mengelola alur operasional harian di klinik Senopati agar setiap sesi treatment tepat waktu dan tanpa hambatan.',
        'Mengatur jadwal reservasi klien dan rotasi shift kerja terapis bersertifikat demi menjaga kebugaran stamina tim.',
        'Menegakkan Standar Operasional Prosedur (SOP) sanitasi ruangan, sterilisasi alat, dan protokol aromaterapi herbal.',
        'Memastikan pasokan bahan segar harian (minyak atsiri, racikan lulur keraton, infused water penyambutan) selalu prima.',
        'Mengevaluasi kepuasan langsung klien di lokasi dan menangani kebutuhan khusus tamu VIP secara responsif.'
      ],
      governancePillars: [
        {
          pillar: 'Manajemen Operasional & Penjadwalan Layanan (Actuating)',
          description: 'Pembagian beban kerja tim frontdesk, pengaturan jadwal reservasi, dan rotasi shift kerja terapis bersertifikat agar seluruh sesi treatment berjalan tepat waktu.'
        },
        {
          pillar: 'Standarisasi SOP Layanan & Protokol Higienitas',
          description: 'Penegakan SOP sanitasi ruangan, sterilisasi alat berstandar medis, serta keramahan penyambutan herbal khas Nusantara.'
        },
        {
          pillar: 'Kenyamanan Kerja & Ergonomi Staf Terapis',
          description: 'Penyediaan ruang istirahat staf yang nyaman, perlengkapan spa ergonomis, dan manajemen kebugaran kerja terapis untuk mencegah kejenuhan.'
        }
      ],
      kpis: [
        'Tingkat ketepatan waktu reservasi (On-Time Service > 98%)',
        'Skor kepuasan layanan di klinik (CSAT > 96%)',
        'Zero-incident dalam standar kebersihan dan sanitasi medis'
      ],
      competencies: [
        'Clinic Operations & Logistics',
        'Service Excellence & Hospitality SOP',
        'Therapist Workforce Scheduling',
        'Sanitation & Safety Standards'
      ]
    },
    {
      id: 'suci',
      name: 'Suci Amalia',
      role: 'Head of Marketing — LUNIA Face & Body Wellness Center',
      division: 'Pemasaran, Relasi Pelanggan & Brand Equity',
      photo: '/assets/aistudio/Gemini_Generated_Image_41w7ao41w7ao41w7_621a6e8f.jpeg',
      quote: 'Pemasaran LUNIA bukan tentang janji muluk perubahan instan, melainkan kisah ketulusan dalam merawat kecantikan alami secara sadar dan bermartabat.',
      summary: 'Merancang strategi branding, kampanye promosi digital dan offline, pemasaran konten (LUNIA Journal), program retensi & loyalitas pelanggan, riset pasar wellness, serta pertumbuhan penjualan produk dan reservasi.',
      responsibilities: [
        'Merancang dan mengeksekusi strategi bauran pemasaran (Marketing Mix 4P & Omnichannel) untuk klinik dan LUNIA Shop.',
        'Memimpin kurasi konten edukatif dan artikel kesehatan kulit di portal LUNIA Journal serta media sosial.',
        'Mengelola program retensi pelanggan, keanggotaan loyalitas (LUNIA Points & Tiers), dan kampanye promo musiman.',
        'Melakukan riset tren pasar kecantikan urban, preferensi konsumen terhadap bahan organik, dan dinamika kompetitor.',
        'Menganalisis efektivitas kanal akuisisi digital untuk memaksimalkan Return on Ad Spend (ROAS) dan reservasi online.'
      ],
      governancePillars: [
        {
          pillar: 'Bauran Pemasaran Berkelanjutan (Marketing Mix 4P)',
          description: 'Pengembangan produk botani berkualitas tinggi, bundling Signature Packages, dan penetapan harga berbasis nilai (Value-Based Pricing).'
        },
        {
          pillar: 'Pemasaran Omnichannel & Edukasi Pelanggan',
          description: 'Integrasi sistem reservasi web, e-commerce, kurasi artikel edukatif di portal LUNIA Journal, serta promosi musiman.'
        },
        {
          pillar: 'Pengembangan Relasi & Retensi Konsumen',
          description: 'Pengelolaan program keanggotaan loyalitas LUNIA Points, analisis umpan balik konsumen, dan pemeliharaan kepuasan klien berkunjung ulang.'
        }
      ],
      kpis: [
        'Pertumbuhan reservasi baru bulanan (+25% QoQ)',
        'Tingkat retensi dan kunjungan berulang (Repeat Visit Rate > 60%)',
        'Tingkat keterlibatan (Engagement Rate) konten edukatif LUNIA Journal'
      ],
      competencies: [
        'Omnichannel Marketing Strategy',
        'Content & Editorial Marketing',
        'Customer Retention & Loyalty Design',
        'Consumer Behavioral Research'
      ]
    }
  ];

  const ceo = executiveTeam[0];
  const functionalHeads = executiveTeam.slice(1);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Header */}
      <section className="bg-[#702B38] text-[#F7F0DE] py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="/src/assets/images/hero_lunia_spa_1797085729704.jpg"
            alt="LUNIA Sanctuary"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B58A3A] block">
            Profil Perusahaan &amp; Filosofi
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-white leading-tight">
            Tentang LUNIA
          </h1>
          <p className="text-base sm:text-lg text-[#E9DCC3] max-w-2xl mx-auto leading-relaxed">
            Menghidupkan kembali pesona kecantikan Indonesia dalam balutan suaka wellness modern yang anggun, menenangkan, dan terpercaya.
          </p>
        </div>
      </section>

      {/* Sejarah & Latar Belakang */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A3A]">
                Sejarah &amp; Latar Belakang
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#702B38] mt-1">
                Lahir dari Kerinduan Akan Perawatan Otentik yang Menghargai Kulit.
              </h2>
            </div>

            <p className="text-sm text-[#5B4035] leading-relaxed">
              LUNIA berawal dari pengamatan mendalam terhadap tren industri kecantikan yang semakin didominasi oleh solusi instan serba kimiawi, pemaksaan pengelupasan kulit berlebih, dan suasana klinik yang kaku dan mekanis.
            </p>

            <p className="text-sm text-[#5B4035] leading-relaxed">
              Para pendiri LUNIA—kolaborasi antara dokter spesialis dermatologi dan pelestari tradisi spa keraton Nusantara—memiliki visi bersama: menciptakan sebuah suaka kecantikan di mana sains medis terkini dan kearifan ramuan alami lokal saling melengkapi. Dari situlah nama <strong>LUNIA</strong> lahir, melambangkan pancaran cahaya lembut yang terpancar dari dalam diri ketika tubuh dan jiwa berada dalam ketenangan sejati.
            </p>

            <div className="border-l-2 border-[#B58A3A] pl-4 py-1 italic text-xs text-[#702B38] font-serif">
              "Kecantikan bukan sekadar apa yang kasat mata pada lapisan terluar, melainkan cerminan dari kesehatan, keharmonisan, dan kenyamanan sejati."
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-sm overflow-hidden shadow-lg border-2 border-white">
              <img
                src="/src/assets/images/traditional_lulur_scrub_1797085729377.jpg"
                alt="Bahan Alami LUNIA"
                referrerPolicy="no-referrer"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Visi dan Misi */}
      <section className="bg-[#FAF6EE] py-16 border-y border-[#E9DCC3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Visi */}
            <div className="bg-white p-8 rounded-sm border border-[#B58A3A]/40 shadow-xs space-y-4">
              <div className="w-12 h-12 bg-[#702B38] text-white rounded flex items-center justify-center">
                <Compass className="w-6 h-6 text-[#B58A3A]" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                Visi Kami
              </h3>
              <p className="text-sm text-[#5B4035] leading-relaxed">
                Menjadi pusat perawatan wajah, tubuh, dan wellness terdepan di Indonesia yang diakui atas keunggulan memadukan teknologi modern dan tradisi lokal, serta menginspirasi masyarakat untuk merawat diri secara sadar, sehat, dan berkelanjutan.
              </p>
            </div>

            {/* Misi */}
            <div className="bg-white p-8 rounded-sm border border-[#B58A3A]/40 shadow-xs space-y-4">
              <div className="w-12 h-12 bg-[#702B38] text-white rounded flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-[#B58A3A]" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                Misi Kami
              </h3>
              <ul className="text-sm text-[#5B4035] space-y-2.5">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B58A3A] mt-2 shrink-0" />
                  <span>Menyediakan layanan perawatan wajah dan tubuh yang dipersonalisasi dengan standar keamanan klinis tertinggi.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B58A3A] mt-2 shrink-0" />
                  <span>Mengangkat kembali kekayaan bahan botani asli Indonesia seperti temugiring, kunyit, daun sirih, dan minyak atsiri murni.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B58A3A] mt-2 shrink-0" />
                  <span>Mengedukasi konsumen mengenai pentingnya kesehatan skin barrier dan pencegahan tindakan estetika yang tidak proporsional.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B58A3A] mt-2 shrink-0" />
                  <span>Menciptakan ruang suaka privat yang mengutamakan relaksasi sensorik, keramahan otentik, dan kenyamanan tanpa distraksi.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Nilai-Nilai Perusahaan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A3A]">
            Prinsip Fundamental
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#702B38]">
            Nilai-Nilai Perusahaan LUNIA
          </h2>
          <p className="text-sm text-[#5B4035]">
            Empat pilar nilai yang memandu setiap langkah, pelayanan terapis, dan formulasi produk kami.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((v, i) => {
            const Icon = v.icon;
            return (
              <div
                key={i}
                className="bg-white p-6 rounded-sm border border-[#E9DCC3] space-y-3 shadow-2xs hover:border-[#B58A3A] transition-colors"
              >
                <div className="w-10 h-10 bg-[#FAF6EE] text-[#702B38] rounded flex items-center justify-center border border-[#B58A3A]/30">
                  <Icon className="w-5 h-5 text-[#702B38]" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#702B38]">
                  {v.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* STRUKTUR BISNIS & KEPEMIMPINAN EKSEKUTIF LUNIA */}
      {/* ========================================================================= */}
      <section
        id="leadership-structure"
        className="bg-[#FAF6EE] py-20 border-y border-[#E9DCC3] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B58A3A] block">
              Leadership &amp; Corporate Governance
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#702B38]">
              Struktur Bisnis &amp; Kepemimpinan LUNIA
            </h2>
            <p className="text-sm sm:text-base text-[#5B4035] leading-relaxed">
              Menerapkan prinsip tata kelola manajemen profesional dan kepemimpinan transformasional dalam menghadirkan suaka wellness modern berstandar tinggi yang berakar pada kearifan Indonesia.
            </p>
          </div>

          {/* 1. CEO FEATURE CARD (TOP OF HIERARCHY) */}
          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-sm border-2 border-[#B58A3A] shadow-md overflow-hidden">
              <div className="bg-[#702B38] text-white px-6 py-3 flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B58A3A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#E9DCC3]">
                    Tingkat Pimpinan Tertinggi (Top Management Level)
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[#B58A3A] bg-black/20 px-2 py-0.5 rounded">
                  Dewan Direksi &bull; Founder
                </span>
              </div>

              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Photo Portrait */}
                <div className="lg:col-span-5 flex flex-col items-center">
                  <div className="relative group w-full max-w-xs aspect-3/4 rounded-sm overflow-hidden border-4 border-[#F7F0DE] shadow-lg bg-[#E9DCC3]">
                    <img
                      src={ceo.photo}
                      alt={ceo.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        // Fallback placeholder if asset loading has issues
                        (e.target as HTMLImageElement).src = '/src/assets/images/hero_lunia_spa_1797085729704.jpg';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#702B38]/70 via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-3 left-3 right-3 text-white text-center">
                      <span className="text-[11px] uppercase tracking-wider text-[#B58A3A] font-bold block">
                        Founder &amp; Chief Executive
                      </span>
                      <strong className="text-base font-serif block font-bold">
                        {ceo.name}
                      </strong>
                    </div>
                  </div>
                  <span className="text-[11px] text-gray-500 mt-2 font-mono text-center">
                    CEO — LUNIA Face &amp; Body Wellness Center
                  </span>
                </div>

                {/* Details & Responsibilities */}
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#B58A3A] block">
                      Chief Executive Officer (CEO)
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#702B38]">
                      {ceo.name}
                    </h3>
                    <p className="text-xs font-medium text-gray-500 mt-0.5">
                      {ceo.role}
                    </p>
                  </div>

                  {/* Executive Quote */}
                  <div className="p-4 bg-[#FAF6EE] rounded-sm border-l-3 border-[#B58A3A] text-xs text-[#5B4035] italic leading-relaxed font-serif">
                    "{ceo.quote}"
                  </div>

                  <p className="text-xs sm:text-sm text-[#5B4035] leading-relaxed">
                    {ceo.summary}
                  </p>

                  {/* Core Responsibilities Bullet Points */}
                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#702B38] block flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-[#B58A3A]" />
                      <span>Peran &amp; Tanggung Jawab Utama:</span>
                    </span>
                    <ul className="space-y-1.5 text-xs text-[#5B4035]">
                      {ceo.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#B58A3A] shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Expand / Collapse Details Trigger */}
                  <div className="pt-2 flex items-center justify-between border-t border-[#E9DCC3] flex-wrap gap-2">
                    <button
                      onClick={() => setExpandedMemberId(expandedMemberId === 'widya' ? null : 'widya')}
                      className="text-xs font-bold text-[#702B38] hover:text-[#B58A3A] transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <span>
                        {expandedMemberId === 'widya' ? 'Sembunyikan Pilar Tata Kelola & KPI' : 'Lihat Pilar Tata Kelola & KPI Eksekutif'}
                      </span>
                      {expandedMemberId === 'widya' ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Expanded Academic & KPI Info */}
                  {expandedMemberId === 'widya' && (
                    <div className="pt-3 border-t border-dashed border-[#E9DCC3] space-y-3 bg-[#FAF6EE]/70 p-4 rounded text-xs animate-fadeIn">
                      <div>
                        <strong className="text-[#702B38] block font-serif mb-1">
                          Pilar Tata Kelola &amp; Fungsi Manajerial Strategis:
                        </strong>
                        <div className="space-y-1.5">
                          {ceo.governancePillars.map((gov, gIdx) => (
                            <div key={gIdx} className="bg-white p-2.5 rounded border border-[#E9DCC3]">
                              <span className="font-bold text-[#B58A3A] block">
                                {gov.pillar}
                              </span>
                              <p className="text-gray-700 mt-0.5">{gov.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        <div className="bg-white p-2.5 rounded border border-[#E9DCC3]">
                          <strong className="text-[#702B38] block mb-1">Key Performance Indicators (KPI):</strong>
                          <ul className="list-disc list-inside text-gray-600 space-y-0.5">
                            {ceo.kpis.map((kpi, kIdx) => (
                              <li key={kIdx}>{kpi}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="bg-white p-2.5 rounded border border-[#E9DCC3]">
                          <strong className="text-[#702B38] block mb-1">Kompetensi Inti Kepemimpinan:</strong>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {ceo.competencies.map((comp, compIdx) => (
                              <span
                                key={compIdx}
                                className="text-[10px] bg-[#FAF6EE] text-[#702B38] border border-[#B58A3A]/40 px-2 py-0.5 rounded"
                              >
                                {comp}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* HIERARCHY CONNECTOR ARROW */}
          <div className="flex flex-col items-center justify-center space-y-1 text-center">
            <div className="w-0.5 h-8 bg-[#B58A3A]" />
            <div className="px-4 py-1 bg-white border border-[#B58A3A] rounded-full text-[11px] font-bold text-[#702B38] uppercase tracking-wider shadow-2xs">
              Pendelegasian Strategis &amp; Koordinasi Lintas Divisi (Functional Heads)
            </div>
            <div className="w-0.5 h-8 bg-[#B58A3A]" />
          </div>

          {/* 2. THREE FUNCTIONAL HEADS (FINANCE, OPERATIONS, MARKETING) */}
          <div className="space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#B58A3A]">
                Divisi Manajemen Fungsional
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                Tiga Pilar Operasional &amp; Pertumbuhan LUNIA
              </h3>
              <p className="text-xs text-[#5B4035]">
                Tiap divisi dipimpin oleh kepala bagian berdedikasi yang mengeksekusi visi CEO secara profesional dan sinergis.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {functionalHeads.map((member) => {
                const isExpanded = expandedMemberId === member.id;
                return (
                  <div
                    key={member.id}
                    className="bg-white rounded-sm border border-[#E9DCC3] shadow-xs hover:border-[#B58A3A] transition-all flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      {/* Division Tag */}
                      <div className="bg-[#FAF6EE] px-4 py-2 border-b border-[#E9DCC3] flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#702B38]">
                          {member.id === 'syamil' ? 'Keuangan & Akuntansi' : member.id === 'rizki' ? 'Operasional Klinik' : 'Pemasaran & Relasi'}
                        </span>
                        <span className="text-[10px] font-mono text-[#B58A3A] font-bold">
                          {member.id === 'syamil' ? 'Divisi 01' : member.id === 'rizki' ? 'Divisi 02' : 'Divisi 03'}
                        </span>
                      </div>

                      {/* Member Portrait */}
                      <div className="p-5 flex flex-col items-center text-center">
                        <div className="relative w-44 aspect-3/4 rounded-sm overflow-hidden border-2 border-[#E9DCC3] shadow-sm bg-[#FAF6EE] mb-3">
                          <img
                            src={member.photo}
                            alt={member.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/src/assets/images/hero_lunia_spa_1797085729704.jpg';
                            }}
                          />
                        </div>
                        <h4 className="font-serif text-lg font-bold text-[#702B38] leading-tight">
                          {member.name}
                        </h4>
                        <span className="text-[11px] font-semibold text-[#B58A3A] mt-0.5 block">
                          {member.role.split('—')[0].trim()}
                        </span>
                        <span className="text-[10px] text-gray-500 font-mono">
                          LUNIA Wellness Center
                        </span>
                      </div>

                      {/* Quote & Summary */}
                      <div className="px-5 pb-4 space-y-3">
                        <div className="p-3 bg-[#FAF6EE] rounded text-[11px] text-[#5B4035] italic leading-relaxed border-l-2 border-[#B58A3A]">
                          "{member.quote}"
                        </div>
                        <p className="text-xs text-[#5B4035] leading-relaxed">
                          {member.summary}
                        </p>

                        {/* Key Responsibilities */}
                        <div className="space-y-1.5 pt-2 border-t border-[#E9DCC3]">
                          <strong className="text-[11px] font-bold uppercase tracking-wider text-[#702B38] block">
                            Tugas &amp; Tanggung Jawab:
                          </strong>
                          <ul className="space-y-1 text-[11px] text-[#5B4035]">
                            {member.responsibilities.slice(0, 3).map((r, rIdx) => (
                              <li key={rIdx} className="flex items-start gap-1.5">
                                <CheckCircle2 className="w-3 h-3 text-[#B58A3A] shrink-0 mt-0.5" />
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Expandable Footer Button */}
                    <div className="p-4 bg-[#FAF6EE] border-t border-[#E9DCC3] space-y-2">
                      <button
                        onClick={() => setExpandedMemberId(isExpanded ? null : member.id)}
                        className="w-full py-1.5 bg-white border border-[#B58A3A] text-[#702B38] text-[11px] font-bold rounded-xs hover:bg-[#702B38] hover:text-white transition-colors cursor-pointer flex items-center justify-center gap-1"
                      >
                        <span>{isExpanded ? 'Tutup Rincian' : 'Lihat Detail Tugas & Tata Kelola Divisi'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>

                      {/* Expandable Content for Functional Heads */}
                      {isExpanded && (
                        <div className="pt-2 space-y-2.5 text-[11px] animate-fadeIn">
                          {/* All Responsibilities */}
                          <div className="bg-white p-2.5 rounded border border-[#E9DCC3] space-y-1">
                            <strong className="text-[#702B38] block">Seluruh Cakupan Tanggung Jawab:</strong>
                            <ul className="space-y-1 text-gray-700">
                              {member.responsibilities.map((allR, allIdx) => (
                                <li key={allIdx} className="flex items-start gap-1.5">
                                  <span className="text-[#B58A3A] font-bold">&bull;</span>
                                  <span>{allR}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Governance Pillars */}
                          <div className="bg-white p-2.5 rounded border border-[#E9DCC3] space-y-1.5">
                            <strong className="text-[#702B38] block flex items-center gap-1">
                              <ShieldCheck className="w-3.5 h-3.5 text-[#B58A3A]" />
                              <span>Pilar Tata Kelola &amp; Fungsi Divisi:</span>
                            </strong>
                            {member.governancePillars.map((gov, gIdx) => (
                              <div key={gIdx} className="text-gray-700 border-t border-gray-100 pt-1">
                                <span className="font-bold text-[#B58A3A]">
                                  {gov.pillar}
                                </span>
                                <p className="text-[10px] text-gray-600 mt-0.5">{gov.description}</p>
                              </div>
                            ))}
                          </div>

                          {/* KPIs */}
                          <div className="bg-white p-2.5 rounded border border-[#E9DCC3]">
                            <strong className="text-[#702B38] block mb-1">Target Kinerja (KPI):</strong>
                            <ul className="list-disc list-inside text-gray-600 space-y-0.5">
                              {member.kpis.map((kpi, kIdx) => (
                                <li key={kIdx}>{kpi}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. DIAGRAM ALUR KOORDINASI & SINERGI KEPEMIMPINAN */}
          <div className="bg-white p-6 sm:p-10 rounded-sm border border-[#E9DCC3] shadow-xs space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E9DCC3] pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B58A3A] block">
                  Sinergi Kerja &amp; Tata Kelola Lintas Divisi
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                  Diagram Alur Koordinasi Antar Bagian
                </h3>
                <p className="text-xs text-[#5B4035] mt-1">
                  Bagaimana CEO mengarahkan strategi jangka panjang dan mendelegasikan eksekusi harian kepada divisi Keuangan, Operasional, dan Pemasaran.
                </p>
              </div>

              {/* View toggle */}
              <div className="flex items-center gap-1 bg-[#FAF6EE] p-1 rounded border border-[#E9DCC3] shrink-0">
                <button
                  onClick={() => setCoordinationView('flow')}
                  className={`px-3 py-1 text-xs font-semibold rounded-xs transition-colors cursor-pointer ${
                    coordinationView === 'flow' ? 'bg-[#702B38] text-white shadow-xs' : 'text-[#5B4035] hover:text-[#702B38]'
                  }`}
                >
                  Bagan Alur (Flow)
                </button>
                <button
                  onClick={() => setCoordinationView('matrix')}
                  className={`px-3 py-1 text-xs font-semibold rounded-xs transition-colors cursor-pointer ${
                    coordinationView === 'matrix' ? 'bg-[#702B38] text-white shadow-xs' : 'text-[#5B4035] hover:text-[#702B38]'
                  }`}
                >
                  Matriks Sinergi
                </button>
              </div>
            </div>

            {coordinationView === 'flow' ? (
              /* Visual Flow Diagram */
              <div className="space-y-6">
                {/* Level 1: CEO Directive */}
                <div className="max-w-md mx-auto p-4 bg-[#702B38] text-white rounded text-center shadow-md space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#B58A3A]">
                    Langkah 1: Perumusan Visi &amp; Arah Kebijakan Strategis
                  </span>
                  <h4 className="font-serif text-base font-bold text-white">
                    Widya Almaida (CEO / Founder)
                  </h4>
                  <p className="text-[11px] text-[#E9DCC3] leading-tight">
                    Menetapkan sasaran kuartalan, kebijakan harga etis, komitmen keberlanjutan tradisi Nusantara, dan standar mutu tertinggi.
                  </p>
                </div>

                {/* Arrow down with 3 branches */}
                <div className="flex justify-center items-center">
                  <div className="flex flex-col items-center">
                    <ArrowDown className="w-5 h-5 text-[#B58A3A]" />
                    <span className="text-[10px] font-mono text-gray-500 bg-[#FAF6EE] px-2 py-0.5 rounded border border-[#E9DCC3]">
                      Delegasi Wewenang &amp; Alokasi Sumber Daya
                    </span>
                  </div>
                </div>

                {/* Level 2: Three Functional Departments Horizontal Coordination */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Finance Box */}
                  <div className="p-4 bg-[#FAF6EE] rounded border-2 border-[#E9DCC3] space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded bg-[#702B38] text-white flex items-center justify-center shrink-0">
                        <DollarSign className="w-4 h-4 text-[#B58A3A]" />
                      </div>
                      <div>
                        <strong className="text-xs font-serif text-[#702B38] block">M. Syamil Sastrawiguna</strong>
                        <span className="text-[10px] text-gray-500">Finance &amp; Budgeting</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-700 leading-snug">
                      Menyetujui plafon anggaran promosi Marketing dan menjamin pendanaan pasokan bahan herbal serta ranjang spa Operations.
                    </p>
                    <div className="text-[10px] bg-white p-2 rounded border border-[#E9DCC3] text-[#5B4035]">
                      <strong>Sinergi:</strong> Menjaga cash flow stabil saat promosi diskon musiman diluncurkan.
                    </div>
                  </div>

                  {/* Operations Box */}
                  <div className="p-4 bg-[#FAF6EE] rounded border-2 border-[#E9DCC3] space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded bg-[#702B38] text-white flex items-center justify-center shrink-0">
                        <Settings className="w-4 h-4 text-[#B58A3A]" />
                      </div>
                      <div>
                        <strong className="text-xs font-serif text-[#702B38] block">Rizki Akbar Ramadhan</strong>
                        <span className="text-[10px] text-gray-500">Operations &amp; Service</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-700 leading-snug">
                      Mengeksekusi reservasi yang masuk, mengatur jadwal terapis, dan memberikan feedback kapasitas riil kamar kepada Marketing.
                    </p>
                    <div className="text-[10px] bg-white p-2 rounded border border-[#E9DCC3] text-[#5B4035]">
                      <strong>Sinergi:</strong> Memastikan kapasitas klinik mampu menampung lonjakan pesanan dari promosi.
                    </div>
                  </div>

                  {/* Marketing Box */}
                  <div className="p-4 bg-[#FAF6EE] rounded border-2 border-[#E9DCC3] space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded bg-[#702B38] text-white flex items-center justify-center shrink-0">
                        <Megaphone className="w-4 h-4 text-[#B58A3A]" />
                      </div>
                      <div>
                        <strong className="text-xs font-serif text-[#702B38] block">Suci Amalia</strong>
                        <span className="text-[10px] text-gray-500">Marketing &amp; Relations</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-700 leading-snug">
                      Mendorong reservasi online, mengedukasi khalayak melalui LUNIA Journal, dan menyalurkan data umpan balik klien ke Operations.
                    </p>
                    <div className="text-[10px] bg-white p-2 rounded border border-[#E9DCC3] text-[#5B4035]">
                      <strong>Sinergi:</strong> Menghasilkan proyeksi pendapatan yang dapat diukur oleh bagian Finance.
                    </div>
                  </div>
                </div>

                {/* Level 3: Bottom-up feedback loop (Controlling) */}
                <div className="p-4 bg-white rounded border border-[#B58A3A] text-center space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B58A3A] block">
                    Langkah 3: Siklus Evaluasi &amp; Pengendalian Kinerja Mingguan (Weekly Executive Standup)
                  </span>
                  <p className="text-xs text-[#5B4035] max-w-2xl mx-auto">
                    Setiap awal pekan, CEO memimpin rapat koordinasi direksi untuk mengevaluasi data aktual: realisasi anggaran dan arus kas (Syamil), laporan kelancaran reservasi &amp; sanitasi (Rizki), serta performa kampanye dan retensi klien (Suci). Penyesuaian taktis langsung diputuskan secara kolaboratif demi menjaga standar tertinggi suaka wellness.
                  </p>
                </div>
              </div>
            ) : (
              /* Matrix Sinergi View */
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#FAF6EE] text-[#702B38] border-b border-[#E9DCC3]">
                      <th className="p-3 font-serif font-bold">Divisi</th>
                      <th className="p-3 font-serif font-bold">Kolaborasi dengan Finance</th>
                      <th className="p-3 font-serif font-bold">Kolaborasi dengan Operations</th>
                      <th className="p-3 font-serif font-bold">Kolaborasi dengan Marketing</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9DCC3] text-gray-700">
                    <tr>
                      <td className="p-3 font-bold text-[#702B38] bg-[#FAF6EE]/50">
                        CEO (Widya Almaida)
                      </td>
                      <td className="p-3">
                        Persetujuan CAPEX ekspansi, target profit margin, dan audit tahunan.
                      </td>
                      <td className="p-3">
                        Penetapan standar etika layanan, protokol keselamatan medis, dan filosofi keraton.
                      </td>
                      <td className="p-3">
                        Persetujuan narasi brand, penunjukan duta/influencer wellness, dan posisi pasar.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-[#702B38] bg-[#FAF6EE]/50">
                        Finance (M. Syamil S.)
                      </td>
                      <td className="p-3 text-gray-400 italic">—</td>
                      <td className="p-3">
                        Pencairan dana stok bahan baku herbal, pembayaran insentif terapis, dan biaya pemeliharaan alat.
                      </td>
                      <td className="p-3">
                        Penetapan budget iklan, perhitungan elastisitas diskon voucher, dan analisis ROI kampanye.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-[#702B38] bg-[#FAF6EE]/50">
                        Operations (Rizki Akbar R.)
                      </td>
                      <td className="p-3">
                        Laporan inventaris bulanan, bukti belanja logistik, dan data utilisasi kamar perawatan.
                      </td>
                      <td className="p-3 text-gray-400 italic">—</td>
                      <td className="p-3">
                        Sinkronisasi slot jadwal kosong untuk promo 'Happy Hour' dan laporan preferensi tindakan klien.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-[#702B38] bg-[#FAF6EE]/50">
                        Marketing (Suci Amalia)
                      </td>
                      <td className="p-3">
                        Proyeksi omzet penjualan produk skincare e-commerce dan tingkat pemanfaatan voucher promo.
                      </td>
                      <td className="p-3">
                        Pemberitahuan lonjakan reservasi dari event promosi agar Operations menyiapkan shift terapis tambahan.
                      </td>
                      <td className="p-3 text-gray-400 italic">—</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Komitmen Tata Kelola & Mutu Layanan LUNIA */}
          <div className="bg-gradient-to-r from-[#702B38] to-[#5B4035] text-white p-6 sm:p-8 rounded-sm shadow-md space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#B58A3A] block">
                  Komitmen Integritas &amp; Mutu Layanan
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#F7F0DE]">
                  Tata Kelola Profesional untuk Suaka Wellness Berkelanjutan
                </h3>
                <p className="text-xs text-[#E9DCC3] leading-relaxed">
                  Setiap keputusan di LUNIA digerakkan oleh perpaduan antara perencanaan bisnis presisi, kepemimpinan transformasional yang memanusiakan karyawan, akuntabilitas finansial transparan, serta kepedulian mendalam terhadap pelestarian tradisi rempah alami Nusantara.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <button
                  onClick={() => openBookingModal()}
                  className="px-5 py-2.5 bg-[#B58A3A] hover:bg-[#976F28] text-white text-xs font-bold rounded-xs transition-colors cursor-pointer shadow-sm flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Reservasi Treatment</span>
                </button>
                <button
                  onClick={() => navigateTo('consultation')}
                  className="px-5 py-2.5 bg-white hover:bg-[#FAF6EE] text-[#702B38] text-xs font-bold rounded-xs transition-colors cursor-pointer shadow-sm flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#702B38]" />
                  <span>Konsultasi Kulit Privat</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Konsumen */}
      <section className="bg-[#FAF6EE] py-16 border-y border-[#E9DCC3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A3A]">
              Untuk Siapa Kami Hadir
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#702B38]">
              Target Konsumen LUNIA
            </h2>
            <p className="text-sm text-[#5B4035]">
              Kami melayani perempuan dan laki-laki dari beragam latar belakang dengan pendekatan inklusif dan solutif.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {targetAudiences.map((aud, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-sm border border-[#E9DCC3] space-y-2.5 shadow-2xs"
              >
                <span className="text-xs font-mono font-bold text-[#B58A3A]">
                  0{idx + 1}.
                </span>
                <h4 className="font-serif text-base font-bold text-[#702B38]">
                  {aud.group}
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {aud.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="font-serif text-3xl font-bold text-[#702B38]">
          Jadilah Bagian dari Perjalanan Ketenangan LUNIA
        </h2>
        <p className="text-sm text-[#5B4035] max-w-xl mx-auto leading-relaxed">
          Temukan kembali keharmonisan perawatan kulit yang memuliakan tradisi leluhur bersama tenaga ahli profesional kami.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <button
            onClick={() => openBookingModal()}
            className="px-8 py-3 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-bold tracking-widest uppercase rounded-sm shadow-md transition-colors cursor-pointer flex items-center gap-2"
          >
            <Calendar className="w-4 h-4 text-[#B58A3A]" />
            <span>Pesan Kunjungan</span>
          </button>
          <button
            onClick={() => navigateTo('treatments')}
            className="px-8 py-3 bg-white border border-[#B58A3A] text-[#5B4035] text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-[#F7F0DE] transition-colors cursor-pointer"
          >
            Lihat Katalog Treatment
          </button>
        </div>
      </section>
    </div>
  );
};
