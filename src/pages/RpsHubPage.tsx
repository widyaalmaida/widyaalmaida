import React, { useState } from 'react';
import { useLunia } from '../context/LuniaContext';
import {
  GraduationCap,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Search,
  CheckCircle2,
  TrendingUp,
  Sliders,
  DollarSign,
  ShieldCheck,
  Users,
  Compass,
  PieChart,
  ArrowRight,
  Layers,
  Scale,
  Award,
  Globe2,
  HeartHandshake,
  Cpu,
  Calculator,
  Building,
  Target,
  Sparkles,
  BarChart3,
  Calendar,
  AlertTriangle,
  Lock,
  Download,
  Printer
} from 'lucide-react';

export const RpsHubPage: React.FC = () => {
  const { navigateTo, openBookingModal } = useLunia();

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedModules, setExpandedModules] = useState<number[]>([1, 2, 6, 7]); // Default expand modules 1, 2, 6, and 7
  const [viewMode, setViewMode] = useState<'accordion' | 'tabs'>('accordion');
  const [selectedTabModule, setSelectedTabModule] = useState<number>(1);

  // Interactive Simulator for Module 2 (Supply & Demand)
  const [simulatedPrice, setSimulatedPrice] = useState<number>(250000);

  // Interactive Simulator for Module 14 (50/30/20 Personal Finance)
  const [monthlyIncomeInput, setMonthlyIncomeInput] = useState<number>(8500000);

  // Toggle expand for accordion
  const toggleModule = (modId: number) => {
    setExpandedModules(prev =>
      prev.includes(modId) ? prev.filter(id => id !== modId) : [...prev, modId]
    );
  };

  const expandAll = () => {
    setExpandedModules(Array.from({ length: 14 }, (_, i) => i + 1));
  };

  const collapseAll = () => {
    setExpandedModules([]);
  };

  // Demand-Supply formula calculation for Module 2
  // Baseline: At Rp 250.000, demand is 450 reservations.
  // Elasticity: For every +Rp 10.000 price increase, demand drops by 20 reservations.
  const calculatedDemand = Math.max(
    50,
    Math.round(450 - ((simulatedPrice - 250000) / 10000) * 20)
  );
  const calculatedRevenue = calculatedDemand * simulatedPrice;

  // 50/30/20 calculation for Module 14
  const needsAmount = Math.round(monthlyIncomeInput * 0.5);
  const wantsAmount = Math.round(monthlyIncomeInput * 0.3);
  const savingsAmount = Math.round(monthlyIncomeInput * 0.2);
  const emergencyFundTarget = needsAmount * 6;

  const categories = [
    { id: 'all', label: 'Semua 14 Modul' },
    { id: 'env-econ', label: '1-3. Lingkungan & Pasar Global', modules: [1, 2, 3] },
    { id: 'ethics-mgmt', label: '4-7. Etika, Hukum & Kepemimpinan', modules: [4, 5, 6, 7] },
    { id: 'hr-marketing', label: '8-10. SDM & Strategi Pemasaran', modules: [8, 9, 10] },
    { id: 'it-finance', label: '11-14. TI, Akuntansi & Finansial', modules: [11, 12, 13, 14] }
  ];

  const modulesMeta = [
    { id: 1, title: 'Lingkungan Bisnis Digital yang Dinamis', sub: 'Business Profile, Value & SWOT Digital' },
    { id: 2, title: 'Bagaimana Ekonomi Mempengaruhi Bisnis Digital', sub: 'Mikro-Makro, Hukum Permintaan & Sistem Ekonomi' },
    { id: 3, title: 'Bisnis Digital di Tingkat Pasar Global', sub: 'Keunggulan Absolut-Komparatif, Ekspor & Hambatan' },
    { id: 4, title: 'Perilaku Etis dan Tanggung Jawab Sosial', sub: 'Kode Etik, Stakeholders, CSR & Integrasi SDGs' },
    { id: 5, title: 'Kewirausahaan untuk Memulai Bisnis Kecil', sub: 'Tahapan Pendirian Usaha & Legalitas PT' },
    { id: 6, title: 'Manajemen: Fungsi dan Gaya', sub: 'Visi-Misi, Fungsi POAC & Struktur Organisasi' },
    { id: 7, title: 'Kepemimpinan dan Motivasi', sub: 'Transformational Leadership, Maslow & Herzberg' },
    { id: 8, title: 'Manajemen Sumber Daya Manusia', sub: '5 Siklus MSDM, Kompensasi & Tantangan Gig Economy' },
    { id: 9, title: 'Pemasaran dalam Konteks Product dan Price', sub: 'Katalog 4P, Segmentasi Pasar & Siklus Hidup Produk' },
    { id: 10, title: 'Pemasaran dalam Konteks Place dan Promotion', sub: 'Omnichannel Distribusi, Reservasi & Bauran Promosi' },
    { id: 11, title: 'Penerapan Teknologi Informasi dalam Bisnis', sub: 'Arsitektur TI, Dashboard Operasional & Mitigasi Risiko' },
    { id: 12, title: 'Memahami Informasi Finansial dan Peran Akuntansi', sub: 'Siklus Akuntansi, Jurnal Umum, Laba Rugi & Neraca' },
    { id: 13, title: 'Mengelola Keuangan dan Peran Institusi Keuangan', sub: 'CAPEX, OPEX, Break-Even Point (BEP) & KUR Bank' },
    { id: 14, title: 'Manajemen Keuangan Personal', sub: 'Pemisahan Rekening Bisnis-Owner & Metode 50/30/20' }
  ];

  const filteredModules = modulesMeta.filter(m => {
    const matchSearch =
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.sub.toLowerCase().includes(searchQuery.toLowerCase()) ||
      `modul ${m.id}`.includes(searchQuery.toLowerCase());

    const activeCatObj = categories.find(c => c.id === activeCategory);
    const matchCategory =
      activeCategory === 'all' || (activeCatObj?.modules && activeCatObj.modules.includes(m.id));

    return matchSearch && matchCategory;
  });

  return (
    <div className="space-y-12 pb-24">
      {/* Top Academic Banner */}
      <section className="bg-gradient-to-b from-[#702B38] to-[#5B4035] text-[#F7F0DE] py-14 relative overflow-hidden border-b-2 border-[#B58A3A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#B58A3A]/30 border border-[#B58A3A]/60 rounded-full text-xs font-semibold uppercase tracking-[0.2em] text-[#F7F0DE] backdrop-blur-xs">
                <GraduationCap className="w-4 h-4 text-[#B58A3A]" />
                <span>UAS Pengantar Bisnis &bull; Kurikulum RPS UNJ</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FAF6EE] leading-tight">
                Business &amp; RPS Learning Hub
              </h1>

              <p className="text-sm sm:text-base text-[#E9DCC3] max-w-3xl leading-relaxed">
                Kajian komprehensif 14 modul materi Rencana Pembelajaran Semester (RPS) Pengantar Bisnis Universitas Negeri Jakarta yang diimplementasikan secara empiris pada entitas bisnis riil <strong>LUNIA Face, Body &amp; Wellness Center</strong>.
              </p>
            </div>

            <div className="bg-[#FAF6EE]/10 backdrop-blur-md p-5 rounded-sm border border-[#B58A3A]/40 text-xs space-y-2 shrink-0 max-w-xs">
              <span className="font-serif font-bold text-[#FAF6EE] block text-sm border-b border-[#B58A3A]/30 pb-1.5">
                Identitas Akademik Kasus
              </span>
              <p className="flex justify-between text-[#E9DCC3]">
                <span>Institusi:</span>
                <strong className="text-white">Universitas Negeri Jakarta</strong>
              </p>
              <p className="flex justify-between text-[#E9DCC3]">
                <span>Mata Kuliah:</span>
                <strong className="text-white">Pengantar Bisnis</strong>
              </p>
              <p className="flex justify-between text-[#E9DCC3]">
                <span>Entitas Usaha:</span>
                <strong className="text-[#B58A3A]">LUNIA Wellness Center</strong>
              </p>
              <p className="flex justify-between text-[#E9DCC3]">
                <span>Total Modul:</span>
                <strong className="text-emerald-300 font-mono">14 Modul Lengkap</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Control Strip: Search, Categories, Mode switch */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-5 rounded-sm border border-[#E9DCC3] shadow-xs space-y-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Category tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 w-full lg:w-auto no-scrollbar">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#702B38] text-white shadow-xs'
                      : 'bg-[#FAF6EE] text-[#5B4035] hover:bg-[#E9DCC3]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* View Mode & Expand/Collapse */}
            <div className="flex items-center gap-2 w-full lg:w-auto justify-between lg:justify-end text-xs">
              <div className="flex items-center border border-[#E9DCC3] rounded bg-[#FAF6EE] p-0.5">
                <button
                  onClick={() => setViewMode('accordion')}
                  className={`px-3 py-1 font-semibold rounded-xs transition-colors cursor-pointer ${
                    viewMode === 'accordion' ? 'bg-[#702B38] text-white' : 'text-[#5B4035]'
                  }`}
                >
                  Accordion View
                </button>
                <button
                  onClick={() => setViewMode('tabs')}
                  className={`px-3 py-1 font-semibold rounded-xs transition-colors cursor-pointer ${
                    viewMode === 'tabs' ? 'bg-[#702B38] text-white' : 'text-[#5B4035]'
                  }`}
                >
                  Tabbed View
                </button>
              </div>

              {viewMode === 'accordion' && (
                <div className="flex gap-1.5">
                  <button
                    onClick={expandAll}
                    className="px-2.5 py-1 text-[11px] font-semibold text-[#702B38] border border-[#702B38] rounded-xs hover:bg-[#FAF6EE] cursor-pointer"
                  >
                    Buka Semua
                  </button>
                  <button
                    onClick={collapseAll}
                    className="px-2.5 py-1 text-[11px] font-semibold text-gray-500 border border-gray-300 rounded-xs hover:bg-gray-50 cursor-pointer"
                  >
                    Tutup Semua
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Cari konsep materi RPS (cth: SWOT, POAC, Maslow, Akuntansi, CAPEX, 50/30/20, SDGs)..."
              className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded-xs pl-9 pr-4 py-2 text-xs text-[#5B4035] focus:outline-hidden"
            />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* TABS MODE */}
        {viewMode === 'tabs' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Tab List */}
            <div className="lg:col-span-4 space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block px-2">
                Daftar Modul RPS (1-14)
              </span>
              <div className="space-y-1 max-h-[800px] overflow-y-auto pr-1">
                {filteredModules.map(m => {
                  const isSelected = selectedTabModule === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => setSelectedTabModule(m.id)}
                      className={`w-full p-3 rounded text-left transition-all cursor-pointer border ${
                        isSelected
                          ? 'bg-[#702B38] text-white border-[#702B38] shadow-xs'
                          : 'bg-white text-[#5B4035] border-[#E9DCC3] hover:bg-[#FAF6EE]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-mono text-xs font-bold px-1.5 py-0.5 rounded ${
                            isSelected ? 'bg-[#B58A3A] text-white' : 'bg-[#FAF6EE] text-[#702B38]'
                          }`}
                        >
                          M{m.id}
                        </span>
                        <strong className="text-xs font-serif font-bold truncate block">
                          {m.title}
                        </strong>
                      </div>
                      <span
                        className={`text-[10px] block mt-1 truncate ${
                          isSelected ? 'text-[#E9DCC3]' : 'text-gray-500'
                        }`}
                      >
                        {m.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Tab Content Viewer */}
            <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-sm border border-[#E9DCC3] shadow-xs">
              {renderModuleContent(selectedTabModule)}
            </div>
          </div>
        ) : (
          /* ACCORDION MODE */
          <div className="space-y-5">
            {filteredModules.map(m => {
              const isExpanded = expandedModules.includes(m.id);
              return (
                <div
                  key={m.id}
                  id={`module-${m.id}`}
                  className="bg-white rounded-sm border border-[#E9DCC3] shadow-xs overflow-hidden transition-all"
                >
                  {/* Module Header Trigger */}
                  <button
                    onClick={() => toggleModule(m.id)}
                    className={`w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors ${
                      isExpanded ? 'bg-[#FAF6EE] border-b border-[#E9DCC3]' : 'hover:bg-[#FAF6EE]/50'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="w-9 h-9 rounded bg-[#702B38] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 border border-[#B58A3A]">
                        {m.id < 10 ? `0${m.id}` : m.id}
                      </span>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#B58A3A] block">
                          Modul {m.id} RPS UNJ
                        </span>
                        <h3 className="font-serif text-lg font-bold text-[#702B38]">
                          {m.title}
                        </h3>
                        <span className="text-xs text-gray-500 block mt-0.5">
                          {m.sub}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#B58A3A] font-semibold hidden sm:inline">
                        {isExpanded ? 'Tutup Materi' : 'Buka Materi'}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-[#702B38]" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#702B38]" />
                      )}
                    </div>
                  </button>

                  {/* Module Content Body */}
                  {isExpanded && (
                    <div className="p-6 sm:p-8 space-y-6 text-xs text-[#5B4035] leading-relaxed animate-fadeIn">
                      {renderModuleContent(m.id)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Action: Book Experience or Consult from Academic Hub */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-[#702B38] text-[#F7F0DE] p-6 sm:p-8 rounded-sm border border-[#B58A3A] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-xl font-bold text-white">
              Tertarik Melihat Sistem Bisnis LUNIA Beroperasi Secara Nyata?
            </h4>
            <p className="text-xs text-[#E9DCC3]">
              Jelajahi alur reservasi terpadu, analizer kulit virtual, dan katalog e-commerce yang telah diterapkan pada aplikasi ini.
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => openBookingModal()}
              className="px-5 py-2.5 bg-[#B58A3A] hover:bg-[#C9A050] text-[#5B4035] text-xs font-bold tracking-wider uppercase rounded-xs transition-colors cursor-pointer"
            >
              Simulasi Booking
            </button>
            <button
              onClick={() => navigateTo('consultation')}
              className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/30 text-xs font-semibold rounded-xs transition-colors cursor-pointer"
            >
              Tes Virtual Skin
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  // Helper renderer function for each of the 14 Modules
  function renderModuleContent(modId: number) {
    switch (modId) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="border-b border-[#E9DCC3] pb-3">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A] tracking-wider block">
                MODUL 1 &bull; Business Profile &amp; Digital Environment
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                1. Lingkungan Bisnis Digital yang Dinamis
              </h3>
            </div>

            {/* Business Profile Table */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2">
                <span className="text-[10px] uppercase font-bold text-gray-500 block">Identitas Bisnis</span>
                <p><strong>Nama Usaha:</strong> LUNIA Face &amp; Body Wellness Center</p>
                <p><strong>Tagline:</strong> <em>"Suaka Kecantikan Alami untuk Jiwa dan Raga"</em></p>
                <p><strong>Kategori:</strong> Face &amp; Body Beauty and Wellness Center (Health &amp; Wellness)</p>
              </div>

              <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2">
                <span className="text-[10px] uppercase font-bold text-gray-500 block">Produk &amp; Layanan Inti</span>
                <p><strong>Layanan Treatment:</strong> Facial Treatment Organik, Traditional Lulur, Body Massage &amp; Aromaterapi, Flower Bath.</p>
                <p><strong>Produk Retail:</strong> Botanical Skincare &amp; Herbal Wellness Essentials (Cleanser, Serum, Lulur, Scrub).</p>
              </div>
            </div>

            {/* Target Market & Customer Value */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#702B38] block">Target Pasar (Target Market)</span>
                <p className="text-gray-700 leading-relaxed">
                  Wanita &amp; pria urban usia 20–45 tahun yang memprioritaskan <em>self-care</em> sadar, kesehatan kulit natural, bebas bahan kimia keras, serta mencari pengalaman relaksasi holistik di tengah padatnya ritme kerja perkotaan.
                </p>
              </div>

              <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#702B38] block">Nilai Pelanggan (Customer Value)</span>
                <p className="text-gray-700 leading-relaxed">
                  Layanan wellness personal berbasis bahan alami bersertifikat, terapis berlisensi CIBTAC, kenyamanan ruang privat (sanctuary), serta kemudahan reservasi digital nir-antre (Virtual Skin Analysis &amp; Online Booking Cloud).
                </p>
              </div>
            </div>

            {/* Organizational Evolution Timeline */}
            <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-3">
              <span className="text-[10px] uppercase font-bold text-[#702B38] block">Evolusi Organisasi LUNIA</span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="bg-white p-3 rounded border border-[#E9DCC3]">
                  <strong className="text-[#B58A3A] block">Fase 1 (2022)</strong>
                  <p className="font-semibold text-[#5B4035]">Home-Care Service</p>
                  <p className="text-gray-500 text-[11px] mt-1">Layanan terapis panggilan privat ke rumah klien di kawasan Jakarta Selatan.</p>
                </div>
                <div className="bg-white p-3 rounded border border-[#E9DCC3]">
                  <strong className="text-[#702B38] block">Fase 2 (2024 - Sekarang)</strong>
                  <p className="font-semibold text-[#5B4035]">Boutique Wellness Clinic</p>
                  <p className="text-gray-500 text-[11px] mt-1">Gerai fisik sanctuary di Senopati dengan ekosistem reservasi web &amp; toko online.</p>
                </div>
                <div className="bg-white p-3 rounded border border-[#E9DCC3]">
                  <strong className="text-emerald-700 block">Fase 3 (Masa Depan)</strong>
                  <p className="font-semibold text-[#5B4035]">Omnichannel Ecosystem</p>
                  <p className="text-gray-500 text-[11px] mt-1">Ekspansi jaringan klinik satelit, aplikasi mobile loyalitas, dan ekspor produk botani ke ASEAN.</p>
                </div>
              </div>
            </div>

            {/* Interactive SWOT Matrix */}
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-base text-[#702B38]">
                Analisis SWOT Lingkungan Bisnis Digital LUNIA
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-4 bg-emerald-50 rounded border border-emerald-200 space-y-1.5">
                  <span className="font-bold text-emerald-800 uppercase tracking-wider block">Strengths (Kekuatan)</span>
                  <ul className="list-disc list-inside space-y-1 text-emerald-950">
                    <li>Konsep alami/botanikal khas Nusantara yang autentik dan tersertifikasi.</li>
                    <li>Platform booking digital terintegrasi cloud mencegah antrean fisik.</li>
                    <li>Personalisasi regimen treatment berbasis Virtual Skin Analysis.</li>
                  </ul>
                </div>

                <div className="p-4 bg-amber-50 rounded border border-amber-200 space-y-1.5">
                  <span className="font-bold text-amber-800 uppercase tracking-wider block">Weaknesses (Kelemahan)</span>
                  <ul className="list-disc list-inside space-y-1 text-amber-950">
                    <li>Ketergantungan tinggi pada kehadiran fisik klien untuk layanan treatment spa.</li>
                    <li>Biaya operasional perekrutan terapis berlisensi resmi relatif tinggi.</li>
                    <li>Kapasitas kamar terbatas (maks. 18-20 sesi reservasi per hari per gerai).</li>
                  </ul>
                </div>

                <div className="p-4 bg-blue-50 rounded border border-blue-200 space-y-1.5">
                  <span className="font-bold text-blue-800 uppercase tracking-wider block">Opportunities (Peluang)</span>
                  <ul className="list-disc list-inside space-y-1 text-blue-950">
                    <li>Pertumbuhan pesat tren <em>digital wellness</em> dan kesadaran kesehatan mental/tubuh.</li>
                    <li>Penjualan e-commerce produk "Botani Mandiri" tanpa batasan geografis.</li>
                    <li>Membangun komunitas online klien loyal melalui konten edukasi LUNIA Journal.</li>
                  </ul>
                </div>

                <div className="p-4 bg-rose-50 rounded border border-rose-200 space-y-1.5">
                  <span className="font-bold text-rose-800 uppercase tracking-wider block">Threats (Ancaman)</span>
                  <ul className="list-disc list-inside space-y-1 text-rose-950">
                    <li>Kompetisi agresif dari klinik estetika instan bermodal ventura besar.</li>
                    <li>Fluktuasi harga bahan baku rempah dan minyak atsiri organik lokal.</li>
                    <li>Perubahan algoritma iklan digital dan biaya akuisisi pelanggan (CAC) yang meningkat.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="border-b border-[#E9DCC3] pb-3">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A] tracking-wider block">
                MODUL 2 &bull; Economic &amp; Market Analysis
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                2. Bagaimana Ekonomi Mempengaruhi Bisnis Digital
              </h3>
            </div>

            {/* Mikro vs Makro */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2">
                <strong className="text-[#702B38] font-bold block text-sm">Analisis Ekonomi Mikro LUNIA</strong>
                <p className="text-gray-700">
                  Meliputi interaksi langsung LUNIA dengan pemasok petani bahan herbal lokal di Jawa Tengah &amp; Bali, struktur biaya upah terapis tersertifikasi, serta elastisitas harga permintaan konsumen kelas menengah terhadap paket treatment kecantikan.
                </p>
              </div>

              <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2">
                <strong className="text-[#702B38] font-bold block text-sm">Analisis Ekonomi Makro LUNIA</strong>
                <p className="text-gray-700">
                  Dipengaruhi oleh tingkat inflasi nasional yang menaikkan biaya kemasan botol kaca impor, pertumbuhan daya beli kelas menengah urban, suku bunga perbankan untuk kredit investasi (KUR), serta tren pertumbuhan PDB sektor ekonomi kreatif.
                </p>
              </div>
            </div>

            {/* Interactive Demand-Supply Simulator */}
            <div className="bg-[#FAF6EE] p-5 rounded border-2 border-[#B58A3A] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E9DCC3] pb-2">
                <div>
                  <h4 className="font-serif font-bold text-base text-[#702B38] flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-[#B58A3A]" />
                    <span>Simulasi Interaktif Hukum Permintaan &amp; Titik Keseimbangan (Equilibrium)</span>
                  </h4>
                  <p className="text-[11px] text-gray-500">
                    Geser slider harga untuk melihat bagaimana perubahan harga treatment mempengaruhi volume pemesanan bulanan LUNIA.
                  </p>
                </div>
                <span className="text-[10px] bg-[#B58A3A] text-white px-2 py-0.5 rounded font-mono font-bold">
                  SIMULATOR INTERAKTIF
                </span>
              </div>

              {/* Slider Input */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-gray-700">Tentukan Harga Treatment:</span>
                  <span className="font-serif text-lg font-bold text-[#702B38] tabular-nums">
                    Rp {simulatedPrice.toLocaleString('id-ID')}
                  </span>
                </div>
                <input
                  type="range"
                  min="200000"
                  max="400000"
                  step="10000"
                  value={simulatedPrice}
                  onChange={e => setSimulatedPrice(Number(e.target.value))}
                  className="w-full accent-[#702B38] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                  <span>Rp 200.000 (Harga Murah)</span>
                  <span className="font-bold text-[#B58A3A]">Rp 250.000 (Titik Keseimbangan/Equilibrium)</span>
                  <span>Rp 400.000 (Harga Premium)</span>
                </div>
              </div>

              {/* Simulator Output Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                <div className="bg-white p-3 rounded border border-[#E9DCC3] text-center">
                  <span className="text-[10px] text-gray-400 uppercase font-bold block">Estimasi Permintaan</span>
                  <span className="text-xl font-bold font-mono text-[#702B38] tabular-nums">
                    {calculatedDemand} Booking
                  </span>
                  <span className="text-[10px] text-gray-500 block">per bulan</span>
                </div>

                <div className="bg-white p-3 rounded border border-[#E9DCC3] text-center">
                  <span className="text-[10px] text-gray-400 uppercase font-bold block">Estimasi Omzet Kasir</span>
                  <span className="text-xl font-bold font-mono text-[#5B4035] tabular-nums">
                    Rp {calculatedRevenue.toLocaleString('id-ID')}
                  </span>
                  <span className="text-[10px] text-gray-500 block">per bulan</span>
                </div>

                <div className="bg-white p-3 rounded border border-[#E9DCC3] text-center flex flex-col justify-center">
                  <span className="text-[10px] text-gray-400 uppercase font-bold block">Status Pasar</span>
                  <span
                    className={`font-bold text-xs ${
                      simulatedPrice === 250000
                        ? 'text-emerald-700'
                        : simulatedPrice > 250000
                        ? 'text-amber-700'
                        : 'text-blue-700'
                    }`}
                  >
                    {simulatedPrice === 250000
                      ? '✓ Titik Keseimbangan (Equilibrium)'
                      : simulatedPrice > 250000
                      ? 'Kelebihan Kapasitas (Surplus)'
                      : 'Kelebihan Permintaan (Shortage)'}
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-[#5B4035] bg-white p-3 rounded border border-[#E9DCC3]">
                <strong>Analisis Teori:</strong> Sesuai Hukum Permintaan (<em>Law of Demand</em>), ketika harga naik dari Rp250.000 ke Rp350.000, jumlah permintaan menurun dari 450 menjadi 250 reservasi per bulan karena konsumen mencari alternatif atau mengurangi frekuensi perawatan.
              </div>
            </div>

            {/* Sistem Ekonomi */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#702B38] block">Ekonomi Pasar (Market Economy)</span>
                <p className="text-gray-700">
                  LUNIA beroperasi secara bebas dalam menetapkan harga, berinovasi menu treatment, serta bersaing memikat pelanggan berdasarkan kepuasan dan kualitas layanan.
                </p>
              </div>

              <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#702B38] block">Sistem Campuran di Indonesia</span>
                <p className="text-gray-700">
                  Pemerintah melakukan intervensi regulasi untuk melindungi konsumen: sertifikasi BPOM wajib untuk produk skincare, izin operasional klinik kecantikan dari Dinkes, dan standar higienis alat.
                </p>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="border-b border-[#E9DCC3] pb-3">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A] tracking-wider block">
                MODUL 3 &bull; Global Market Strategy
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                3. Bisnis Digital di Tingkat Pasar Global
              </h3>
            </div>

            {/* Absolute vs Comparative Advantage */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#B58A3A] block">Keunggulan Absolut (Absolute Advantage)</span>
                <strong className="text-sm font-serif text-[#702B38] block">Akses Flora Endemik Tropis Indonesia</strong>
                <p className="text-gray-700">
                  LUNIA memiliki akses langsung pada rempah otentik (kunyit temugiring, akar wangi Jawa, minyak atsiri kenanga &amp; cendana) yang tumbuh subur secara alami di Indonesia dan tidak dapat diproduksi secara massal dengan kualitas serupa di negara subtropis.
                </p>
              </div>

              <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#B58A3A] block">Keunggulan Komparatif (Comparative Advantage)</span>
                <strong className="text-sm font-serif text-[#702B38] block">Efisiensi Biaya Produksi Rempah</strong>
                <p className="text-gray-700">
                  Biaya formulasi dan pemrosesan lulur tradisional serta ekstrak herbal di Indonesia memiliki <em>opportunity cost</em> yang jauh lebih rendah dibandingkan jika negara seperti Singapura atau Australia memproduksi bahan herbal tersebut secara mandiri.
                </p>
              </div>
            </div>

            {/* Global Penetration Strategies */}
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-base text-[#702B38]">
                3 Strategi Penetrasi Pasar Global LUNIA
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-1.5">
                  <span className="font-mono text-[#B58A3A] font-bold">01.</span>
                  <strong className="block text-[#5B4035] font-semibold">Cross-Border E-Commerce</strong>
                  <p className="text-gray-600">
                    Menjual lini produk botani (LUNIA Skincare &amp; Lulur Gift Set) melalui Shopee Regional, Lazada Cross-Border, dan toko online resmi LUNIA yang melayani pengiriman internasional ke Singapura, Malaysia, dan Australia.
                  </p>
                </div>

                <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-1.5">
                  <span className="font-mono text-[#B58A3A] font-bold">02.</span>
                  <strong className="block text-[#5B4035] font-semibold">Spa Licensing &amp; B2B Supply</strong>
                  <p className="text-gray-600">
                    Bekerja sama menyediakan pasokan bahan baku lulur dan minyak aromaterapi resmi LUNIA ke resort dan hotel spa internasional di destinasi wisata Asia Tenggara.
                  </p>
                </div>

                <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-1.5">
                  <span className="font-mono text-[#B58A3A] font-bold">03.</span>
                  <strong className="block text-[#5B4035] font-semibold">Global Wellness Influencer PR</strong>
                  <p className="text-gray-600">
                    Menggandeng kreator konten wellness dan mindful beauty mancanegara untuk mempromosikan tradisi perawatan tubuh keraton Indonesia sebagai warisan kecantikan dunia.
                  </p>
                </div>
              </div>
            </div>

            {/* Trade Barriers */}
            <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2 text-xs">
              <strong className="text-[#702B38] font-bold block">Tantangan &amp; Hambatan Perdagangan Internasional:</strong>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="bg-white p-2.5 rounded border border-[#E9DCC3]">
                  <strong>Hambatan Tarif:</strong> Bea masuk kosmetik di negara tujuan ekspor yang meningkatkan harga jual akhir.
                </div>
                <div className="bg-white p-2.5 rounded border border-[#E9DCC3]">
                  <strong>Standar Non-Tarif:</strong> Kepatuhan uji lab bebas zat terlarang (FDA AS / HSA Singapura / ASEAN Cosmetic Directive).
                </div>
                <div className="bg-white p-2.5 rounded border border-[#E9DCC3]">
                  <strong>Sertifikasi Halal &amp; Cruelty-Free:</strong> Kebutuhan sertifikasi internasional untuk menjangkau konsumen muslim global dan pecinta hewan.
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="border-b border-[#E9DCC3] pb-3">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A] tracking-wider block">
                MODUL 4 &bull; Ethics, CSR &amp; Stakeholders
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                4. Perilaku Etis dan Tanggung Jawab Sosial
              </h3>
            </div>

            {/* Kode Etik */}
            <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A] block">Prinsip Kode Etik Bisnis LUNIA</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-white p-3 rounded border border-[#E9DCC3]">
                  <strong className="text-[#702B38] block mb-1">Transparansi Bahan</strong>
                  <p className="text-gray-600">100% bebas merkuri, hidrokuinon, paraben, dan bahan berbahaya tersembunyi. Seluruh komposisi dicantumkan terbuka.</p>
                </div>
                <div className="bg-white p-3 rounded border border-[#E9DCC3]">
                  <strong className="text-[#702B38] block mb-1">Kerahasiaan Medis Klien</strong>
                  <p className="text-gray-600">Hasil diagnosis Virtual Skin Analysis dan rekam jejak kulit klien dilindungi enkripsi dan tidak pernah diperjualbelikan.</p>
                </div>
                <div className="bg-white p-3 rounded border border-[#E9DCC3]">
                  <strong className="text-[#702B38] block mb-1">Keadilan Upah Terapis</strong>
                  <p className="text-gray-600">Terapis menerima gaji di atas UMR + komisi treatment transparan + jaminan BPJS Kesehatan &amp; Ketenagakerjaan.</p>
                </div>
              </div>
            </div>

            {/* Dilema Etika Kasus Riil */}
            <div className="p-4 bg-amber-50 rounded border border-amber-300 space-y-2 text-xs">
              <span className="font-bold text-amber-900 uppercase block flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-700" />
                <span>Studi Kasus Dilema Etika Nyata: Tekanan Pemutih Instan</span>
              </span>
              <p className="text-amber-950 leading-relaxed">
                <strong>Dilema:</strong> Banyak klinik kompetitor menawarkan paket pemutihan instan menggunakan bahan pengelupas keras (steroid/hidrokuinon dosis tinggi) yang menjanjikan kulit putih dalam 3 hari, menghasilkan lonjakan omzet cepat.
              </p>
              <p className="text-amber-950 leading-relaxed">
                <strong>Keputusan Etis LUNIA:</strong> LUNIA secara tegas menolak tren tersebut. LUNIA mengedukasi pelanggan bahwa kecantikan sejati adalah kulit yang sehat dan seimbang (<em>skin barrier preservation</em>), bukan keputihan buatan yang merusak melanin. Keputusan ini menjaga reputasi jangka panjang dan integritas moral brand.
              </p>
            </div>

            {/* Stakeholder Mapping */}
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-base text-[#702B38]">
                Pemetaan Pemangku Kepentingan (Stakeholders) LUNIA
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-center">
                <div className="p-2.5 bg-white rounded border border-[#E9DCC3]">
                  <strong>Pelanggan (Klien)</strong>
                  <span className="text-[10px] text-gray-500 block mt-0.5">Keamanan treatment &amp; kenyamanan</span>
                </div>
                <div className="p-2.5 bg-white rounded border border-[#E9DCC3]">
                  <strong>Terapis &amp; Staf</strong>
                  <span className="text-[10px] text-gray-500 block mt-0.5">Kesejahteraan &amp; lingkungan kerja aman</span>
                </div>
                <div className="p-2.5 bg-white rounded border border-[#E9DCC3]">
                  <strong>Petani Herbal Lokal</strong>
                  <span className="text-[10px] text-gray-500 block mt-0.5">Kemitraan harga beli yang adil</span>
                </div>
                <div className="p-2.5 bg-white rounded border border-[#E9DCC3]">
                  <strong>Pemerintah / BPOM</strong>
                  <span className="text-[10px] text-gray-500 block mt-0.5">Kepatuhan izin edar &amp; standar medis</span>
                </div>
              </div>
            </div>

            {/* Program CSR & SDGs */}
            <div className="bg-[#FAF6EE] p-5 rounded border border-[#B58A3A]/40 space-y-3">
              <span className="text-[10px] uppercase font-bold text-[#702B38] block">
                Integrasi Sustainable Development Goals (SDGs) &amp; Program CSR
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-white p-3.5 rounded border border-[#E9DCC3] space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded bg-emerald-700 text-white font-bold flex items-center justify-center text-xs">8</span>
                    <strong className="text-[#5B4035]">SDG 8: Decent Work &amp; Economic Growth</strong>
                  </div>
                  <p className="text-gray-600">
                    Menyediakan pelatihan kejuruan spa bersertifikasi CIBTAC secara gratis bagi wanita dari keluarga prasejahtera dan menyerap mereka sebagai terapis tetap dengan upah berkeadilan.
                  </p>
                </div>

                <div className="bg-white p-3.5 rounded border border-[#E9DCC3] space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded bg-amber-600 text-white font-bold flex items-center justify-center text-xs">12</span>
                    <strong className="text-[#5B4035]">SDG 12: Responsible Consumption &amp; Production</strong>
                  </div>
                  <p className="text-gray-600">
                    Program <em>"LUNIA Green Circle"</em>: Pelanggan yang mengembalikan 5 botol kaca kemasan serum/lotion kosong mendapatkan voucher diskon 15% untuk didaur ulang secara sirkular.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="border-b border-[#E9DCC3] pb-3">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A] tracking-wider block">
                MODUL 5 &bull; Entrepreneurship &amp; Legal Form
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                5. Kewirausahaan untuk Memulai Bisnis Kecil
              </h3>
            </div>

            {/* Tahapan Pendirian Usaha */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold text-[#702B38] block">5 Tahap Pendirian Usaha LUNIA</span>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
                {[
                  { step: '1', title: 'Ide & Riset', desc: 'Analisis kebutuhan self-care pascapandemi & tren back-to-nature.' },
                  { step: '2', title: 'Validasi', desc: 'Uji menu lulur & facial organik ke 50 klien perdana.' },
                  { step: '3', title: 'Legalitas', desc: 'Pendirian PT Perorangan, NIB, & pendaftaran izin klinik Dinkes.' },
                  { step: '4', title: 'Sanctuary Launch', desc: 'Renovasi interior Zen di Senopati & peluncuran website.' },
                  { step: '5', title: 'Scale-Up', desc: 'Ekspansi lini e-commerce produk Botani Mandiri.' }
                ].map((s, idx) => (
                  <div key={idx} className="p-3 bg-white rounded border border-[#E9DCC3] text-center space-y-1">
                    <span className="w-5 h-5 rounded-full bg-[#B58A3A] text-white font-mono text-[10px] font-bold inline-flex items-center justify-center">
                      {s.step}
                    </span>
                    <strong className="block text-[#702B38]">{s.title}</strong>
                    <p className="text-[10px] text-gray-500 leading-tight">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bentuk Badan Hukum */}
            <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-3">
              <div className="flex justify-between items-center">
                <strong className="text-sm font-serif text-[#702B38]">Pilihan Badan Hukum: Perseroan Terbatas (PT) Perorangan / Biasa</strong>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                  Status Legal Sah
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-white p-3.5 rounded border border-[#E9DCC3] space-y-1">
                  <strong className="text-[#B58A3A] block">1. Alasan Yuridis (Hukum):</strong>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>Pemisahan tegas antara kekayaan pribadi pemilik dengan harta perusahaan (tanggung jawab terbatas).</li>
                    <li>Kepastian status subjek hukum mandiri untuk penandatanganan sewa tempat dan kontrak kerja terapis.</li>
                    <li>Syarat mutlak perizinan fasilitas pelayanan kesehatan/klinik kecantikan dari Kementerian Kesehatan.</li>
                  </ul>
                </div>

                <div className="bg-white p-3.5 rounded border border-[#E9DCC3] space-y-1">
                  <strong className="text-[#B58A3A] block">2. Alasan Finansial &amp; Bisnis:</strong>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>Mempermudah pengajuan Kredit Usaha Rakyat (KUR) atau pinjaman komersial perbankan.</li>
                    <li>Meningkatkan kepercayaan (kredibilitas) pelanggan korporat untuk program voucher wellness karyawan.</li>
                    <li>Struktur kepemilikan saham yang jelas apabila ingin mengundang investor eksternal di masa depan.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tantangan Bisnis Kecil */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-1.5">
                <strong className="text-rose-700 block">Tantangan Utama Bisnis Kecil:</strong>
                <p className="text-gray-600">Arus kas awal yang ketat di 6 bulan pertama, persaingan agresif promosi diskon dari waralaba klinik besar, serta risiko perpindahan (turnover) terapis terampil yang telah dilatih.</p>
              </div>

              <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-1.5">
                <strong className="text-emerald-700 block">Rencana Strategi Pengembangan:</strong>
                <p className="text-gray-600">Membuka unit satelit <em>LUNIA Express Spa</em> di pusat perbelanjaan premium dan memaksimalkan penjualan retail skincare online yang memiliki margin laba kotor lebih tinggi (&gt;65%).</p>
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <div className="border-b border-[#E9DCC3] pb-3">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A] tracking-wider block">
                MODUL 6 &bull; Management &amp; Organization
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                6. Manajemen: Fungsi dan Gaya
              </h3>
            </div>

            {/* Visi dan Misi */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-1.5">
                <strong className="text-[#702B38] font-serif text-sm block">Visi LUNIA:</strong>
                <p className="text-gray-700 text-xs leading-relaxed">
                  "Menjadi pusat kesehatan dan kecantikan holistik berbasis bahan alami terkemuka di Indonesia yang memadukan tradisi spa nusantara dengan kemudahan teknologi digital."
                </p>
              </div>
              <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-1.5">
                <strong className="text-[#702B38] font-serif text-sm block">Misi LUNIA:</strong>
                <p className="text-gray-700 text-xs leading-relaxed">
                  Menyediakan perawatan berkualitas tinggi, memberdayakan bahan alami petani lokal, mencetak terapis profesional berlisensi, dan menghadirkan pengalaman digital mulus.
                </p>
              </div>
            </div>

            {/* Penerapan Fungsi POAC */}
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-base text-[#702B38]">
                Penerapan 4 Fungsi Manajemen (POAC) di LUNIA
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div className="p-3.5 bg-white rounded border border-[#E9DCC3] space-y-1">
                  <span className="font-bold text-[#702B38] uppercase block">1. Planning (Perencanaan)</span>
                  <p className="text-gray-600">Menetapkan target 450 booking per bulan, penyusunan kalender promo musiman, dan budgeting stok bahan botani triwulan.</p>
                </div>
                <div className="p-3.5 bg-white rounded border border-[#E9DCC3] space-y-1">
                  <span className="font-bold text-[#702B38] uppercase block">2. Organizing (Pengorganisasian)</span>
                  <p className="text-gray-600">Membagi peran divisi: Manajer Klinik, Kepala Terapis, Dokter Konsultan, Resepsionis &amp; Kasir, serta Tim Pemasaran Digital.</p>
                </div>
                <div className="p-3.5 bg-white rounded border border-[#E9DCC3] space-y-1">
                  <span className="font-bold text-[#702B38] uppercase block">3. Actuating (Penggerakan)</span>
                  <p className="text-gray-600">Pelaksanaan SOP penyambutan teh herbal hangat, alur reservasi tepat waktu, dan coaching harian sebelum jam operasional dimulai.</p>
                </div>
                <div className="p-3.5 bg-white rounded border border-[#E9DCC3] space-y-1">
                  <span className="font-bold text-[#702B38] uppercase block">4. Controlling (Pengendalian)</span>
                  <p className="text-gray-600">Evaluasi survei kepuasan digital klien (NPS &gt; 90), audit fisik inventori mingguan, dan evaluasi ketercapaian target pendapatan.</p>
                </div>
              </div>
            </div>

            {/* Struktur Organisasi */}
            <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <strong className="text-sm font-serif text-[#702B38] block">Bagan Struktur Organisasi &amp; Kepemimpinan LUNIA:</strong>
                <button
                  onClick={() => navigateTo('about', { scrollTo: 'leadership-structure' })}
                  className="text-[11px] font-bold text-[#702B38] hover:text-[#B58A3A] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>Lihat Profil Foto &amp; Portofolio Eksekutif di About Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="bg-white p-5 rounded border border-[#E9DCC3] font-mono text-xs text-[#5B4035] space-y-3 overflow-x-auto">
                {/* Top Level: CEO */}
                <div className="text-center">
                  <div className="inline-block bg-[#702B38] text-white px-4 py-2 rounded shadow-xs font-sans">
                    <span className="text-[10px] text-[#B58A3A] font-bold uppercase tracking-wider block">Chief Executive Officer &amp; Founder</span>
                    <strong className="text-sm font-serif">Widya Almaida</strong>
                  </div>
                </div>

                <div className="text-center text-[#B58A3A] font-bold">│</div>

                {/* Second Level: Functional Heads */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans pt-1">
                  <div className="bg-[#FAF6EE] p-3 rounded border border-[#B58A3A]/40 text-center space-y-1">
                    <span className="text-[10px] uppercase font-bold text-[#702B38] block">Head of Finance</span>
                    <strong className="text-xs font-serif text-[#5B4035] block">M. Syamil Sastrawiguna</strong>
                    <span className="text-[10px] text-gray-500 block">Anggaran, OPEX/CAPEX &amp; Akuntansi</span>
                  </div>

                  <div className="bg-[#FAF6EE] p-3 rounded border border-[#B58A3A]/40 text-center space-y-1">
                    <span className="text-[10px] uppercase font-bold text-[#702B38] block">Head of Operations</span>
                    <strong className="text-xs font-serif text-[#5B4035] block">Rizki Akbar Ramadhan</strong>
                    <span className="text-[10px] text-gray-500 block">SOP Layanan, Reservasi &amp; Shift Terapis</span>
                  </div>

                  <div className="bg-[#FAF6EE] p-3 rounded border border-[#B58A3A]/40 text-center space-y-1">
                    <span className="text-[10px] uppercase font-bold text-[#702B38] block">Head of Marketing</span>
                    <strong className="text-xs font-serif text-[#5B4035] block">Suci Amalia</strong>
                    <span className="text-[10px] text-gray-500 block">Branding, Digital, Journal &amp; Retensi</span>
                  </div>
                </div>

                {/* Third Level: Operational Staff */}
                <div className="text-center text-gray-400">├───┬───────────────┬───────────────┤</div>
                <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-sans">
                  <div className="bg-gray-50 p-2 rounded border border-gray-200">
                    <strong>Dokter Spesialis</strong><br />Konsultan Dermatologi
                  </div>
                  <div className="bg-gray-50 p-2 rounded border border-gray-200">
                    <strong>Kepala Terapis</strong><br />&amp; Tim 6 Terapis Berlisensi
                  </div>
                  <div className="bg-gray-50 p-2 rounded border border-gray-200">
                    <strong>Concierge Frontdesk</strong><br />Admin &amp; Kasir QRIS
                  </div>
                  <div className="bg-gray-50 p-2 rounded border border-gray-200">
                    <strong>Supply &amp; Logistics</strong><br />Stok Herbal &amp; E-commerce
                  </div>
                </div>
              </div>
            </div>

            {/* Gaya Manajerial */}
            <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-1 text-xs">
              <strong className="text-[#702B38] block">Gaya Manajerial Partisipatif &amp; Teori Hubungan Manusia (Human Relations):</strong>
              <p className="text-gray-700 leading-relaxed">
                Manajemen LUNIA mengadopsi gaya demokratis/partisipatif. Masukan terapis di lapangan—seperti ergonomi ranjang spa, respon kulit klien terhadap aroma minyak baru, dan ritme jeda istirahat—selalu didiskusikan secara terbuka dalam rapat mingguan bersama <strong>Widya Almaida (CEO)</strong>, <strong>Rizki Akbar (Operations)</strong>, <strong>Syamil (Finance)</strong>, dan <strong>Suci (Marketing)</strong>. Hal ini menciptakan rasa saling percaya dan menekan tingkat pergantian karyawan (turnover).
              </p>
            </div>
          </div>
        );

      case 7:
        return (
          <div className="space-y-6">
            <div className="border-b border-[#E9DCC3] pb-3">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A] tracking-wider block">
                MODUL 7 &bull; Leadership &amp; Motivation
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                7. Kepemimpinan dan Motivasi
              </h3>
            </div>

            {/* Manajer vs Pemimpin */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2">
                <span className="text-[10px] uppercase font-bold text-gray-500 block">Peran Manajer di LUNIA</span>
                <strong className="text-sm font-serif text-[#5B4035] block">Mengelola Keteraturan &amp; Efisiensi</strong>
                <ul className="list-disc list-inside text-xs text-gray-700 space-y-1">
                  <li>Menyusun jadwal shift terapis dan rotasi hari libur.</li>
                  <li>Memastikan persediaan minyak, lulur, dan handuk bersih selalu cukup.</li>
                  <li>Mengawasi kepatuhan SOP sanitasi dan ketepatan waktu reservasi.</li>
                </ul>
              </div>

              <div className="p-4 bg-white rounded border-2 border-[#B58A3A] space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#B58A3A] block">Peran Pemimpin di LUNIA</span>
                <strong className="text-sm font-serif text-[#702B38] block">Menginspirasi Empati &amp; Visi Bersama</strong>
                <ul className="list-disc list-inside text-xs text-gray-700 space-y-1">
                  <li>Menanamkan filosofi bahwa pijatan dan facial adalah tindakan pemulihan jiwa.</li>
                  <li>Memotivasi terapis untuk terus mengasah keahlian dan bangga pada profesinya.</li>
                  <li>Memandu inovasi formula perawatan baru dan memimpin adaptasi digital.</li>
                </ul>
              </div>
            </div>

            {/* Transformational Leadership */}
            <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <strong className="text-[#702B38] block text-sm">Gaya Kepemimpinan Transformasional (Transformational Leadership):</strong>
                <button
                  onClick={() => navigateTo('about', { scrollTo: 'leadership-structure' })}
                  className="text-[11px] font-bold text-[#702B38] hover:text-[#B58A3A] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>Lihat Profil Widya Almaida di Halaman About Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Di bawah kepemimpinan <strong>Widya Almaida (CEO / Founder)</strong>, LUNIA tidak sekadar mengandalkan instruksi transaksional atau kontrol kaku, melainkan mengedepankan keteladanan integritas personal (<em>idealized influence</em>), mengobarkan visi suaka tradisi Nusantara yang mulia (<em>inspirational motivation</em>), menantang tim merumuskan inovasi treatment baru (<em>intellectual stimulation</em>), dan memberikan perhatian tulus pada jenjang karier serta kebugaran setiap terapis (<em>individualized consideration</em>).
              </p>
            </div>

            {/* Teori Motivasi: Maslow & Herzberg */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-2">
                <strong className="text-[#702B38] block text-sm">1. Teori Hirarki Kebutuhan Maslow</strong>
                <div className="space-y-1 text-gray-700">
                  <p><strong>Fisiologis:</strong> Gaji pokok tepat waktu di atas UMR + uang makan harian.</p>
                  <p><strong>Keamanan:</strong> Jaminan BPJS Kesehatan &amp; Ketenagakerjaan serta lingkungan kerja aman.</p>
                  <p><strong>Sosial:</strong> Suasana kerja kekeluargaan tanpa senioritas berlebihan.</p>
                  <p><strong>Penghargaan:</strong> Gelar "Therapist of the Month" dan bonus ulasan bintang 5.</p>
                  <p><strong>Aktualisasi Diri:</strong> Beasiswa sertifikasi internasional dan pelatihan menjadi instruktur.</p>
                </div>
              </div>

              <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-2">
                <strong className="text-[#702B38] block text-sm">2. Teori Dua Faktor Herzberg</strong>
                <div className="space-y-2 text-gray-700">
                  <div className="bg-[#FAF6EE] p-2 rounded">
                    <strong className="text-[#5B4035] block">Faktor Higiene (Mencegah Ketidakpuasan):</strong>
                    <span>Ruang istirahat staf ber-AC, fasilitas mandi terpisah, peralatan kerja bersih dan steril, gaji yang adil.</span>
                  </div>
                  <div className="bg-[#FAF6EE] p-2 rounded">
                    <strong className="text-[#702B38] block">Faktor Motivator (Mendorong Kinerja Unggul):</strong>
                    <span>Komisi persentase per tindakan reservasi, kesempatan menangani klien VIP, dan kebebasan mengusulkan ide treatment.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 8:
        return (
          <div className="space-y-6">
            <div className="border-b border-[#E9DCC3] pb-3">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A] tracking-wider block">
                MODUL 8 &bull; Human Resource Management
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                8. Manajemen Sumber Daya Manusia
              </h3>
            </div>

            {/* 5 Tahap Proses MSDM Terstruktur */}
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-bold text-[#702B38] block">5 Tahap Siklus MSDM LUNIA</span>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
                {[
                  { step: '1', title: 'Perencanaan SDM', desc: 'Analisis kebutuhan 6 terapis untuk 4 ruang spa + 2 cadangan shift padat.' },
                  { step: '2', title: 'Rekrutmen & Seleksi', desc: 'Uji keterampilan pijat/facial, background check, & tes empati komunikasi.' },
                  { step: '3', title: 'Pelatihan (Training)', desc: 'Pelatihan standar protokol keramahan, sanitasi, dan penggunaan tablet CRM.' },
                  { step: '4', title: 'Evaluasi & Kompensasi', desc: 'Gaji pokok + bonus komisi per tindakan + evaluasi rating kepuasan klien.' },
                  { step: '5', title: 'Jenjang Karir', desc: 'Terapis Junior -> Terapis Senior -> Kepala Terapis / Trainer Akademi LUNIA.' }
                ].map((st, i) => (
                  <div key={i} className="p-3 bg-white rounded border border-[#E9DCC3] space-y-1">
                    <span className="w-5 h-5 rounded-full bg-[#702B38] text-white font-mono text-[10px] font-bold inline-flex items-center justify-center">
                      {st.step}
                    </span>
                    <strong className="block text-[#702B38] text-xs">{st.title}</strong>
                    <p className="text-[10px] text-gray-500 leading-tight">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Struktur Kompensasi */}
            <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2 text-xs">
              <strong className="text-sm font-serif text-[#702B38] block">Struktur Paket Kompensasi &amp; Benefit Terapis:</strong>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="bg-white p-3 rounded border border-[#E9DCC3]">
                  <strong>1. Gaji Pokok Tetap</strong>
                  <p className="text-gray-600 mt-1">Rp 4.500.000 – Rp 5.500.000 / bulan sesuai masa kerja dan sertifikasi CIBTAC.</p>
                </div>
                <div className="bg-white p-3 rounded border border-[#E9DCC3]">
                  <strong>2. Insentif &amp; Komisi</strong>
                  <p className="text-gray-600 mt-1">Komisi Rp 25.000 - Rp 50.000 per sesi treatment yang diselesaikan dengan ulasan baik.</p>
                </div>
                <div className="bg-white p-3 rounded border border-[#E9DCC3]">
                  <strong>3. Tunjangan Kesejahteraan</strong>
                  <p className="text-gray-600 mt-1">BPJS Kesehatan, BPJS Ketenagakerjaan (JHT &amp; JKK), jatah produk skincare gratis bulanan.</p>
                </div>
              </div>
            </div>

            {/* Menjawab Tantangan Masa Depan */}
            <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-2 text-xs">
              <strong className="text-[#702B38] block text-sm">Respon MSDM Terhadap Tren Masa Depan:</strong>
              <ul className="list-disc list-inside text-gray-700 space-y-1.5">
                <li><strong>Tren Gig Economy:</strong> Menyediakan skema <em>Part-Time Flexi-Therapist</em> untuk akhir pekan guna mengantisipasi lonjakan reservasi tanpa membebani biaya tetap (fixed cost).</li>
                <li><strong>Otomatisasi Sistem:</strong> Penggunaan tablet reservasi digital mempermudah staf mencatat rekam riwayat kulit klien tanpa beban administrasi kertas manual.</li>
                <li><strong>Standar Sertifikasi Nasional (BNSP):</strong> Seluruh terapis difasilitasi uji sertifikasi profesi spa resmi demi menjamin kredibilitas dan kepercayaan konsumen.</li>
              </ul>
            </div>
          </div>
        );

      case 9:
        return (
          <div className="space-y-6">
            <div className="border-b border-[#E9DCC3] pb-3">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A] tracking-wider block">
                MODUL 9 &bull; Product &amp; Pricing Strategy
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                9. Pemasaran dalam Konteks Product dan Price
              </h3>
            </div>

            {/* Bauran Pemasaran Product & Price */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#B58A3A] block">1. Dimensi Produk (Product)</span>
                <p className="text-xs text-gray-700">
                  LUNIA menawarkan produk total berupa perpaduan jasa <em>experience-based</em> (Deep Cleansing Facial, Traditional Lulur, Flower Bath) dengan produk fisik <em>tangible</em> (Gentle Cleanser, Face Serum, Daily Moisturizer) dengan kemasan botol kaca ramah lingkungan.
                </p>
              </div>

              <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#B58A3A] block">2. Dimensi Harga (Price)</span>
                <p className="text-xs text-gray-700">
                  Rentang harga treatment Rp 150.000 – Rp 490.000, serta Signature Package Rp 650.000 – Rp 890.000. Menggunakan pendekatan <em>value-based pricing</em> yang merefleksikan privasi suaka, higienitas medis, dan kualitas bahan alami bersertifikat.
                </p>
              </div>
            </div>

            {/* Segmentasi Pasar */}
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-base text-[#702B38]">
                Segmentasi Pasar Konsumen LUNIA
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 bg-white rounded border border-[#E9DCC3]">
                  <strong className="text-[#702B38] block mb-1">Geografis</strong>
                  <p className="text-gray-600">Masyarakat urban di wilayah Jakarta Selatan, SCBD, Senopati, Kebayoran Baru, dan sekitarnya dengan radius 5-10 km.</p>
                </div>
                <div className="p-3.5 bg-white rounded border border-[#E9DCC3]">
                  <strong className="text-[#702B38] block mb-1">Demografis</strong>
                  <p className="text-gray-600">Pria &amp; wanita usia 20–45 tahun, profesional muda, pengusaha, ibu rumah tangga modern dengan penghasilan kelas menengah &amp; atas (SES B &amp; A).</p>
                </div>
                <div className="p-3.5 bg-white rounded border border-[#E9DCC3]">
                  <strong className="text-[#702B38] block mb-1">Psikografis</strong>
                  <p className="text-gray-600">Pecinta gaya hidup holistik, mindful self-care, anti-kimia instan, sadar lingkungan (eco-conscious), dan mengapresiasi warisan tradisi budaya.</p>
                </div>
              </div>
            </div>

            {/* Product Life Cycle & Pricing Strategy */}
            <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-3 text-xs">
              <strong className="text-sm font-serif text-[#702B38] block">Strategi Harga Sesuai Siklus Hidup Produk (PLC):</strong>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white p-3 rounded border border-[#E9DCC3]">
                  <strong className="text-[#B58A3A] block">Tahap Pengenalan (Introduction):</strong>
                  <p className="text-gray-600 mt-1">Menggunakan <em>Penetration Pricing</em> dengan voucher selamat datang <strong>LUNIAWELCOME</strong> (diskon 10%) dan bundling hemat untuk mendorong uji coba perdana treatment baru.</p>
                </div>
                <div className="bg-white p-3 rounded border border-[#E9DCC3]">
                  <strong className="text-[#702B38] block">Tahap Pertumbuhan (Growth):</strong>
                  <p className="text-gray-600 mt-1">Beralih ke <em>Value-Based Pricing</em> dengan meluncurkan paket membership loyalitas LUNIA Privé untuk mengunci retensi pelanggan tetap.</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 10:
        return (
          <div className="space-y-6">
            <div className="border-b border-[#E9DCC3] pb-3">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A] tracking-wider block">
                MODUL 10 &bull; Distribution &amp; Promotion
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                10. Pemasaran dalam Konteks Place dan Promotion
              </h3>
            </div>

            {/* Saluran Distribusi Omnichannel */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#B58A3A] block">Distribusi Jasa Treatment</span>
                <strong className="text-sm font-serif text-[#702B38] block">Saluran Langsung (Direct Service)</strong>
                <p className="text-xs text-gray-700">
                  Layanan treatment diberikan secara tatap muka di gerai fisik sanctuary LUNIA (Senopati, Jakarta Selatan) demi menjamin kontrol higienitas, suasana akustik menenangkan, dan privasi penuh.
                </p>
              </div>

              <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#B58A3A] block">Distribusi Produk Skincare Fisik</span>
                <strong className="text-sm font-serif text-[#702B38] block">Omnichannel (Fisik + Online)</strong>
                <p className="text-xs text-gray-700">
                  Dapat dibeli langsung di rak display resepsionis LUNIA atau dipesan via website toko online dengan pengiriman kurir instan (Grab/Gojek) dan ekspedisi reguler (JNE/SiCepat) dengan sistem FIFO.
                </p>
              </div>
            </div>

            {/* Reservation Workflow Stepper */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold text-[#702B38] block">Alur Pemesanan &amp; Reservasi Digital (Workflow)</span>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
                {[
                  { step: '1', title: 'Pilih Treatment', desc: 'Klien memilih layanan di website catalog.' },
                  { step: '2', title: 'Analisis Kulit', desc: 'Isi formulir online skin type & preferensi.' },
                  { step: '3', title: 'Pilih Waktu', desc: 'Sistem cek slot kosong otomatis (anti-double booking).' },
                  { step: '4', title: 'Konfirmasi', desc: 'Nomor booking unik diterbitkan otomatis.' },
                  { step: '5', title: 'Kedatangan', desc: 'Klien disambut terapis & menikmati treatment.' }
                ].map((w, idx) => (
                  <div key={idx} className="p-3 bg-white rounded border border-[#E9DCC3] text-center space-y-1">
                    <span className="w-5 h-5 rounded-full bg-[#B58A3A] text-white font-mono text-[10px] font-bold inline-flex items-center justify-center">
                      {w.step}
                    </span>
                    <strong className="block text-[#702B38] text-[11px]">{w.title}</strong>
                    <p className="text-[10px] text-gray-500 leading-tight">{w.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bauran Promosi (Promotional Mix) */}
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-base text-[#702B38]">
                Bauran Promosi Terintegrasi LUNIA (Promotional Mix)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-white rounded border border-[#E9DCC3] space-y-1">
                  <strong className="text-[#702B38] block">1. Digital Advertising</strong>
                  <p className="text-gray-600">Iklan berbayar Meta Ads &amp; TikTok Ads bertarget radius lokal 7 km dari klinik Senopati.</p>
                </div>
                <div className="p-3 bg-white rounded border border-[#E9DCC3] space-y-1">
                  <strong className="text-[#702B38] block">2. Content Marketing</strong>
                  <p className="text-gray-600">Publikasi berkala artikel edukasi lulur keraton dan sains skin barrier di LUNIA Journal.</p>
                </div>
                <div className="p-3 bg-white rounded border border-[#E9DCC3] space-y-1">
                  <strong className="text-[#702B38] block">3. Sales Promotion</strong>
                  <p className="text-gray-600">Promo reservasi hari kerja (Weekday Serenity discount) dan voucher referral pelanggan.</p>
                </div>
                <div className="p-3 bg-white rounded border border-[#E9DCC3] space-y-1">
                  <strong className="text-[#702B38] block">4. Public Relations</strong>
                  <p className="text-gray-600">Kolaborasi bersama dermatolog berlisensi dan influencer wellness untuk sesi live Q&amp;A kesehatan kulit.</p>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="p-3 bg-[#FAF6EE] rounded border border-[#E9DCC3] flex flex-wrap items-center justify-between gap-4 text-xs">
              <span>Target Kinerja Pemasaran:</span>
              <span className="font-semibold text-[#702B38]">Click-Through Rate &gt; 3.2%</span>
              <span className="font-semibold text-[#702B38]">Konversi Booking &gt; 8.5%</span>
              <span className="font-semibold text-emerald-700">Repeat Customer Rate &gt; 35%</span>
            </div>
          </div>
        );

      case 11:
        return (
          <div className="space-y-6">
            <div className="border-b border-[#E9DCC3] pb-3">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A] tracking-wider block">
                MODUL 11 &bull; Business IT &amp; Information
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                11. Penerapan Teknologi Informasi dalam Bisnis
              </h3>
            </div>

            {/* Arsitektur TI LUNIA */}
            <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-3">
              <strong className="text-sm font-serif text-[#702B38] block">4 Pilar Infrastruktur TI Bisnis LUNIA:</strong>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div className="bg-white p-3 rounded border border-[#E9DCC3] space-y-1">
                  <strong className="text-[#702B38] block">1. Cloud Booking Engine</strong>
                  <p className="text-gray-600">Mencegah bentrok jadwal (double-booking) dan otomatis sinkron dengan kalender terapis.</p>
                </div>
                <div className="bg-white p-3 rounded border border-[#E9DCC3] space-y-1">
                  <strong className="text-[#702B38] block">2. Cloud Point-of-Sale</strong>
                  <p className="text-gray-600">Sistem kasir instan mendukung QRIS, virtual account, dan pencatatan struk digital otomatis.</p>
                </div>
                <div className="bg-white p-3 rounded border border-[#E9DCC3] space-y-1">
                  <strong className="text-[#702B38] block">3. CRM &amp; Skin Profiler</strong>
                  <p className="text-gray-600">Basis data rekam jejak jenis kulit, riwayat alergi, dan preferensi terapis favorit setiap klien.</p>
                </div>
                <div className="bg-white p-3 rounded border border-[#E9DCC3] space-y-1">
                  <strong className="text-[#702B38] block">4. E-Commerce Cart</strong>
                  <p className="text-gray-600">Toko retail online dengan kalkulasi voucher diskon otomatis dan tracking nomor resi kurir.</p>
                </div>
              </div>
            </div>

            {/* Dashboard Operasional Simulasi Data */}
            <div className="bg-white p-5 rounded border-2 border-[#B58A3A] space-y-3">
              <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                <h4 className="font-serif font-bold text-sm text-[#702B38] flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-[#B58A3A]" />
                  <span>Simulasi Tampilan Dashboard Operasional Real-Time LUNIA</span>
                </h4>
                <span className="text-[10px] text-emerald-700 font-mono font-bold bg-emerald-50 px-2 py-0.5 rounded">
                  SYSTEM ONLINE
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
                <div className="p-3 bg-[#FAF6EE] rounded border border-[#E9DCC3]">
                  <span className="text-[10px] text-gray-500 block">Reservasi Hari Ini</span>
                  <span className="text-xl font-mono font-bold text-[#702B38]">18 Booking</span>
                  <span className="text-[10px] text-emerald-600 block">Kapasitas Terisi: 85%</span>
                </div>
                <div className="p-3 bg-[#FAF6EE] rounded border border-[#E9DCC3]">
                  <span className="text-[10px] text-gray-500 block">Layanan Terpopuler</span>
                  <span className="text-sm font-bold text-[#5B4035] block mt-1">LUNIA Signature Facial</span>
                  <span className="text-[10px] text-[#B58A3A] block">42% dari total reservasi</span>
                </div>
                <div className="p-3 bg-[#FAF6EE] rounded border border-[#E9DCC3]">
                  <span className="text-[10px] text-gray-500 block">Peringatan Stok Kritis</span>
                  <span className="text-sm font-bold text-rose-700 block mt-1">Clay Mask &amp; Chamomile</span>
                  <span className="text-[10px] text-rose-600 block">&lt; 10 unit di gudang</span>
                </div>
                <div className="p-3 bg-[#FAF6EE] rounded border border-[#E9DCC3]">
                  <span className="text-[10px] text-gray-500 block">Skor Kepuasan Klien</span>
                  <span className="text-xl font-mono font-bold text-[#702B38]">4.9 / 5.0</span>
                  <span className="text-[10px] text-gray-500 block">Berdasarkan 320 ulasan</span>
                </div>
              </div>
            </div>

            {/* Risiko TI & Mitigasi */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-rose-50 rounded border border-rose-200 space-y-1.5">
                <strong className="text-rose-800 block">Risiko Keamanan &amp; Operasional TI:</strong>
                <ul className="list-disc list-inside text-rose-950 space-y-1">
                  <li>Potensi kebocoran data pribadi &amp; riwayat kulit klien.</li>
                  <li>Server down yang menghambat kasir atau sistem reservasi saat jam sibuk.</li>
                  <li>Kesalahan staf dalam menginput data ketersediaan kamar.</li>
                </ul>
              </div>

              <div className="p-4 bg-emerald-50 rounded border border-emerald-200 space-y-1.5">
                <strong className="text-emerald-800 block">Strategi Mitigasi Teruji LUNIA:</strong>
                <ul className="list-disc list-inside text-emerald-950 space-y-1">
                  <li>Enkripsi SSL 256-bit dan kepatuhan UU Perlindungan Data Pribadi (UU PDP).</li>
                  <li>Backup database otomatis setiap malam ke server sekunder ber-redundansi.</li>
                  <li>Autentikasi ganda (2FA) untuk seluruh akun admin dan kasir.</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case 12:
        return (
          <div className="space-y-6">
            <div className="border-b border-[#E9DCC3] pb-3">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A] tracking-wider block">
                MODUL 12 &bull; Accounting &amp; Financial Dashboard
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                12. Memahami Informasi Finansial dan Peran Akuntansi
              </h3>
            </div>

            {/* Konsep Akuntansi */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-[#FAF6EE] rounded border border-[#E9DCC3]">
                <strong className="text-[#702B38] block mb-1">Prinsip Akrual (Accrual Basis)</strong>
                <p className="text-gray-600">Pendapatan dan beban diakui saat transaksi terjadi, bukan sekadar saat uang kas berpindah tangan.</p>
              </div>
              <div className="p-3 bg-[#FAF6EE] rounded border border-[#E9DCC3]">
                <strong className="text-[#702B38] block mb-1">Matching Principle</strong>
                <p className="text-gray-600">Beban bahan baku lulur dicocokkan pada periode yang sama dengan saat pendapatan treatment diakui.</p>
              </div>
              <div className="p-3 bg-[#FAF6EE] rounded border border-[#E9DCC3]">
                <strong className="text-[#702B38] block mb-1">Entitas Terpisah (Business Entity)</strong>
                <p className="text-gray-600">Keuangan operasional LUNIA dipisahkan secara mutlak dari keuangan pribadi pemilik perusahaan.</p>
              </div>
            </div>

            {/* 6 Langkah Siklus Akuntansi LUNIA */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold text-[#702B38] block">6 Langkah Siklus Akuntansi LUNIA (Simulasi Komprehensif)</span>
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center text-xs">
                {[
                  { n: '1', t: 'Bukti Transaksi' },
                  { n: '2', t: 'Jurnal Umum' },
                  { n: '3', t: 'Buku Besar' },
                  { n: '4', t: 'Neraca Saldo' },
                  { n: '5', t: 'Laporan Keuangan' },
                  { n: '6', t: 'Jurnal Penutup' }
                ].map((step, i) => (
                  <div key={i} className="p-2.5 bg-white rounded border border-[#E9DCC3]">
                    <span className="w-5 h-5 rounded-full bg-[#702B38] text-white font-mono text-[10px] font-bold inline-flex items-center justify-center mb-1">
                      {step.n}
                    </span>
                    <strong className="block text-[11px] text-[#5B4035]">{step.t}</strong>
                  </div>
                ))}
              </div>
            </div>

            {/* Jurnal Umum Simulasi */}
            <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2">
              <strong className="text-xs font-serif text-[#702B38] block">Simulasi Entri Jurnal Umum (Double-Entry Bookkeeping):</strong>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs bg-white rounded border border-[#E9DCC3]">
                  <thead className="bg-gray-50 text-[10px] uppercase text-gray-500 border-b border-gray-200">
                    <tr>
                      <th className="p-2">Keterangan Transaksi</th>
                      <th className="p-2 text-right">Debit (Rp)</th>
                      <th className="p-2 text-right">Kredit (Rp)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-mono text-[11px]">
                    <tr>
                      <td className="p-2">[Debit] Kas / Bank (Penerimaan Treatment)</td>
                      <td className="p-2 text-right font-bold text-emerald-700">25.000.000</td>
                      <td className="p-2 text-right text-gray-400">-</td>
                    </tr>
                    <tr>
                      <td className="p-2 pl-6">[Kredit] Pendapatan Jasa Treatment LUNIA</td>
                      <td className="p-2 text-right text-gray-400">-</td>
                      <td className="p-2 text-right font-bold text-emerald-700">25.000.000</td>
                    </tr>
                    <tr>
                      <td className="p-2">[Debit] Beban Bahan Habis Pakai (Lulur &amp; Minyak)</td>
                      <td className="p-2 text-right font-bold text-rose-700">4.500.000</td>
                      <td className="p-2 text-right text-gray-400">-</td>
                    </tr>
                    <tr>
                      <td className="p-2 pl-6">[Kredit] Kas / Bank</td>
                      <td className="p-2 text-right text-gray-400">-</td>
                      <td className="p-2 text-right font-bold text-rose-700">4.500.000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Laporan Laba Rugi & Neraca */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* Laba Rugi */}
              <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-2">
                <strong className="text-sm font-serif text-[#702B38] block border-b border-gray-100 pb-1">
                  Laporan Laba Rugi (Simulasi Bulanan)
                </strong>
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between">
                    <span>Pendapatan Jasa Treatment &amp; Retail:</span>
                    <strong className="text-[#5B4035]">Rp 65.000.000</strong>
                  </div>
                  <div className="flex justify-between text-rose-600">
                    <span>Beban Pokok (Bahan Herbal + Terapis):</span>
                    <span>- Rp 24.000.000</span>
                  </div>
                  <div className="flex justify-between font-bold border-t border-gray-100 pt-1">
                    <span>Laba Kotor (Gross Profit):</span>
                    <span>Rp 41.000.000</span>
                  </div>
                  <div className="flex justify-between text-rose-600">
                    <span>Beban Operasional, Sewa &amp; Utilitas:</span>
                    <span>- Rp 12.000.000</span>
                  </div>
                  <div className="flex justify-between font-bold text-[#702B38] text-sm border-t-2 border-[#702B38] pt-1">
                    <span>Laba Bersih (Net Profit):</span>
                    <span>Rp 29.000.000</span>
                  </div>
                </div>
              </div>

              {/* Neraca (Balance Sheet) */}
              <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-2">
                <strong className="text-sm font-serif text-[#702B38] block border-b border-gray-100 pb-1">
                  Neraca / Balance Sheet (Per Akhir Periode)
                </strong>
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between">
                    <span>Aset Lancar (Kas + Persediaan Stok):</span>
                    <span>Rp 85.000.000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Aset Tetap (Peralatan Facial &amp; Spa):</span>
                    <span>Rp 70.000.000</span>
                  </div>
                  <div className="flex justify-between font-bold text-emerald-800 border-t border-gray-100 pt-1">
                    <span>TOTAL AKTIVA / ASET:</span>
                    <span>Rp 155.000.000</span>
                  </div>
                  <div className="flex justify-between text-rose-700 pt-2 border-t border-gray-100">
                    <span>Kewajiban / Utang Usaha:</span>
                    <span>Rp 15.000.000</span>
                  </div>
                  <div className="flex justify-between text-[#5B4035]">
                    <span>Modal Ekuitas Pemilik:</span>
                    <span>Rp 140.000.000</span>
                  </div>
                  <div className="flex justify-between font-bold text-emerald-800 border-t-2 border-emerald-800 pt-1">
                    <span>TOTAL PASIVA (Utang + Modal):</span>
                    <span>Rp 155.000.000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 13:
        return (
          <div className="space-y-6">
            <div className="border-b border-[#E9DCC3] pb-3">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A] tracking-wider block">
                MODUL 13 &bull; Business Finance &amp; Financial Institutions
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                13. Mengelola Keuangan dan Peran Institusi Keuangan
              </h3>
            </div>

            {/* CAPEX vs OPEX Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* CAPEX */}
              <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#702B38] block">
                  1. Rincian Modal Awal (Capital Expenditure / CAPEX)
                </span>
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between">
                    <span>Renovasi Ruangan &amp; Interior Sanctuary Zen:</span>
                    <span>Rp 45.000.000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Peralatan Facial, Spa &amp; Sterilisasi Medis:</span>
                    <span>Rp 35.000.000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Stok Awal Bahan Baku &amp; Skincare Retail:</span>
                    <span>Rp 15.000.000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Legalitas, Lisensi PT &amp; Perizinan Klinik:</span>
                    <span>Rp 10.000.000</span>
                  </div>
                  <div className="flex justify-between font-bold text-[#702B38] text-sm border-t-2 border-[#702B38] pt-1">
                    <span>TOTAL CAPEX AWAL:</span>
                    <span>Rp 105.000.000</span>
                  </div>
                </div>
              </div>

              {/* OPEX */}
              <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#B58A3A] block">
                  2. Biaya Operasional Bulanan (OPEX)
                </span>
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between">
                    <span>Sewa Tempat Sanctuary (Prorata):</span>
                    <span>Rp 6.000.000 / bln</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Gaji Pokok &amp; Komisi 6 Terapis:</span>
                    <span>Rp 18.000.000 / bln</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Listrik AC, Air Hangat &amp; Internet:</span>
                    <span>Rp 2.500.000 / bln</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Iklan Digital Meta Ads &amp; Promo:</span>
                    <span>Rp 3.000.000 / bln</span>
                  </div>
                  <div className="flex justify-between font-bold text-[#5B4035] text-sm border-t-2 border-[#5B4035] pt-1">
                    <span>TOTAL OPEX RUTIN:</span>
                    <span>Rp 29.500.000 / bln</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Proyeksi & BEP */}
            <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-2 text-xs">
              <strong className="text-sm font-serif text-[#702B38] block">
                Proyeksi Pendapatan &amp; Titik Impas (Break-Even Point / BEP)
              </strong>
              <p className="text-gray-700 leading-relaxed">
                Dengan target melayani rata-rata 15–20 klien per hari dan kontribusi penjualan produk e-commerce rata-rata Rp 500.000/hari, pendapatan kotor LUNIA diproyeksikan mencapai Rp 55.000.000 – Rp 65.000.000 per bulan.
              </p>
              <div className="bg-[#FAF6EE] p-3 rounded border border-[#E9DCC3] text-emerald-800 font-medium">
                <strong>Analisis Waktu Pengembalian Modal:</strong> Titik impas operasional (Break-Even Point) tercapai pada <strong>Bulan ke-7</strong>, dan seluruh investasi modal awal (CAPEX Rp 105 juta) kembali modal (Payback Period) dalam waktu 14 bulan operasional.
              </div>
            </div>

            {/* Sumber Pembiayaan & Peran Bank */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-1.5">
                <strong className="text-[#702B38] block">Struktur Sumber Permodalan:</strong>
                <p className="text-gray-600">
                  <strong>70% (Rp 73.500.000)</strong> berasal dari Ekuitas Modal Pribadi Pendiri, dan <strong>30% (Rp 31.500.000)</strong> didanai melalui fasilitas Kredit Usaha Rakyat (KUR) Mikro dari Bank BUMN dengan suku bunga subsidi rendah (6% p.a.).
                </p>
              </div>

              <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-1.5">
                <strong className="text-[#702B38] block">Peran Lembaga Keuangan:</strong>
                <p className="text-gray-600">
                  Bank berperan sebagai penyedia Rekening Giro Bisnis, sistem QRIS Merchant Dinamis di kasir klinik, Virtual Account otomatis untuk e-commerce, serta penempatan dana cadangan darurat di instrumen Pasar Uang likuid.
                </p>
              </div>
            </div>
          </div>
        );

      case 14:
        return (
          <div className="space-y-6">
            <div className="border-b border-[#E9DCC3] pb-3">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A] tracking-wider block">
                MODUL 14 &bull; Personal Finance Education
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                14. Manajemen Keuangan Personal
              </h3>
            </div>

            {/* Prinsip Pemisahan Keuangan Bisnis vs Pribadi */}
            <div className="p-4 bg-emerald-50 rounded border border-emerald-300 space-y-2 text-xs">
              <span className="font-bold text-emerald-900 uppercase block flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>Golden Rule: Pemisahan Mutlak Rekening Bisnis dan Pribadi Owner</span>
              </span>
              <p className="text-emerald-950 leading-relaxed">
                Salah satu penyebab utama kebangkrutan UMKM adalah mencampurkan kas kasir dengan uang dompet pribadi. Di LUNIA, pemilik (Owner) digaji secara tetap setiap tanggal 25 (<em>Owner's Salary</em> sebesar Rp 8.500.000/bulan) dan <strong>dilarang keras mengambil uang kas harian klinik</strong> untuk keperluan belanja pribadi. Laba bersih yang ditahan dialokasikan kembali untuk cadangan operasional dan dividen tahunan resmi.
              </p>
            </div>

            {/* Interactive 50/30/20 Personal Finance Calculator */}
            <div className="bg-[#FAF6EE] p-5 rounded border-2 border-[#B58A3A] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E9DCC3] pb-2">
                <div>
                  <h4 className="font-serif font-bold text-base text-[#702B38] flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-[#B58A3A]" />
                    <span>Kalkulator Interaktif Anggaran Pribadi Karyawan &amp; Owner (Metode 50/30/20)</span>
                  </h4>
                  <p className="text-[11px] text-gray-500">
                    Ketik nominal penghasilan bulanan Anda untuk melihat pembagian alokasi finansial yang sehat.
                  </p>
                </div>
                <span className="text-[10px] bg-[#B58A3A] text-white px-2 py-0.5 rounded font-mono font-bold">
                  KALKULATOR FINANSIAL
                </span>
              </div>

              {/* Income input */}
              <div className="space-y-1.5 text-xs">
                <label className="font-semibold text-gray-700 block">Penghasilan Bersih Bulanan (Take-Home Pay):</label>
                <div className="relative max-w-xs">
                  <span className="absolute left-3 top-2 font-mono text-gray-400">Rp</span>
                  <input
                    type="number"
                    step="500000"
                    value={monthlyIncomeInput}
                    onChange={e => setMonthlyIncomeInput(Number(e.target.value))}
                    className="w-full bg-white border border-[#E9DCC3] rounded pl-10 pr-3 py-1.5 font-mono text-sm font-bold text-[#702B38] focus:outline-hidden"
                  />
                </div>
              </div>

              {/* 50/30/20 Allocation Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {/* 50% Needs */}
                <div className="bg-white p-4 rounded border-t-4 border-blue-600 shadow-2xs space-y-1">
                  <span className="text-[10px] uppercase font-bold text-blue-800 block">50% Kebutuhan Pokok (Needs)</span>
                  <div className="font-serif text-lg font-bold text-[#5B4035] tabular-nums">
                    Rp {needsAmount.toLocaleString('id-ID')}
                  </div>
                  <p className="text-[11px] text-gray-500 leading-tight">
                    Makan harian, sewa tempat tinggal, listrik/air, transportasi kerja, premi BPJS Kesehatan.
                  </p>
                </div>

                {/* 30% Wants */}
                <div className="bg-white p-4 rounded border-t-4 border-amber-500 shadow-2xs space-y-1">
                  <span className="text-[10px] uppercase font-bold text-amber-800 block">30% Keinginan (Wants)</span>
                  <div className="font-serif text-lg font-bold text-[#5B4035] tabular-nums">
                    Rp {wantsAmount.toLocaleString('id-ID')}
                  </div>
                  <p className="text-[11px] text-gray-500 leading-tight">
                    Hiburan, ngopi, kuliner rekreasi, self-care &amp; perawatan tubuh, hobi santai.
                  </p>
                </div>

                {/* 20% Savings */}
                <div className="bg-white p-4 rounded border-t-4 border-emerald-600 shadow-2xs space-y-1">
                  <span className="text-[10px] uppercase font-bold text-emerald-800 block">20% Tabungan &amp; Investasi</span>
                  <div className="font-serif text-lg font-bold text-[#702B38] tabular-nums">
                    Rp {savingsAmount.toLocaleString('id-ID')}
                  </div>
                  <p className="text-[11px] text-gray-500 leading-tight">
                    Dana darurat likuid, reksa dana pasar uang/pendapatan tetap, emas batangan fisik.
                  </p>
                </div>
              </div>

              {/* Emergency fund target */}
              <div className="bg-white p-3 rounded border border-[#E9DCC3] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div>
                  <span className="text-gray-500 block">Rekomendasi Target Dana Darurat Minimum (6 &times; Kebutuhan Pokok):</span>
                  <strong className="text-sm font-serif text-[#702B38] font-bold">
                    Rp {emergencyFundTarget.toLocaleString('id-ID')}
                  </strong>
                </div>
                <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-1 rounded">
                  Disimpan di rekening terpisah non-kartu debit (anti-impulsif)
                </span>
              </div>
            </div>

            {/* Dana Pensiun & Proteksi Utang */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-1.5">
                <strong className="text-rose-700 block">Pengendalian Utang &amp; Pinjaman Konsumtif:</strong>
                <p className="text-gray-600 leading-relaxed">
                  Staf LUNIA diedukasi untuk menghindari pinjaman online (pinjol) berbunga tinggi dan skema paylater konsumtif. Pembelian barang sekunder harus berlandaskan kemampuan menabung, bukan utang konsumtif.
                </p>
              </div>

              <div className="p-4 bg-white rounded border border-[#E9DCC3] space-y-1.5">
                <strong className="text-emerald-700 block">Perencanaan Hari Tua &amp; Dana Pensiun:</strong>
                <p className="text-gray-600 leading-relaxed">
                  Seluruh staf diikutsertakan dalam program Jaminan Hari Tua (JHT) dan Jaminan Pensiun (JP) BPJS Ketenagakerjaan, serta difasilitasi tabungan DPLK (Dana Pensiun Lembaga Keuangan) mandiri sejak usia muda.
                </p>
              </div>
            </div>
          </div>
        );

      default:
        return <div>Pilih modul di sebelah kiri untuk melihat materi.</div>;
    }
  }
};
