import React, { useState } from 'react';
import { useLunia } from '../context/LuniaContext';
import { JournalArticle } from '../types';
import {
  Clock,
  User,
  Calendar,
  ArrowRight,
  Sparkles,
  BookOpen,
  X,
  Share2
} from 'lucide-react';

export const JournalPage: React.FC = () => {
  const { articles, openBookingModal } = useLunia();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);

  const categories = [
    { id: 'all', label: 'Semua Artikel' },
    { id: 'Traditional Indonesian Beauty', label: 'Traditional Indonesian Beauty' },
    { id: 'Skincare Education', label: 'Skincare Education' },
    { id: 'Wellness & Self Care', label: 'Wellness & Self Care' },
    { id: 'Face Care', label: 'Face Care' },
    { id: 'Body Care', label: 'Body Care' },
    { id: 'Beauty Ingredients', label: 'Beauty Ingredients' }
  ];

  const filteredArticles = activeCategory === 'all'
    ? articles
    : articles.filter(a => a.category === activeCategory);

  return (
    <div className="space-y-16 pb-20">
      {/* Header Banner */}
      <section className="bg-[#702B38] text-[#F7F0DE] py-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B58A3A] block">
            Jurnal Kecantikan &amp; Kearifan Budaya
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-white">
            LUNIA Journal &amp; Education
          </h1>
          <p className="text-sm sm:text-base text-[#E9DCC3] max-w-2xl mx-auto">
            Wawasan terkurasi mengenai rahasia perawatan tradisi Indonesia, panduan dermatologi modern, serta gaya hidup wellness holistik.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Category Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#E9DCC3] no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#702B38] text-white shadow-xs'
                  : 'bg-white text-[#5B4035] hover:bg-[#FAF6EE] border border-[#E9DCC3]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map(art => (
            <article
              key={art.id}
              onClick={() => setSelectedArticle(art)}
              className="bg-white rounded-sm border border-[#E9DCC3] shadow-xs hover:shadow-md transition-all overflow-hidden cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#702B38]/90 text-white text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-xs">
                    {art.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>{art.date}</span>
                    <span>&bull;</span>
                    <span>{art.readTime}</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-[#5B4035] group-hover:text-[#702B38] transition-colors leading-snug">
                    {art.title}
                  </h3>

                  <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between text-xs font-semibold text-[#702B38] border-t border-gray-100 mt-4">
                <span className="text-[11px] text-gray-500 font-normal">
                  Oleh: {art.author}
                </span>
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Detail Reading Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-sm max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#B58A3A]/40 my-6 relative">
            <button
              onClick={() => setSelectedArticle(null)}
              className="sticky top-4 right-4 float-right z-10 p-2 rounded-full bg-white/90 text-gray-700 hover:text-black hover:bg-white shadow-md cursor-pointer ml-auto mr-4 mt-4"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-72 w-full overflow-hidden">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[11px] uppercase tracking-widest text-[#B58A3A] font-bold block mb-1">
                  {selectedArticle.category}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  {selectedArticle.title}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-gray-500 border-b border-gray-100 pb-4">
                <div className="flex items-center gap-3">
                  <span>Penulis: <strong className="text-[#5B4035]">{selectedArticle.author}</strong></span>
                  <span>&bull;</span>
                  <span>{selectedArticle.date}</span>
                </div>
                <span>{selectedArticle.readTime}</span>
              </div>

              {/* Body Content */}
              <div className="prose max-w-none text-sm text-[#5B4035] space-y-4 leading-relaxed font-sans">
                {selectedArticle.content.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {/* Tags */}
              <div className="pt-4 border-t border-gray-100 flex flex-wrap gap-2">
                {selectedArticle.tags.map(tag => (
                  <span
                    key={tag}
                    className="text-[11px] bg-[#FAF6EE] text-[#702B38] px-2.5 py-1 rounded border border-[#E9DCC3]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Bottom booking teaser */}
              <div className="bg-[#FAF6EE] p-6 rounded border border-[#B58A3A]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-serif font-bold text-base text-[#702B38]">
                    Ingin Merasakan Ritual Ini Secara Langsung?
                  </h4>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Reservasi pengalaman spa lulur autentik LUNIA sekarang.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSelectedArticle(null);
                    openBookingModal();
                  }}
                  className="px-5 py-2.5 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-semibold uppercase tracking-wider rounded cursor-pointer whitespace-nowrap"
                >
                  Book Experience
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
