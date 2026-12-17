import React from 'react';
import { useLunia } from '../context/LuniaContext';
import {
  Sparkles,
  Calendar,
  Clock,
  ArrowRight,
  ShieldCheck,
  Heart,
  Star,
  CheckCircle2,
  Flower2,
  Leaf,
  Layers,
  Award,
  ShoppingBag
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const {
    navigateTo,
    openBookingModal,
    treatments,
    packages,
    products,
    setQuickViewProduct,
    addToCart
  } = useLunia();

  // Featured treatments
  const featuredTreatments = treatments.filter(t => t.isFeatured).slice(0, 4);
  // Featured products
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);

  // Demo client testimonials
  const testimonials = [
    {
      name: 'Rania Kartika',
      role: 'Creative Director, Jakarta',
      treatment: 'LUNIA Heritage Ritual',
      comment: 'Pengalaman lulur dan flower bath terbaik yang pernah saya rasakan. Perpaduan aroma rempah Nusantara dan pelayanan terapisnya benar-benar memberikan ketenangan jiwa luar biasa.',
      rating: 5,
      date: 'Desember 2026'
    },
    {
      name: 'Anindya Wibowo',
      role: 'Fashion Entrepreneur',
      treatment: 'LUNIA Facial Glow',
      comment: 'Setelah facial, kulit saya langsung terlihat glowing tanpa rasa perih atau kemerahan sama sekali. Kombinasi deep cleansing dan hidrasinya sangat recommended!',
      rating: 5,
      date: 'November 2026'
    },
    {
      name: 'Farhan Maulana',
      role: 'Architect & Wellness Enthusiast',
      treatment: 'Traditional Body Massage & Foot Spa',
      comment: 'Tempat yang sangat tenang, privat, dan berkelas. Tekanan pijat tradisionalnya tepat meredakan pegal punggung saya setelah berhari-hari di lapangan.',
      rating: 5,
      date: 'November 2026'
    }
  ];

  const whyChooseUs = [
    {
      title: 'Personalized Treatment',
      desc: 'Setiap perawatan dirancang secara individual berdasarkan analisis mendalam profil kulit dan kenyamanan tubuh Anda.',
      icon: Sparkles
    },
    {
      title: 'Professional Service',
      desc: 'Dikelola oleh terapis bersertifikasi CIBTAC serta dokter estetika berlisensi resmi dengan standar higienis klinis.',
      icon: ShieldCheck
    },
    {
      title: 'Quality Ingredients',
      desc: 'Menggunakan bahan botani organik Indonesia terbaik: kunyit keraton, beras melati, lidah buaya, serta minyak atsiri murni.',
      icon: Leaf
    },
    {
      title: 'Modern Beauty Experience',
      desc: 'Mengintegrasikan teknologi dermatologi mutakhir non-invasif untuk hasil peremajaan yang efektif, aman, dan terukur.',
      icon: Layers
    },
    {
      title: 'Indonesian Traditional Wellness',
      desc: 'Menghidupkan kembali kearifan ritual lulur, boreh, pijat Nusantara, dan flower bath keraton yang telah teruji generasi.',
      icon: Award
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* A. Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Dark Vignette Scrim */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/hero_lunia_spa_1797085729704.jpg"
            alt="LUNIA Wellness Spa Sanctuary"
            className="w-full h-full object-cover object-center scale-102 transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/75" />
          <div className="absolute inset-0 bg-[#702B38]/30 mix-blend-multiply" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-white">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#B58A3A]/30 border border-[#B58A3A]/60 rounded-full text-xs font-semibold uppercase tracking-[0.25em] text-[#F7F0DE] mb-6 backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#B58A3A]" />
            <span>Beauty Beyond the Surface</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#FAF6EE] leading-tight mb-6 max-w-4xl mx-auto text-balance">
            Discover Your Beauty, Embrace Your Wellness.
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#E9DCC3] max-w-2xl mx-auto mb-10 font-normal leading-relaxed text-balance">
            LUNIA menyatukan kecanggihan perawatan estetika modern dengan kekayaan tradisi spa keraton Indonesia. Tempat suaka ketenangan untuk meremajakan wajah, memanjakan tubuh, dan memulihkan harmoni jiwa.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => openBookingModal()}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#B58A3A] hover:bg-[#C9A050] text-[#5B4035] text-xs sm:text-sm font-bold tracking-widest uppercase rounded-sm shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Your Experience</span>
            </button>

            <button
              onClick={() => navigateTo('treatments')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/20 text-[#FAF6EE] border border-[#F7F0DE]/50 text-xs sm:text-sm font-semibold tracking-widest uppercase rounded-sm backdrop-blur-xs transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Explore Treatments</span>
              <ArrowRight className="w-4 h-4 text-[#B58A3A]" />
            </button>
          </div>

          {/* Quick trust strip below CTAs */}
          <div className="mt-14 pt-8 border-t border-white/20 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-[#E9DCC3]">
            <div className="flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B58A3A]" />
              <span>100% Certified Therapists</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B58A3A]" />
              <span>Bahan Herbal Organik</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B58A3A]" />
              <span>Private Sanctuary Suites</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B58A3A]" />
              <span>Dokter Medis Berlisensi</span>
            </div>
          </div>
        </div>
      </section>

      {/* B. Brand Introduction Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Visual Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-sm overflow-hidden shadow-xl border-4 border-white">
              <img
                src="/src/assets/images/traditional_lulur_scrub_1797085729377.jpg"
                alt="Tradisi Lulur LUNIA"
                className="w-full h-[440px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#5B4035]/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white text-xs p-4 bg-[#702B38]/85 backdrop-blur-xs rounded-sm border border-[#B58A3A]/40">
                <span className="text-[#B58A3A] font-bold uppercase tracking-wider block text-[10px]">
                  Warisan Budaya Nusantara
                </span>
                <p className="mt-1 leading-snug">
                  "Kecantikan sejati tidak lahir dari paksaan bahan sintetis, melainkan dari pemulihan harmoni alami sel kulit."
                </p>
              </div>
            </div>

            {/* Accent badge */}
            <div className="hidden sm:block absolute -top-4 -right-4 bg-[#B58A3A] text-white p-4 rounded-sm shadow-lg text-center">
              <span className="block font-serif text-2xl font-bold">100%</span>
              <span className="text-[10px] uppercase tracking-wider font-medium">Autentik Herbal</span>
            </div>
          </div>

          {/* Text Story */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A3A]">
                Tentang Suaka Kecantikan LUNIA
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#702B38] leading-tight">
                Harmoni Sempurna Antara Sains Modern dan Warisan Keraton Indonesia.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#5B4035] leading-relaxed">
              LUNIA didirikan atas satu keyakinan mendalam: bahwa perawatan kecantikan sejati harus melampaui lapisan permukaan kulit (<em>Beauty Beyond the Surface</em>). Kami memadukan pendekatan klinis dermatologi modern yang presisi dengan kekayaan tradisi perawatan tubuh Nusantara yang telah disucikan selama berabad-abad.
            </p>

            <p className="text-sm sm:text-base text-[#5B4035] leading-relaxed">
              Mulai dari racikan lulur temugiring, rendaman bunga segar, hingga analisa kulit digital terpadu, setiap sentuhan di LUNIA dirancang untuk memberikan kenyamanan, pemulihan kesehatan kulit, dan ketenangan batin yang seutuhnya.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => navigateTo('about')}
                className="px-6 py-3 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-semibold tracking-wider uppercase rounded-sm transition-colors cursor-pointer flex items-center gap-2"
              >
                <span>Pelajari Filosofi LUNIA</span>
                <ArrowRight className="w-4 h-4 text-[#B58A3A]" />
              </button>
              <button
                onClick={() => navigateTo('consultation')}
                className="px-6 py-3 bg-white hover:bg-[#FAF6EE] text-[#5B4035] border border-[#B58A3A] text-xs font-semibold tracking-wider uppercase rounded-sm transition-colors cursor-pointer"
              >
                Konsultasi bersama LUNA
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* C. Featured Treatments Section */}
      <section className="bg-[#F0E5CF]/60 py-16 border-y border-[#E9DCC3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A3A]">
                Koleksi Layanan Favorit
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#702B38] mt-1">
                Featured Treatments
              </h2>
            </div>

            <button
              onClick={() => navigateTo('treatments')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#702B38] hover:text-[#B58A3A] transition-colors cursor-pointer"
            >
              <span>Lihat Seluruh Menu Layanan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTreatments.map(t => (
              <div
                key={t.id}
                className="bg-white rounded-sm overflow-hidden border border-[#E9DCC3] shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-[#702B38]/90 text-white text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-xs">
                      {t.categoryLabel}
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#B58A3A]" />
                        {t.durationMin} Menit
                      </span>
                      <span className="font-bold text-[#702B38] tabular-nums text-sm">
                        Rp {t.price.toLocaleString('id-ID')}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-[#5B4035] group-hover:text-[#702B38] transition-colors">
                      {t.name}
                    </h3>

                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                      {t.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => openBookingModal(t.id)}
                    className="w-full py-2.5 bg-[#FAF6EE] hover:bg-[#702B38] text-[#702B38] hover:text-white border border-[#B58A3A]/50 text-xs font-semibold tracking-wider uppercase rounded-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#B58A3A]" />
                    <span>Book Treatment</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. Signature Experience (The 3 Exclusive Packages) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A3A]">
            Paket Perawatan Eksklusif
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#702B38]">
            LUNIA Signature Packages
          </h2>
          <p className="text-sm text-[#5B4035]">
            Tiga kurasi ritual istimewa yang menggabungkan layanan terbaik dengan efisiensi waktu dan harga spesial.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {packages.map(pkg => (
            <div
              key={pkg.id}
              className="bg-white rounded-sm border border-[#B58A3A]/40 shadow-sm overflow-hidden flex flex-col justify-between relative group hover:border-[#702B38] transition-colors"
            >
              <div>
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <span className="absolute top-3 right-3 bg-[#B58A3A] text-white text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-xs shadow-xs">
                    {pkg.badge}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[11px] text-[#E9DCC3] font-medium block">
                      {pkg.tagline}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-white">
                      {pkg.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {pkg.description}
                  </p>

                  <div className="space-y-2 border-t border-b border-[#E9DCC3] py-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#702B38] block">
                      Rangkaian Layanan Termasuk:
                    </span>
                    <ul className="space-y-1.5 text-xs text-[#5B4035]">
                      {pkg.includedServices.map((srv, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#B58A3A] shrink-0 mt-0.5" />
                          <span>{srv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-[11px] text-gray-400 block line-through tabular-nums">
                        Rp {pkg.originalPrice.toLocaleString('id-ID')}
                      </span>
                      <span className="text-2xl font-serif font-bold text-[#702B38] tabular-nums">
                        Rp {pkg.price.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <span className="text-xs text-gray-500 font-medium">
                      Estimasi: {pkg.durationMin} Menit
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => openBookingModal(undefined, pkg.id)}
                  className="w-full py-3 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-semibold tracking-wider uppercase rounded-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-[#B58A3A]" />
                  <span>Reservasi Paket Ini</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* E. Featured Products Section */}
      <section className="bg-[#FAF6EE] py-16 border-y border-[#E9DCC3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A3A]">
                Perawatan Mandiri di Rumah
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#702B38] mt-1">
                LUNIA Artisanal Skincare &amp; Bodycare
              </h2>
            </div>

            <button
              onClick={() => navigateTo('shop')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#702B38] hover:text-[#B58A3A] transition-colors cursor-pointer"
            >
              <span>Buka Seluruh Toko Online</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(prod => (
              <div
                key={prod.id}
                className="bg-white rounded-sm border border-[#E9DCC3] overflow-hidden flex flex-col justify-between group shadow-2xs hover:shadow-md transition-all"
              >
                <div>
                  <div className="relative h-56 bg-[#F7F0DE] overflow-hidden flex items-center justify-center p-4">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="max-h-48 object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                    {prod.isBestSeller && (
                      <span className="absolute top-3 left-3 bg-[#B58A3A] text-white text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-xs">
                        Best Seller
                      </span>
                    )}
                  </div>

                  <div className="p-4 space-y-1.5">
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest block">
                      {prod.categoryLabel}
                    </span>
                    <h3 className="font-serif text-base font-bold text-[#5B4035] group-hover:text-[#702B38] transition-colors truncate">
                      {prod.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-semibold text-gray-800">{prod.rating}</span>
                      <span className="text-gray-400">({prod.reviewsCount})</span>
                    </div>
                    <div className="pt-1 flex items-baseline gap-2">
                      <span className="text-base font-bold font-serif text-[#702B38] tabular-nums">
                        Rp {prod.price.toLocaleString('id-ID')}
                      </span>
                      {prod.originalPrice && (
                        <span className="text-xs text-gray-400 line-through tabular-nums">
                          Rp {prod.originalPrice.toLocaleString('id-ID')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setQuickViewProduct(prod)}
                    className="py-2 text-[11px] font-semibold tracking-wider text-[#5B4035] border border-[#E9DCC3] rounded-xs hover:bg-[#FAF6EE] transition-colors cursor-pointer"
                  >
                    Detail
                  </button>
                  <button
                    onClick={() => addToCart(prod, 1)}
                    className="py-2 text-[11px] font-semibold tracking-wider bg-[#702B38] hover:bg-[#5B4035] text-white rounded-xs transition-colors cursor-pointer flex items-center justify-center gap-1"
                  >
                    <ShoppingBag className="w-3 h-3" />
                    <span>+ Beli</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Why Choose LUNIA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A3A]">
            Standar Keunggulan Kami
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#702B38]">
            Why Choose LUNIA
          </h2>
          <p className="text-sm text-[#5B4035]">
            Dedikasi tanpa kompromi untuk kenyamanan, kemurnian bahan, dan keselamatan estetika Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {whyChooseUs.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={i}
                className="bg-white p-6 rounded-sm border border-[#E9DCC3] space-y-3 hover:border-[#B58A3A] transition-colors shadow-2xs"
              >
                <div className="w-10 h-10 rounded bg-[#FAF6EE] text-[#702B38] flex items-center justify-center border border-[#B58A3A]/30">
                  <Icon className="w-5 h-5 text-[#702B38]" />
                </div>
                <h3 className="font-serif text-base font-bold text-[#702B38]">
                  {pillar.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* G. Testimonials Section */}
      <section className="bg-[#702B38] text-[#F7F0DE] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A3A]">
              Testimoni Pelanggan
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Suara Mereka yang Telah Merasakan LUNIA
            </h2>
            <p className="text-xs text-[#E9DCC3]/80">
              *Ulasan representatif pelanggan terverifikasi (Konten DEMO)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testi, idx) => (
              <div
                key={idx}
                className="bg-[#5B4035]/80 p-6 rounded-sm border border-[#B58A3A]/30 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-[#B58A3A]">
                    {[...Array(testi.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-[#F7F0DE] leading-relaxed italic">
                    "{testi.comment}"
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <h4 className="font-serif font-bold text-sm text-[#FAF6EE]">
                    {testi.name}
                  </h4>
                  <span className="text-[11px] text-[#B58A3A] block">
                    {testi.role}
                  </span>
                  <span className="text-[10px] text-gray-300 block mt-0.5">
                    Layanan: {testi.treatment}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. Call To Action Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF6EE] border-2 border-[#B58A3A] p-8 sm:p-12 rounded-sm text-center space-y-6 shadow-md">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A3A]">
              Awal Dari Transformasi Ketenangan Anda
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#702B38]">
              Siap Merasakan Pengalaman Perawatan Holistik LUNIA?
            </h2>
            <p className="text-sm text-[#5B4035] leading-relaxed">
              Jadwalkan kunjungan Anda sekarang atau lakukan konsultasi kulit gratis secara online untuk mendapatkan rekomendasi regimen yang paling sesuai dengan kebutuhan unik Anda.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => openBookingModal()}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-bold tracking-widest uppercase rounded-sm shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4 text-[#B58A3A]" />
              <span>Reservasi Kunjungan Sekarang</span>
            </button>
            <button
              onClick={() => navigateTo('consultation')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-[#F7F0DE] text-[#702B38] border border-[#702B38] text-xs font-bold tracking-widest uppercase rounded-sm transition-colors cursor-pointer"
            >
              Konsultasi bersama LUNA
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
