import React, { useState } from 'react';
import { useLunia } from '../context/LuniaContext';
import {
  User,
  Calendar,
  ShoppingBag,
  Heart,
  FileText,
  Clock,
  Sparkles,
  Award,
  CheckCircle2,
  XCircle,
  Truck,
  Edit,
  Save,
  Trash2,
  ChevronRight
} from 'lucide-react';

export const CustomerAccountPage: React.FC = () => {
  const {
    customerProfile,
    updateProfile,
    bookings,
    orders,
    products,
    consultations,
    cancelCustomerBooking,
    openBookingModal,
    addToCart,
    navigateTo
  } = useLunia();

  // Tab: 'profile' | 'bookings' | 'orders' | 'wishlist' | 'consultations'
  const [activeTab, setActiveTab] = useState<'profile' | 'bookings' | 'orders' | 'wishlist' | 'consultations'>('profile');

  // Edit profile form
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(customerProfile.name);
  const [editPhone, setEditPhone] = useState(customerProfile.phone);
  const [editSkinType, setEditSkinType] = useState(customerProfile.skinType);
  const [editAddress, setEditAddress] = useState(customerProfile.address);

  // Filter bookings for this customer
  const myBookings = bookings.filter(
    b => b.customerEmail.toLowerCase() === customerProfile.email.toLowerCase() || b.isDemo
  );

  // Filter orders for this customer
  const myOrders = orders.filter(
    o => o.customerEmail.toLowerCase() === customerProfile.email.toLowerCase() || o.isDemo
  );

  // Filter wishlist products
  const wishlistProducts = products.filter(p =>
    customerProfile.wishlistProductIds.includes(p.id)
  );

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: editName,
      phone: editPhone,
      skinType: editSkinType,
      address: editAddress
    });
    setIsEditing(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Account Header Strip */}
      <div className="bg-[#FAF6EE] border border-[#B58A3A]/40 p-6 sm:p-8 rounded-sm shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#702B38] text-white flex items-center justify-center font-serif text-2xl font-bold shadow-sm">
            {customerProfile.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-2xl font-bold text-[#702B38]">
                {customerProfile.name}
              </h1>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-[#B58A3A] text-white rounded">
                Tier: {customerProfile.membershipTier}
              </span>
            </div>
            <p className="text-xs text-gray-600 mt-0.5">
              {customerProfile.email} &bull; {customerProfile.phone}
            </p>
          </div>
        </div>

        {/* Loyalty Points Badge */}
        <div className="bg-white p-4 rounded border border-[#E9DCC3] flex items-center gap-4 self-stretch md:self-auto justify-between md:justify-start">
          <div>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest block font-bold">
              LUNIA Privé Rewards
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="font-serif text-2xl font-bold text-[#702B38] tabular-nums">
                {customerProfile.loyaltyPoints}
              </span>
              <span className="text-xs text-[#B58A3A] font-semibold">Poin</span>
            </div>
          </div>
          <Award className="w-8 h-8 text-[#B58A3A] shrink-0" />
        </div>
      </div>

      {/* Main Grid: Navigation tabs + Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar Tabs */}
        <div className="lg:col-span-3 space-y-1">
          {[
            { id: 'profile', label: 'Profil Saya', icon: User, count: null },
            { id: 'bookings', label: 'Riwayat Reservasi', icon: Calendar, count: myBookings.length },
            { id: 'orders', label: 'Riwayat Pesanan', icon: ShoppingBag, count: myOrders.length },
            { id: 'wishlist', label: 'Produk Favorit', icon: Heart, count: wishlistProducts.length },
            { id: 'consultations', label: 'Riwayat Konsultasi', icon: FileText, count: consultations.length }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center justify-between p-3.5 text-xs font-semibold rounded-xs transition-colors cursor-pointer text-left ${
                  isActive
                    ? 'bg-[#702B38] text-white shadow-xs'
                    : 'bg-white text-[#5B4035] hover:bg-[#FAF6EE] border border-[#E9DCC3]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#B58A3A]' : 'text-gray-400'}`} />
                  <span>{tab.label}</span>
                </div>
                {tab.count !== null && (
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-bold tabular-nums ${
                      isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Content Area */}
        <div className="lg:col-span-9 bg-white p-6 sm:p-8 rounded-sm border border-[#E9DCC3] shadow-xs">
          {/* TAB 1: Profile View / Edit */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#702B38]">
                    Data Pribadi Pelanggan
                  </h2>
                  <p className="text-xs text-gray-500">
                    Kelola data kontak dan preferensi kecantikan Anda.
                  </p>
                </div>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#702B38] border border-[#702B38] rounded hover:bg-[#FAF6EE] transition-colors cursor-pointer"
                  >
                    <Edit className="w-3.5 h-3.5" />
                    <span>Ubah Profil</span>
                  </button>
                )}
              </div>

              {isEditing ? (
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        value={editName}
                        onChange={e => setEditName(e.target.value)}
                        className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded p-2 text-xs text-[#5B4035]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Nomor Telepon / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={editPhone}
                        onChange={e => setEditPhone(e.target.value)}
                        className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded p-2 text-xs text-[#5B4035]"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Karakteristik / Tipe Kulit
                    </label>
                    <input
                      type="text"
                      value={editSkinType}
                      onChange={e => setEditSkinType(e.target.value)}
                      className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded p-2 text-xs text-[#5B4035]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Alamat Pengiriman Utama
                    </label>
                    <textarea
                      rows={2}
                      value={editAddress}
                      onChange={e => setEditAddress(e.target.value)}
                      className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded p-2 text-xs text-[#5B4035]"
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#702B38] text-white text-xs font-semibold rounded hover:bg-[#5B4035] cursor-pointer flex items-center gap-1.5"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Simpan Perubahan</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 border border-gray-300 text-xs text-gray-600 rounded hover:bg-gray-50 cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                  <div className="space-y-1">
                    <span className="text-gray-400 block uppercase tracking-wider text-[10px]">Nama Lengkap</span>
                    <span className="font-semibold text-sm text-[#5B4035] block">{customerProfile.name}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-gray-400 block uppercase tracking-wider text-[10px]">Email Terdaftar</span>
                    <span className="font-semibold text-sm text-[#5B4035] block">{customerProfile.email}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-gray-400 block uppercase tracking-wider text-[10px]">No. WhatsApp</span>
                    <span className="font-semibold text-sm text-[#5B4035] block">{customerProfile.phone}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-gray-400 block uppercase tracking-wider text-[10px]">Tipe Kulit</span>
                    <span className="font-semibold text-sm text-[#702B38] block">{customerProfile.skinType}</span>
                  </div>
                  <div className="sm:col-span-2 space-y-1">
                    <span className="text-gray-400 block uppercase tracking-wider text-[10px]">Alamat Pengiriman Utama</span>
                    <span className="font-medium text-gray-700 block">{customerProfile.address}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Bookings History */}
          {activeTab === 'bookings' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#702B38]">
                    Riwayat Reservasi Treatment
                  </h2>
                  <p className="text-xs text-gray-500">
                    Daftar reservasi layanan Anda di LUNIA Wellness Center.
                  </p>
                </div>
                <button
                  onClick={() => openBookingModal()}
                  className="px-4 py-2 bg-[#702B38] text-white text-xs font-semibold rounded hover:bg-[#5B4035] transition-colors cursor-pointer"
                >
                  + Reservasi Baru
                </button>
              </div>

              {myBookings.length === 0 ? (
                <div className="p-8 text-center text-gray-500 text-xs">
                  Belum ada riwayat reservasi.
                </div>
              ) : (
                <div className="space-y-4">
                  {myBookings.map(b => (
                    <div
                      key={b.id}
                      className="p-4 rounded border border-[#E9DCC3] bg-[#FAF6EE]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#702B38]">
                            {b.id}
                          </span>
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                              b.status === 'Confirmed'
                                ? 'bg-emerald-100 text-emerald-800'
                                : b.status === 'Completed'
                                ? 'bg-blue-100 text-blue-800'
                                : b.status === 'Cancelled'
                                ? 'bg-gray-100 text-gray-500 line-through'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {b.status}
                          </span>
                          {b.isDemo && (
                            <span className="text-[9px] text-gray-400 font-mono">DEMO</span>
                          )}
                        </div>

                        <h4 className="font-serif font-bold text-base text-[#5B4035]">
                          {b.treatmentName}
                        </h4>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-[#B58A3A]" />
                            {b.date} &bull; Pukul {b.timeSlot} WIB
                          </span>
                          <span className="font-bold text-[#702B38] tabular-nums">
                            Rp {b.totalPrice.toLocaleString('id-ID')}
                          </span>
                          {b.paymentMethod && (
                            <span className="text-[11px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded font-medium border border-emerald-200">
                              {b.paymentMethod}
                            </span>
                          )}
                        </div>

                        {b.therapist && (
                          <div className="text-[11px] text-gray-500">
                            Terapis: <strong className="text-[#5B4035]">{b.therapist}</strong>
                          </div>
                        )}

                        {b.notes && (
                          <p className="text-[11px] text-gray-500 italic mt-1">
                            Catatan: "{b.notes}"
                          </p>
                        )}
                      </div>

                      {/* Cancel action if not yet completed or cancelled */}
                      {b.status !== 'Completed' && b.status !== 'Cancelled' && (
                        <button
                          onClick={() => cancelCustomerBooking(b.id)}
                          className="px-3 py-1.5 text-xs text-red-600 border border-red-200 rounded hover:bg-red-50 transition-colors cursor-pointer self-end sm:self-auto"
                        >
                          Batalkan Reservasi
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Orders History */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <h2 className="font-serif text-xl font-bold text-[#702B38]">
                  Riwayat Pembelian Produk
                </h2>
                <p className="text-xs text-gray-500">
                  Pantau status pengiriman pesanan produk perawatan Anda.
                </p>
              </div>

              {myOrders.length === 0 ? (
                <div className="p-8 text-center text-gray-500 text-xs">
                  Belum ada riwayat transaksi belanja.
                </div>
              ) : (
                <div className="space-y-4">
                  {myOrders.map(ord => (
                    <div
                      key={ord.id}
                      className="p-5 rounded border border-[#E9DCC3] bg-white space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
                        <div>
                          <span className="font-mono text-xs font-bold text-[#702B38]">
                            {ord.id}
                          </span>
                          <span className="text-gray-400 text-xs ml-2">
                            {new Date(ord.createdAt).toLocaleDateString('id-ID')}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                              ord.status === 'Delivered'
                                ? 'bg-emerald-100 text-emerald-800'
                                : ord.status === 'Shipped'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {ord.status}
                          </span>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="space-y-2">
                        {ord.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-xs">
                            <span className="text-gray-700">
                              {item.product.name} &times; {item.quantity}
                            </span>
                            <span className="font-medium tabular-nums">
                              Rp {(item.product.price * item.quantity).toLocaleString('id-ID')}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Footer Summary */}
                      <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between text-xs text-gray-500">
                        <div>
                          {ord.trackingNumber && (
                            <span className="flex items-center gap-1 text-[11px] text-gray-600">
                              <Truck className="w-3.5 h-3.5 text-[#B58A3A]" />
                              No. Resi: <strong className="font-mono">{ord.trackingNumber}</strong>
                            </span>
                          )}
                        </div>

                        <div className="text-right">
                          <span className="text-gray-500 block text-[11px]">Total Belanja:</span>
                          <span className="font-bold text-sm text-[#702B38] tabular-nums">
                            Rp {ord.total.toLocaleString('id-ID')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: Wishlist / Favorites */}
          {activeTab === 'wishlist' && (
            <div className="space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <h2 className="font-serif text-xl font-bold text-[#702B38]">
                  Produk Favorit Tersimpan ({wishlistProducts.length})
                </h2>
                <p className="text-xs text-gray-500">
                  Daftar produk yang Anda tandai dengan tanda hati.
                </p>
              </div>

              {wishlistProducts.length === 0 ? (
                <div className="p-8 text-center text-gray-500 text-xs">
                  Belum ada produk yang disimpan di daftar favorit.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {wishlistProducts.map(p => (
                    <div
                      key={p.id}
                      className="p-3 border border-[#E9DCC3] rounded flex flex-col justify-between"
                    >
                      <div>
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-32 w-full object-contain bg-[#FAF6EE] p-2 rounded mb-2"
                        />
                        <h4 className="font-serif font-bold text-xs text-[#702B38] truncate">
                          {p.name}
                        </h4>
                        <span className="text-xs font-bold text-[#5B4035] block mt-1 tabular-nums">
                          Rp {p.price.toLocaleString('id-ID')}
                        </span>
                      </div>

                      <button
                        onClick={() => addToCart(p, 1)}
                        className="mt-3 w-full py-1.5 bg-[#702B38] text-white text-[11px] font-semibold rounded hover:bg-[#5B4035] cursor-pointer"
                      >
                        + Beli Sekarang
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: Consultations History */}
          {activeTab === 'consultations' && (
            <div className="space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <h2 className="font-serif text-xl font-bold text-[#702B38]">
                  Riwayat Analisis Konsultasi Kulit
                </h2>
                <p className="text-xs text-gray-500">
                  Catatan rekomendasi perawatan yang telah dibuat untuk profil Anda.
                </p>
              </div>

              {consultations.length === 0 ? (
                <div className="p-8 text-center text-gray-500 text-xs">
                  Belum ada catatan konsultasi.
                </div>
              ) : (
                <div className="space-y-4">
                  {consultations.map(c => (
                    <div
                      key={c.id}
                      className="p-5 rounded border border-[#E9DCC3] bg-[#FAF6EE]/40 space-y-3 text-xs"
                    >
                      <div className="flex items-center justify-between border-b border-gray-200/60 pb-2">
                        <span className="font-mono font-bold text-[#702B38]">{c.id}</span>
                        <span className="text-gray-500">{c.date}</span>
                      </div>

                      <div>
                        <span className="text-gray-500 block text-[10px] uppercase font-bold">Fokus Kebutuhan:</span>
                        <strong className="text-sm font-serif text-[#702B38]">{c.concern}</strong>
                        <span className="text-gray-500 ml-2">({c.skinType})</span>
                      </div>

                      <p className="text-gray-600 italic">
                        "{c.description || 'Analisis kondisi awal kulit.'}"
                      </p>

                      <div className="bg-white p-3 rounded border border-[#E9DCC3] space-y-1">
                        <strong className="block text-[#702B38] text-[11px]">Rekomendasi Layanan &amp; Produk:</strong>
                        <div className="text-gray-700">
                          {c.recommendations.treatments.join(', ')}
                        </div>
                        <div className="text-gray-500 text-[11px]">
                          Home Skincare: {c.recommendations.products.join(', ')}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
