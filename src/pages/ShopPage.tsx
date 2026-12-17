import React, { useState, useMemo } from 'react';
import { useLunia } from '../context/LuniaContext';
import { Product, ProductCategory } from '../types';
import {
  Search,
  Filter,
  ShoppingBag,
  Star,
  Heart,
  Eye,
  ArrowUpDown,
  Tag,
  Sparkles,
  ShieldCheck,
  Check
} from 'lucide-react';

export const ShopPage: React.FC = () => {
  const {
    products,
    addToCart,
    setQuickViewProduct,
    toggleWishlist,
    customerProfile,
    setCartDrawerOpen
  } = useLunia();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priceSort, setPriceSort] = useState<'default' | 'low-to-high' | 'high-to-low'>('default');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);

  const categories = [
    { id: 'all', label: 'Semua Produk' },
    { id: 'facial-skincare', label: 'Facial Skincare' },
    { id: 'traditional-lulur', label: 'Traditional Lulur' },
    { id: 'herbal-body-scrub', label: 'Herbal Body Scrub' },
    { id: 'body-moisturizer', label: 'Body Moisturizer' },
    { id: 'gift-sets', label: 'Gift Sets & Bundles' }
  ];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory);
    }

    // In stock filter
    if (inStockOnly) {
      result = result.filter(p => p.stock > 0);
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q)
      );
    }

    // Price sort
    if (priceSort === 'low-to-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (priceSort === 'high-to-low') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, activeCategory, searchQuery, priceSort, inStockOnly]);

  return (
    <div className="space-y-16 pb-20">
      {/* Header Banner */}
      <section className="bg-[#702B38] text-[#F7F0DE] py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B58A3A] block">
            Koleksi Perawatan Botani Mandiri
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-white">
            LUNIA Skincare &amp; Body Apothecary
          </h1>
          <p className="text-sm sm:text-base text-[#E9DCC3] max-w-2xl mx-auto">
            Hadirkan keanggunan ritual kecantikan spa ke dalam rumah Anda. Diramu dengan kemurnian ekstrak tanaman Nusantara dan formulasi dermatologis ramah skin barrier.
          </p>
        </div>
      </section>

      {/* Main Catalog View */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Filter Bar */}
        <div className="bg-white p-5 rounded-sm border border-[#E9DCC3] shadow-xs space-y-4">
          {/* Categories Tab */}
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

          {/* Controls Strip */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-1">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Cari produk LUNIA..."
                className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded-xs pl-9 pr-3 py-2 text-xs text-[#5B4035] focus:outline-hidden"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 w-full md:w-auto text-xs text-gray-600">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={e => setInStockOnly(e.target.checked)}
                  className="rounded text-[#702B38] accent-[#702B38]"
                />
                <span>Hanya Stok Tersedia</span>
              </label>

              <div className="flex items-center gap-1.5">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#B58A3A]" />
                <span>Urutkan:</span>
                <select
                  value={priceSort}
                  onChange={e => setPriceSort(e.target.value as any)}
                  className="bg-[#FAF6EE] border border-[#E9DCC3] rounded-xs px-2.5 py-1 text-xs text-[#5B4035] focus:outline-hidden cursor-pointer"
                >
                  <option value="default">Terpopuler</option>
                  <option value="low-to-high">Harga Termurah</option>
                  <option value="high-to-low">Harga Tertinggi</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs text-gray-500 font-medium">
              Menampilkan {filteredProducts.length} produk
            </span>

            {/* Quick Cart summary trigger */}
            <button
              onClick={() => setCartDrawerOpen(true)}
              className="text-xs font-semibold text-[#702B38] hover:text-[#B58A3A] flex items-center gap-1 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Buka Keranjang Belanja</span>
            </button>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white p-12 text-center rounded border border-[#E9DCC3] space-y-3">
              <p className="text-base text-gray-600">
                Tidak ada produk yang cocok dengan pencarian Anda.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                  setInStockOnly(false);
                }}
                className="px-4 py-2 bg-[#702B38] text-white text-xs rounded uppercase font-semibold"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map(prod => {
                const isFavorited = customerProfile.wishlistProductIds.includes(prod.id);
                return (
                  <div
                    key={prod.id}
                    className="bg-white rounded-sm border border-[#E9DCC3] shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                  >
                    <div>
                      {/* Image container */}
                      <div className="relative h-60 bg-[#F7F0DE] overflow-hidden flex items-center justify-center p-4">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="max-h-52 object-contain group-hover:scale-105 transition-transform duration-500"
                        />

                        {prod.isBestSeller && (
                          <span className="absolute top-3 left-3 bg-[#B58A3A] text-white text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-xs">
                            Best Seller
                          </span>
                        )}

                        {/* Favorite button */}
                        <button
                          onClick={() => toggleWishlist(prod.id)}
                          className={`absolute top-3 right-3 p-1.5 rounded-full bg-white/90 shadow-2xs transition-colors cursor-pointer ${
                            isFavorited ? 'text-rose-600' : 'text-gray-400 hover:text-rose-500'
                          }`}
                          title="Simpan ke favorit"
                        >
                          <Heart className={`w-3.5 h-3.5 ${isFavorited ? 'fill-current' : ''}`} />
                        </button>

                        {/* Quick View overlay button */}
                        <button
                          onClick={() => setQuickViewProduct(prod)}
                          className="absolute bottom-3 left-3 right-3 py-1.5 bg-white/90 hover:bg-white text-[#5B4035] text-[11px] font-semibold tracking-wider uppercase rounded-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#B58A3A]" />
                          <span>Quick View</span>
                        </button>
                      </div>

                      {/* Info */}
                      <div className="p-4 space-y-1.5">
                        <div className="flex items-center justify-between text-[10px] text-gray-400 uppercase tracking-wider">
                          <span>{prod.categoryLabel}</span>
                          <span>{prod.volume}</span>
                        </div>

                        <h3
                          onClick={() => setQuickViewProduct(prod)}
                          className="font-serif text-base font-bold text-[#5B4035] group-hover:text-[#702B38] transition-colors truncate cursor-pointer"
                        >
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

                        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed pt-1">
                          {prod.description}
                        </p>
                      </div>
                    </div>

                    {/* Action */}
                    <div className="p-4 pt-0">
                      <button
                        onClick={() => addToCart(prod, 1)}
                        disabled={prod.stock <= 0}
                        className={`w-full py-2.5 text-xs font-semibold tracking-wider uppercase rounded-xs transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                          prod.stock <= 0
                            ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                            : 'bg-[#702B38] hover:bg-[#5B4035] text-white shadow-xs'
                        }`}
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-[#B58A3A]" />
                        <span>{prod.stock > 0 ? '+ Tambah ke Keranjang' : 'Stok Habis'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
