import React, { useState, useMemo } from 'react';
import { useLunia } from '../context/LuniaContext';
import { TreatmentCategory, Treatment } from '../types';
import {
  Clock,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Search,
  Filter,
  Sparkles,
  ArrowUpDown
} from 'lucide-react';

export const TreatmentsPage: React.FC = () => {
  const { treatments, packages, openBookingModal } = useLunia();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priceSort, setPriceSort] = useState<'default' | 'low-to-high' | 'high-to-low'>('default');

  const categories = [
    { id: 'all', label: 'Semua Layanan' },
    { id: 'packages', label: 'Signature Packages' },
    { id: 'face', label: 'Face Rituals' },
    { id: 'body', label: 'Body Rituals' },
    { id: 'hand-foot', label: 'Hand & Foot Care' },
    { id: 'aesthetic', label: 'Aesthetic Services' },
    { id: 'consultation', label: 'Consultation' }
  ];

  // Filter and sort logic
  const filteredTreatments = useMemo(() => {
    let result = [...treatments];

    // Category filter
    if (activeCategory !== 'all' && activeCategory !== 'packages') {
      result = result.filter(t => t.category === activeCategory);
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        t =>
          t.name.toLowerCase().includes(q) ||
          t.shortDesc.toLowerCase().includes(q) ||
          t.categoryLabel.toLowerCase().includes(q)
      );
    }

    // Sort
    if (priceSort === 'low-to-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (priceSort === 'high-to-low') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [treatments, activeCategory, searchQuery, priceSort]);

  const showPackages = activeCategory === 'all' || activeCategory === 'packages';

  return (
    <div className="space-y-16 pb-20">
      {/* Header Banner */}
      <section className="bg-[#702B38] text-[#F7F0DE] py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B58A3A] block">
            Katalog Perawatan Menyeluruh
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-white">
            Treatments &amp; Rituals Menu
          </h1>
          <p className="text-sm sm:text-base text-[#E9DCC3] max-w-2xl mx-auto">
            Dari ritual lulur keraton hingga konsultasi dermatologi estetika modern. Temukan pengalaman relaksasi dan pemulihan kesehatan kulit yang Anda dambakan.
          </p>
        </div>
      </section>

      {/* Main Catalog Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Filter & Search Bar */}
        <div className="bg-white p-5 rounded-sm border border-[#E9DCC3] shadow-xs space-y-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-gray-100 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#702B38] text-white shadow-xs'
                    : 'bg-[#FAF6EE] text-[#5B4035] hover:bg-[#E9DCC3]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search & Price Sort Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Cari perawatan (cth: facial, lulur, massage)..."
                className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded-xs pl-9 pr-3 py-2 text-xs text-[#5B4035] focus:outline-hidden"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <ArrowUpDown className="w-4 h-4 text-[#B58A3A]" />
              <span className="text-xs text-gray-500 whitespace-nowrap">Urutkan Harga:</span>
              <select
                value={priceSort}
                onChange={e => setPriceSort(e.target.value as any)}
                className="bg-[#FAF6EE] border border-[#E9DCC3] rounded-xs px-3 py-1.5 text-xs text-[#5B4035] focus:outline-hidden cursor-pointer"
              >
                <option value="default">Rekomendasi</option>
                <option value="low-to-high">Harga: Terendah ke Tertinggi</option>
                <option value="high-to-low">Harga: Tertinggi ke Terendah</option>
              </select>
            </div>
          </div>
        </div>

        {/* SECTION: Signature Packages (When appropriate) */}
        {showPackages && !searchQuery && (
          <section className="space-y-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#B58A3A]" />
              <h2 className="font-serif text-2xl font-bold text-[#702B38]">
                Signature Packages Eksklusif LUNIA
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {packages.map(pkg => (
                <div
                  key={pkg.id}
                  className="bg-white rounded-sm border border-[#B58A3A]/40 shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={pkg.image}
                        alt={pkg.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 bg-[#B58A3A] text-white text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-xs">
                        {pkg.badge}
                      </span>
                    </div>

                    <div className="p-5 space-y-3">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#B58A3A] font-semibold">
                          {pkg.tagline}
                        </span>
                        <h3 className="font-serif text-xl font-bold text-[#702B38]">
                          {pkg.name}
                        </h3>
                      </div>

                      <p className="text-xs text-gray-600 leading-relaxed">
                        {pkg.description}
                      </p>

                      <div className="space-y-1.5 pt-2 border-t border-gray-100">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#5B4035] block">
                          Termasuk:
                        </span>
                        {pkg.includedServices.map((srv, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 text-xs text-gray-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#B58A3A] shrink-0 mt-0.5" />
                            <span>{srv}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-5 pt-0 border-t border-gray-100 mt-4 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-xs text-gray-400 line-through tabular-nums block">
                          Rp {pkg.originalPrice.toLocaleString('id-ID')}
                        </span>
                        <span className="text-xl font-serif font-bold text-[#702B38] tabular-nums">
                          Rp {pkg.price.toLocaleString('id-ID')}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 font-medium">
                        {pkg.durationMin} Menit
                      </span>
                    </div>

                    <button
                      onClick={() => openBookingModal(undefined, pkg.id)}
                      className="w-full py-2.5 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-semibold tracking-wider uppercase rounded-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#B58A3A]" />
                      <span>Book Package</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION: Catalog Treatments */}
        {activeCategory !== 'packages' && (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-[#702B38]">
                {activeCategory === 'all'
                  ? 'Seluruh Menu Layanan'
                  : categories.find(c => c.id === activeCategory)?.label}
              </h2>
              <span className="text-xs text-gray-500">
                Menampilkan {filteredTreatments.length} layanan
              </span>
            </div>

            {/* Medical Disclaimer Banner if on aesthetic category */}
            {activeCategory === 'aesthetic' && (
              <div className="bg-[#FAF0E6] border border-[#B58A3A] p-4 rounded text-xs text-[#5B4035] flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#B58A3A] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#702B38] mb-1">
                    Protokol Pelayanan Medis &amp; Estetika LUNIA:
                  </h4>
                  <p className="leading-relaxed">
                    Sesuai dengan regulasi pelayanan kesehatan yang berlaku, tindakan medis estetika seperti injeksi Botox, laser, atau chemical peel medis tidak dapat dipesan secara otomatis tanpa penilaian fisik langsung oleh dokter berizin resmi (SIP aktif). Reservasi yang Anda buat adalah sesi konsultasi dan diagnosis awal.
                  </p>
                </div>
              </div>
            )}

            {filteredTreatments.length === 0 ? (
              <div className="bg-white p-12 text-center rounded border border-[#E9DCC3] space-y-3">
                <p className="text-base text-gray-600">
                  Tidak ditemukan layanan yang sesuai dengan pencarian "{searchQuery}".
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="px-4 py-2 bg-[#702B38] text-white text-xs rounded uppercase font-semibold"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTreatments.map(t => (
                  <div
                    key={t.id}
                    className="bg-white rounded-sm border border-[#E9DCC3] shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                  >
                    <div>
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={t.image}
                          alt={t.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 bg-[#702B38]/90 text-white text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-xs">
                          {t.categoryLabel}
                        </span>
                        {t.isMedical && (
                          <span className="absolute top-3 right-3 bg-[#B58A3A] text-white text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-xs flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" />
                            <span>Medis Berizin</span>
                          </span>
                        )}
                      </div>

                      <div className="p-5 space-y-3">
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#B58A3A]" />
                            {t.durationMin} Menit
                          </span>
                          <span className="text-base font-bold font-serif text-[#702B38] tabular-nums">
                            Rp {t.price.toLocaleString('id-ID')}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-serif text-lg font-bold text-[#5B4035] group-hover:text-[#702B38] transition-colors">
                            {t.name}
                          </h3>
                          <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                            {t.shortDesc}
                          </p>
                        </div>

                        {/* Benefits list */}
                        <div className="space-y-1 pt-2 border-t border-gray-100">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#B58A3A] block">
                            Manfaat Utama:
                          </span>
                          <ul className="space-y-1 text-xs text-gray-700">
                            {t.benefits.slice(0, 3).map((b, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#B58A3A] shrink-0 mt-0.5" />
                                <span className="line-clamp-1">{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Recommended for note */}
                        <div className="text-[11px] text-gray-500 italic bg-[#FAF6EE] p-2 rounded">
                          <strong>Cocok untuk:</strong> {t.recommendedFor}
                        </div>
                      </div>
                    </div>

                    <div className="p-5 pt-0">
                      <button
                        onClick={() => openBookingModal(t.id)}
                        className="w-full py-2.5 bg-[#FAF6EE] hover:bg-[#702B38] text-[#702B38] hover:text-white border border-[#B58A3A]/40 text-xs font-semibold tracking-wider uppercase rounded-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#B58A3A]" />
                        <span>Book Now</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};
