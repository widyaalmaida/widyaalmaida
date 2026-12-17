import React, { useState, useMemo } from 'react';
import { useLunia } from '../context/LuniaContext';
import { BookingStatus, OrderStatus, Product, Treatment } from '../types';
import {
  BarChart3,
  Calendar,
  ShoppingBag,
  Users,
  DollarSign,
  TrendingUp,
  Package,
  Plus,
  Trash2,
  Edit,
  Save,
  X,
  CheckCircle2,
  AlertCircle,
  Truck,
  CreditCard,
  Search,
  Filter,
  ShieldCheck,
  ArrowUpRight
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const {
    bookings,
    orders,
    products,
    treatments,
    updateBookingStatus,
    updateOrderStatus,
    addProduct,
    updateProduct,
    deleteProduct,
    addTreatment,
    updateTreatment,
    toggleAdminMode
  } = useLunia();

  // Admin Tab: 'overview' | 'bookings' | 'products' | 'orders' | 'customers' | 'financial' | 'analytics'
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'products' | 'orders' | 'customers' | 'financial' | 'analytics'>('overview');

  // Booking management filters
  const [bookingStatusFilter, setBookingStatusFilter] = useState<string>('all');
  const [bookingSearch, setBookingSearch] = useState('');

  // Order management filters
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');

  // Product management modal
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<any>('facial-skincare');
  const [newProdPrice, setNewProdPrice] = useState(200000);
  const [newProdStock, setNewProdStock] = useState(30);
  const [newProdVolume, setNewProdVolume] = useState('100 ml');
  const [newProdDesc, setNewProdDesc] = useState('');

  // Editing product inline
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<number>(0);
  const [editStock, setEditStock] = useState<number>(0);

  // Financial calculations
  const treatmentRevenue = useMemo(() => {
    return bookings
      .filter(b => b.status === 'Confirmed' || b.status === 'Completed')
      .reduce((acc, b) => acc + b.totalPrice, 0);
  }, [bookings]);

  const productRevenue = useMemo(() => {
    return orders
      .filter(o => o.status !== 'Cancelled')
      .reduce((acc, o) => acc + o.total, 0);
  }, [orders]);

  const totalRevenue = treatmentRevenue + productRevenue;
  const estimatedExpenses = Math.round(totalRevenue * 0.38); // Est. 38% COGS & operational
  const estimatedProfit = totalRevenue - estimatedExpenses;

  // Filtered Bookings
  const filteredBookings = useMemo(() => {
    return bookings.filter(b => {
      const matchStatus = bookingStatusFilter === 'all' || b.status === bookingStatusFilter;
      const matchSearch =
        b.customerName.toLowerCase().includes(bookingSearch.toLowerCase()) ||
        b.id.toLowerCase().includes(bookingSearch.toLowerCase()) ||
        b.treatmentName.toLowerCase().includes(bookingSearch.toLowerCase());
      return matchStatus && matchSearch;
    });
  }, [bookings, bookingStatusFilter, bookingSearch]);

  // Filtered Orders
  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      return orderStatusFilter === 'all' || o.status === orderStatusFilter;
    });
  }, [orders, orderStatusFilter]);

  // Handlers for Products
  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;

    addProduct({
      name: newProdName,
      category: newProdCategory,
      categoryLabel: newProdCategory.split('-').map((s: string) => s.charAt(0).toUpperCase() + s.slice(1)).join(' '),
      price: Number(newProdPrice),
      stock: Number(newProdStock),
      volume: newProdVolume,
      description: newProdDesc || 'Produk perawatan eksklusif LUNIA.',
      rating: 5.0,
      reviewsCount: 1,
      howToUse: 'Gunakan secara teratur pada kulit yang bersih.',
      keyIngredients: ['Bahan Herbal Alami', 'Ekstrak Botani'],
      image: '/src/assets/images/skincare_products_lunia_1797085743107.jpg'
    });

    setIsAddProductModalOpen(false);
    setNewProdName('');
    setNewProdDesc('');
  };

  const handleStartEditProduct = (prod: Product) => {
    setEditingProductId(prod.id);
    setEditPrice(prod.price);
    setEditStock(prod.stock);
  };

  const handleSaveEditProduct = (prodId: string) => {
    updateProduct(prodId, {
      price: editPrice,
      stock: editStock
    });
    setEditingProductId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Admin Header */}
      <div className="bg-[#702B38] text-white p-6 rounded-sm shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-[#B58A3A]/40">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest bg-[#B58A3A] px-2 py-0.5 rounded text-white">
              ADMIN CONTROL PANEL
            </span>
            <span className="text-xs text-[#E9DCC3] font-mono">[DEMO ENVIRONMENT]</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold mt-1 text-[#FAF6EE]">
            LUNIA Executive Operations Dashboard
          </h1>
          <p className="text-xs text-[#E9DCC3]/80 mt-0.5">
            Manajemen reservasi terapis, katalog produk &amp; stok, pesanan toko, serta laporan finansial.
          </p>
        </div>

        <button
          onClick={toggleAdminMode}
          className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/40 text-xs font-semibold rounded uppercase tracking-wider transition-colors cursor-pointer"
        >
          Tutup Mode Admin
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#E9DCC3] no-scrollbar">
        {[
          { id: 'overview', label: 'Overview & Ringkasan', icon: BarChart3 },
          { id: 'bookings', label: `Reservasi (${bookings.length})`, icon: Calendar },
          { id: 'orders', label: `Pesanan Toko (${orders.length})`, icon: ShoppingBag },
          { id: 'products', label: `Katalog Produk (${products.length})`, icon: Package },
          { id: 'financial', label: 'Laporan Finansial', icon: DollarSign },
          { id: 'analytics', label: 'Analisis & Tren', icon: TrendingUp }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 text-xs font-semibold rounded-xs transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                isActive
                  ? 'bg-[#702B38] text-white shadow-xs'
                  : 'bg-white text-[#5B4035] hover:bg-[#FAF6EE] border border-[#E9DCC3]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 text-[#B58A3A]" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-8 animate-fadeIn">
          {/* KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded border border-[#E9DCC3] shadow-2xs space-y-1">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                Total Pendapatan Terkumpul
              </span>
              <div className="text-2xl font-serif font-bold text-[#702B38] tabular-nums">
                Rp {totalRevenue.toLocaleString('id-ID')}
              </div>
              <span className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" />
                <span>+18.4% bulan ini (Demo)</span>
              </span>
            </div>

            <div className="bg-white p-5 rounded border border-[#E9DCC3] shadow-2xs space-y-1">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                Total Booking Masuk
              </span>
              <div className="text-2xl font-serif font-bold text-[#5B4035] tabular-nums">
                {bookings.length} Reservasi
              </div>
              <span className="text-[11px] text-gray-500">
                {bookings.filter(b => b.status === 'Confirmed').length} Terkonfirmasi
              </span>
            </div>

            <div className="bg-white p-5 rounded border border-[#E9DCC3] shadow-2xs space-y-1">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                Total Pesanan E-Commerce
              </span>
              <div className="text-2xl font-serif font-bold text-[#5B4035] tabular-nums">
                {orders.length} Pesanan
              </div>
              <span className="text-[11px] text-gray-500">
                {orders.filter(o => o.status === 'Processing').length} Dalam Proses
              </span>
            </div>

            <div className="bg-white p-5 rounded border border-[#E9DCC3] shadow-2xs space-y-1">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                Estimasi Laba Bersih
              </span>
              <div className="text-2xl font-serif font-bold text-emerald-700 tabular-nums">
                Rp {estimatedProfit.toLocaleString('id-ID')}
              </div>
              <span className="text-[11px] text-gray-500">
                Margin profit est. 62%
              </span>
            </div>
          </div>

          {/* Quick Tables: Popular Treatments & Best Sellers */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Popular treatments */}
            <div className="bg-white p-6 rounded border border-[#E9DCC3] shadow-xs space-y-4">
              <h3 className="font-serif text-lg font-bold text-[#702B38] flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#B58A3A]" />
                <span>Layanan Paling Diminati (Popular Treatments)</span>
              </h3>
              <div className="space-y-3 text-xs">
                {treatments.slice(0, 5).map((t, idx) => (
                  <div key={t.id} className="flex items-center justify-between p-2 rounded bg-[#FAF6EE]/50">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono font-bold text-[#B58A3A] w-5">0{idx + 1}.</span>
                      <div>
                        <strong className="block text-[#5B4035] font-semibold">{t.name}</strong>
                        <span className="text-[10px] text-gray-400">{t.categoryLabel} &bull; {t.durationMin} Menit</span>
                      </div>
                    </div>
                    <span className="font-bold text-[#702B38] tabular-nums">
                      Rp {t.price.toLocaleString('id-ID')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Selling Products */}
            <div className="bg-white p-6 rounded border border-[#E9DCC3] shadow-xs space-y-4">
              <h3 className="font-serif text-lg font-bold text-[#702B38] flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-[#B58A3A]" />
                <span>Produk Terlaris (Best Seller Products)</span>
              </h3>
              <div className="space-y-3 text-xs">
                {products.filter(p => p.isBestSeller || p.isFeatured).slice(0, 5).map((p, idx) => (
                  <div key={p.id} className="flex items-center justify-between p-2 rounded bg-[#FAF6EE]/50">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono font-bold text-[#B58A3A] w-5">0{idx + 1}.</span>
                      <div>
                        <strong className="block text-[#5B4035] font-semibold">{p.name}</strong>
                        <span className="text-[10px] text-gray-400">Stok: {p.stock} &bull; Rating: {p.rating} ★</span>
                      </div>
                    </div>
                    <span className="font-bold text-[#702B38] tabular-nums">
                      Rp {p.price.toLocaleString('id-ID')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BOOKING MANAGEMENT */}
      {activeTab === 'bookings' && (
        <div className="bg-white p-6 rounded border border-[#E9DCC3] shadow-xs space-y-6 animate-fadeIn">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-100 pb-4">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#702B38]">
                Manajemen Jadwal &amp; Reservasi Pelanggan
              </h2>
              <p className="text-xs text-gray-500">
                Perbarui status konfirmasi, pantau slot waktu, dan catatan khusus klien.
              </p>
            </div>

            {/* Filter controls */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <input
                type="text"
                value={bookingSearch}
                onChange={e => setBookingSearch(e.target.value)}
                placeholder="Cari nama / kode..."
                className="bg-[#FAF6EE] border border-[#E9DCC3] rounded px-3 py-1.5 text-xs text-[#5B4035] focus:outline-hidden"
              />

              <select
                value={bookingStatusFilter}
                onChange={e => setBookingStatusFilter(e.target.value)}
                className="bg-[#FAF6EE] border border-[#E9DCC3] rounded px-3 py-1.5 text-xs text-[#5B4035] focus:outline-hidden"
              >
                <option value="all">Semua Status</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Bookings Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF6EE] text-[#702B38] uppercase font-bold tracking-wider text-[10px] border-b border-[#E9DCC3]">
                <tr>
                  <th className="py-3 px-3">Kode Booking</th>
                  <th className="py-3 px-3">Pelanggan</th>
                  <th className="py-3 px-3">Layanan Treatment</th>
                  <th className="py-3 px-3">Jadwal Kedatangan</th>
                  <th className="py-3 px-3">Total Biaya</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 text-right">Ubah Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredBookings.map(b => (
                  <tr key={b.id} className="hover:bg-[#FAF6EE]/40 transition-colors">
                    <td className="py-3 px-3 font-mono font-bold text-[#702B38]">
                      {b.id}
                    </td>
                    <td className="py-3 px-3">
                      <strong className="block text-[#5B4035] font-semibold">{b.customerName}</strong>
                      <span className="text-[10px] text-gray-500">{b.customerPhone}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className="font-medium text-gray-800 block">{b.treatmentName}</span>
                      {b.therapist && (
                        <span className="text-[10px] text-[#B58A3A] font-medium block">
                          Terapis: {b.therapist}
                        </span>
                      )}
                      {b.paymentMethod && (
                        <span className="text-[9px] text-emerald-800 bg-emerald-50 px-1.5 py-0.2 rounded font-mono inline-block mt-0.5 border border-emerald-200">
                          {b.paymentMethod}
                        </span>
                      )}
                      {b.notes && (
                        <span className="text-[10px] text-gray-500 italic block">
                          Catatan: {b.notes}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span>{b.date}</span>
                      <span className="text-gray-500 block text-[10px]">Pukul {b.timeSlot} WIB</span>
                    </td>
                    <td className="py-3 px-3 font-bold tabular-nums text-[#702B38]">
                      Rp {b.totalPrice.toLocaleString('id-ID')}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                          b.status === 'Confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : b.status === 'Completed'
                            ? 'bg-blue-100 text-blue-800'
                            : b.status === 'Cancelled'
                            ? 'bg-gray-100 text-gray-400 line-through'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <select
                        value={b.status}
                        onChange={e => updateBookingStatus(b.id, e.target.value as BookingStatus)}
                        className="bg-[#FAF6EE] border border-[#E9DCC3] rounded px-2 py-1 text-xs cursor-pointer focus:outline-hidden"
                      >
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Pending">Pending</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: ORDER MANAGEMENT */}
      {activeTab === 'orders' && (
        <div className="bg-white p-6 rounded border border-[#E9DCC3] shadow-xs space-y-6 animate-fadeIn">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-100 pb-4">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#702B38]">
                Manajemen Pesanan E-Commerce
              </h2>
              <p className="text-xs text-gray-500">
                Kelola status pembayaran, resi ekspedisi, dan pengiriman produk ke pelanggan.
              </p>
            </div>

            <select
              value={orderStatusFilter}
              onChange={e => setOrderStatusFilter(e.target.value)}
              className="bg-[#FAF6EE] border border-[#E9DCC3] rounded px-3 py-1.5 text-xs text-[#5B4035] focus:outline-hidden"
            >
              <option value="all">Semua Status Pesanan</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="space-y-4">
            {filteredOrders.map(ord => (
              <div
                key={ord.id}
                className="p-5 rounded border border-[#E9DCC3] bg-white space-y-3 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-sm text-[#702B38]">{ord.id}</span>
                    <span className="text-gray-400">
                      {new Date(ord.createdAt).toLocaleString('id-ID')}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Status Pengiriman:</span>
                    <select
                      value={ord.status}
                      onChange={e => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                      className="bg-[#FAF6EE] border border-[#E9DCC3] rounded px-2.5 py-1 text-xs font-semibold text-[#702B38]"
                    >
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Customer & address */}
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Penerima &amp; Alamat:</span>
                    <strong className="block text-[#5B4035] font-semibold">{ord.customerName}</strong>
                    <span className="text-gray-500 block">{ord.customerPhone} &bull; {ord.customerEmail}</span>
                    <p className="text-gray-600 mt-1">
                      {ord.shippingAddress.street}, {ord.shippingAddress.city}, {ord.shippingAddress.province} {ord.shippingAddress.postalCode}
                    </p>
                  </div>

                  {/* Purchased items */}
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Item Produk ({ord.items.length}):</span>
                    <div className="space-y-1 mt-1">
                      {ord.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-gray-700">
                          <span>{item.product.name} &times; {item.quantity}</span>
                          <span className="tabular-nums font-medium">Rp {(item.product.price * item.quantity).toLocaleString('id-ID')}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Payment & Logistics */}
                  <div className="space-y-1 text-right">
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Pembayaran &amp; Resi:</span>
                    <span className="text-gray-700 font-medium block">{ord.paymentMethod}</span>
                    <div className="text-sm font-bold text-[#702B38] tabular-nums">
                      Total: Rp {ord.total.toLocaleString('id-ID')}
                    </div>
                    {ord.trackingNumber && (
                      <span className="text-[11px] font-mono text-gray-500 block">
                        Resi: {ord.trackingNumber}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: PRODUCT MANAGEMENT */}
      {activeTab === 'products' && (
        <div className="bg-white p-6 rounded border border-[#E9DCC3] shadow-xs space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#702B38]">
                Katalog Produk &amp; Manajemen Stok
              </h2>
              <p className="text-xs text-gray-500">
                Tambah produk baru, perbarui kuota stok gudang, dan atur harga ritel.
              </p>
            </div>

            <button
              onClick={() => setIsAddProductModalOpen(true)}
              className="px-4 py-2 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-semibold rounded flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#B58A3A]" />
              <span>+ Tambah Produk Baru</span>
            </button>
          </div>

          {/* Products List Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF6EE] text-[#702B38] uppercase font-bold tracking-wider text-[10px] border-b border-[#E9DCC3]">
                <tr>
                  <th className="py-3 px-3">Produk</th>
                  <th className="py-3 px-3">Kategori</th>
                  <th className="py-3 px-3">Harga Ritel</th>
                  <th className="py-3 px-3">Stok Unit</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map(prod => {
                  const isEditing = editingProductId === prod.id;
                  return (
                    <tr key={prod.id} className="hover:bg-[#FAF6EE]/40">
                      <td className="py-3 px-3 flex items-center gap-2.5">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-10 h-10 object-contain rounded bg-[#FAF6EE] p-0.5 border border-[#E9DCC3]"
                        />
                        <div>
                          <strong className="block text-[#5B4035] font-semibold">{prod.name}</strong>
                          <span className="text-[10px] text-gray-400">{prod.volume}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-gray-600">
                        {prod.categoryLabel}
                      </td>
                      <td className="py-3 px-3">
                        {isEditing ? (
                          <input
                            type="number"
                            value={editPrice}
                            onChange={e => setEditPrice(Number(e.target.value))}
                            className="w-24 bg-white border border-[#E9DCC3] rounded px-2 py-1 text-xs"
                          />
                        ) : (
                          <span className="font-bold text-[#702B38] tabular-nums">
                            Rp {prod.price.toLocaleString('id-ID')}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        {isEditing ? (
                          <input
                            type="number"
                            value={editStock}
                            onChange={e => setEditStock(Number(e.target.value))}
                            className="w-16 bg-white border border-[#E9DCC3] rounded px-2 py-1 text-xs"
                          />
                        ) : (
                          <span className={`font-semibold tabular-nums ${prod.stock <= 5 ? 'text-red-600' : 'text-gray-700'}`}>
                            {prod.stock} unit
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        {prod.stock > 0 ? (
                          <span className="text-emerald-700 font-medium">Tersedia</span>
                        ) : (
                          <span className="text-red-600 font-medium">Habis</span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-right">
                        {isEditing ? (
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => handleSaveEditProduct(prod.id)}
                              className="p-1 text-emerald-700 hover:bg-emerald-50 rounded"
                              title="Simpan"
                            >
                              <Save className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setEditingProductId(null)}
                              className="p-1 text-gray-400 hover:bg-gray-50 rounded"
                              title="Batal"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => handleStartEditProduct(prod)}
                              className="p-1 text-gray-500 hover:text-[#702B38] hover:bg-gray-100 rounded"
                              title="Edit Harga & Stok"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => deleteProduct(prod.id)}
                              className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
                              title="Hapus Produk"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Add Product Modal */}
          {isAddProductModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
              <div className="bg-white rounded max-w-md w-full p-6 shadow-2xl border border-[#B58A3A]/40 space-y-4">
                <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <h3 className="font-serif font-bold text-lg text-[#702B38]">
                    Tambah Produk Baru
                  </h3>
                  <button
                    onClick={() => setIsAddProductModalOpen(false)}
                    className="p-1 text-gray-400 hover:text-black"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleCreateProduct} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">Nama Produk</label>
                    <input
                      type="text"
                      value={newProdName}
                      onChange={e => setNewProdName(e.target.value)}
                      placeholder="cth: LUNIA Jasmine Radiance Body Oil"
                      className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded p-2"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-1">Kategori</label>
                      <select
                        value={newProdCategory}
                        onChange={e => setNewProdCategory(e.target.value)}
                        className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded p-2"
                      >
                        <option value="facial-skincare">Facial Skincare</option>
                        <option value="traditional-lulur">Traditional Lulur</option>
                        <option value="herbal-body-scrub">Herbal Body Scrub</option>
                        <option value="body-moisturizer">Body Moisturizer</option>
                        <option value="gift-sets">Gift Sets</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-1">Volume</label>
                      <input
                        type="text"
                        value={newProdVolume}
                        onChange={e => setNewProdVolume(e.target.value)}
                        placeholder="100 ml / 250 g"
                        className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded p-2"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-1">Harga (Rp)</label>
                      <input
                        type="number"
                        value={newProdPrice}
                        onChange={e => setNewProdPrice(Number(e.target.value))}
                        className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded p-2"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-1">Stok Awal</label>
                      <input
                        type="number"
                        value={newProdStock}
                        onChange={e => setNewProdStock(Number(e.target.value))}
                        className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded p-2"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">Deskripsi Singkat</label>
                    <textarea
                      rows={2}
                      value={newProdDesc}
                      onChange={e => setNewProdDesc(e.target.value)}
                      placeholder="Uraikan manfaat dan formula utama..."
                      className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded p-2"
                    />
                  </div>

                  <div className="pt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAddProductModalOpen(false)}
                      className="px-4 py-2 border border-gray-300 rounded text-gray-600"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#702B38] text-white rounded font-semibold hover:bg-[#5B4035]"
                    >
                      Simpan Produk
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: FINANCIAL DASHBOARD */}
      {activeTab === 'financial' && (
        <div className="bg-white p-6 rounded border border-[#E9DCC3] shadow-xs space-y-6 animate-fadeIn">
          <div className="border-b border-gray-100 pb-4">
            <h2 className="font-serif text-xl font-bold text-[#702B38]">
              Dashboard Finansial &amp; Performa Bisnis
            </h2>
            <p className="text-xs text-gray-500">
              Kalkulasi pendapatan treatment versus produk retail, estimasi biaya operasional, dan proyeksi laba.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A]">Pendapatan Layanan Treatment</span>
              <div className="text-2xl font-serif font-bold text-[#702B38] tabular-nums">
                Rp {treatmentRevenue.toLocaleString('id-ID')}
              </div>
              <p className="text-[11px] text-gray-500">
                Kontribusi {Math.round((treatmentRevenue / (totalRevenue || 1)) * 100)}% dari total omzet.
              </p>
            </div>

            <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#B58A3A]">Pendapatan Produk Retail</span>
              <div className="text-2xl font-serif font-bold text-[#5B4035] tabular-nums">
                Rp {productRevenue.toLocaleString('id-ID')}
              </div>
              <p className="text-[11px] text-gray-500">
                Kontribusi {Math.round((productRevenue / (totalRevenue || 1)) * 100)}% dari total omzet.
              </p>
            </div>

            <div className="p-4 bg-emerald-50 rounded border border-emerald-200 space-y-1">
              <span className="text-[10px] uppercase font-bold text-emerald-800">Estimasi Keuntungan Bersih</span>
              <div className="text-2xl font-serif font-bold text-emerald-800 tabular-nums">
                Rp {estimatedProfit.toLocaleString('id-ID')}
              </div>
              <p className="text-[11px] text-emerald-700">
                Setelah estimasi COGS botani &amp; gaji terapis.
              </p>
            </div>
          </div>

          {/* Monthly Revenue Visual Chart Bars */}
          <div className="space-y-3 pt-4">
            <h3 className="font-serif text-base font-bold text-[#702B38]">
              Grafik Pendapatan Bulanan (Tahun Berjalan 2026)
            </h3>
            <div className="space-y-2 text-xs">
              {[
                { month: 'Agustus 2026', rev: 42000000, max: 60000000 },
                { month: 'September 2026', rev: 48500000, max: 60000000 },
                { month: 'Oktober 2026', rev: 53200000, max: 60000000 },
                { month: 'November 2026', rev: 57800000, max: 60000000 },
                { month: 'Desember 2026 (Proyeksi)', rev: 64500000, max: 60000000 }
              ].map(item => {
                const percent = Math.min(100, Math.round((item.rev / item.max) * 100));
                return (
                  <div key={item.month} className="space-y-1">
                    <div className="flex justify-between text-gray-700">
                      <span>{item.month}</span>
                      <strong className="font-mono text-[#702B38]">Rp {item.rev.toLocaleString('id-ID')}</strong>
                    </div>
                    <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#702B38] to-[#B58A3A] rounded-full transition-all duration-700"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: ANALYTICS & TRENDS */}
      {activeTab === 'analytics' && (
        <div className="bg-white p-6 rounded border border-[#E9DCC3] shadow-xs space-y-6 animate-fadeIn">
          <div className="border-b border-gray-100 pb-4">
            <h2 className="font-serif text-xl font-bold text-[#702B38]">
              Analisis Pertumbuhan &amp; Tren Pelanggan
            </h2>
            <p className="text-xs text-gray-500">
              Insight perilaku konsumen, preferensi waktu kedatangan, dan retensi loyalty.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            {/* Preferred Booking Hours */}
            <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-3">
              <h4 className="font-serif font-bold text-sm text-[#702B38]">
                Jam Kunjungan Terpopuler (Peak Hours)
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span>13:30 – 15:00 WIB (Afternoon Slump)</span>
                  <strong className="text-[#B58A3A] font-bold">42% Permintaan</strong>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#B58A3A] w-[42%]" />
                </div>

                <div className="flex justify-between items-center">
                  <span>16:30 – 18:00 WIB (After-Work Retreat)</span>
                  <strong className="text-[#702B38] font-bold">35% Permintaan</strong>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#702B38] w-[35%]" />
                </div>

                <div className="flex justify-between items-center">
                  <span>09:30 – 11:00 WIB (Morning Serenity)</span>
                  <strong className="text-gray-600 font-bold">23% Permintaan</strong>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gray-400 w-[23%]" />
                </div>
              </div>
            </div>

            {/* Loyalty Membership Distribution */}
            <div className="p-4 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-3">
              <h4 className="font-serif font-bold text-sm text-[#702B38]">
                Distribusi Pelanggan LUNIA Privé
              </h4>
              <ul className="space-y-2">
                <li className="flex justify-between">
                  <span>Silver Tier (Pelanggan Baru):</span>
                  <strong>65%</strong>
                </li>
                <li className="flex justify-between">
                  <span>Gold Tier (5+ Kunjungan):</span>
                  <strong>25%</strong>
                </li>
                <li className="flex justify-between">
                  <span>Privé Jade (VIP Keraton Member):</span>
                  <strong>10%</strong>
                </li>
              </ul>
              <div className="p-2.5 bg-white rounded border border-[#E9DCC3] text-[11px] text-[#5B4035]">
                Tingkat repeat order produk dan booking ulang mencapai 74% dalam periode 60 hari.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
