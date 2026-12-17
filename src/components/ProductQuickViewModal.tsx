import React, { useState } from 'react';
import { useLunia } from '../context/LuniaContext';
import {
  X,
  Star,
  ShoppingBag,
  Heart,
  Check,
  Sparkles,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export const ProductQuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    customerProfile
  } = useLunia();

  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);

  if (!quickViewProduct) return null;

  const isFavorited = customerProfile.wishlistProductIds.includes(quickViewProduct.id);

  const handleAdd = () => {
    addToCart(quickViewProduct, quantity);
    setAddedAnimation(true);
    setTimeout(() => {
      setAddedAnimation(false);
      setQuickViewProduct(null);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-[#FAF6EE] rounded max-w-3xl w-full overflow-hidden shadow-2xl border border-[#B58A3A]/40 relative my-6">
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-white/80 text-gray-700 hover:text-black hover:bg-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Product Image */}
          <div className="relative bg-[#F7F0DE] p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#E9DCC3]">
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              className="max-h-72 w-full object-contain rounded drop-shadow-md"
            />
            {quickViewProduct.isBestSeller && (
              <span className="absolute top-4 left-4 text-[10px] uppercase font-bold tracking-wider bg-[#B58A3A] text-white px-2 py-0.5 rounded">
                Best Seller
              </span>
            )}
          </div>

          {/* Right: Details & Action */}
          <div className="p-6 flex flex-col justify-between max-h-[80vh] overflow-y-auto">
            <div className="space-y-4">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#B58A3A] font-semibold block">
                  {quickViewProduct.categoryLabel} &bull; {quickViewProduct.volume}
                </span>
                <h3 className="font-serif text-xl font-bold text-[#702B38] mt-1">
                  {quickViewProduct.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-2 text-xs">
                  <div className="flex items-center text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="font-bold ml-1 text-gray-800">{quickViewProduct.rating}</span>
                  </div>
                  <span className="text-gray-400">&bull;</span>
                  <span className="text-gray-500">
                    {quickViewProduct.reviewsCount} Ulasan Terverifikasi
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl font-bold font-serif text-[#702B38] tabular-nums">
                  Rp {quickViewProduct.price.toLocaleString('id-ID')}
                </span>
                {quickViewProduct.originalPrice && (
                  <span className="text-sm text-gray-400 line-through tabular-nums">
                    Rp {quickViewProduct.originalPrice.toLocaleString('id-ID')}
                  </span>
                )}
              </div>

              <p className="text-xs text-[#5B4035] leading-relaxed">
                {quickViewProduct.description}
              </p>

              {/* Key Ingredients */}
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#702B38] mb-1.5">
                  Bahan Utama Botani:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {quickViewProduct.keyIngredients.map(ing => (
                    <span
                      key={ing}
                      className="text-[11px] bg-white border border-[#E9DCC3] text-[#5B4035] px-2 py-0.5 rounded"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* How to use */}
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#702B38] mb-1">
                  Cara Penggunaan:
                </h4>
                <p className="text-xs text-gray-600 italic">
                  {quickViewProduct.howToUse}
                </p>
              </div>

              {/* Stock status */}
              <div className="text-xs">
                {quickViewProduct.stock > 0 ? (
                  <span className="text-emerald-700 font-medium flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Stok Tersedia ({quickViewProduct.stock} unit)
                  </span>
                ) : (
                  <span className="text-red-600 font-medium">Stok Habis Sementara</span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-6 border-t border-[#E9DCC3] flex items-center gap-3">
              {/* Stepper */}
              <div className="flex items-center border border-[#B58A3A]/40 rounded bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-2.5 py-1.5 text-xs text-gray-600 hover:text-black cursor-pointer"
                >
                  -
                </button>
                <span className="px-2 text-xs font-semibold tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(q => Math.min(quickViewProduct.stock, q + 1))}
                  className="px-2.5 py-1.5 text-xs text-gray-600 hover:text-black cursor-pointer"
                >
                  +
                </button>
              </div>

              {/* Add to cart button */}
              <button
                type="button"
                onClick={handleAdd}
                disabled={quickViewProduct.stock <= 0}
                className="flex-1 py-2.5 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-semibold tracking-wider uppercase rounded transition-colors shadow-xs cursor-pointer flex items-center justify-center gap-2"
              >
                {addedAnimation ? (
                  <>
                    <Check className="w-4 h-4 text-[#B58A3A]" />
                    <span>Tersimpan di Keranjang!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#B58A3A]" />
                    <span>Tambahkan ke Keranjang</span>
                  </>
                )}
              </button>

              {/* Wishlist toggle */}
              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct.id)}
                className={`p-2.5 rounded border transition-colors cursor-pointer ${
                  isFavorited
                    ? 'bg-rose-50 border-rose-300 text-rose-600'
                    : 'bg-white border-[#E9DCC3] text-gray-400 hover:text-rose-600'
                }`}
                title={isFavorited ? 'Hapus dari favorit' : 'Tambah ke favorit'}
              >
                <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
