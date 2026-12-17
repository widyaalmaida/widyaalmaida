import React, { useState, useEffect } from 'react';
import { useLunia } from '../context/LuniaContext';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  Tag,
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  Truck,
  QrCode,
  Download,
  Clock,
  RefreshCw,
  MessageCircle,
  Copy
} from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    cartDrawerOpen,
    setCartDrawerOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    cartSubtotal,
    cartDiscount,
    cartShippingFee,
    cartTotal,
    appliedVoucher,
    applyVoucher,
    removeVoucher,
    checkoutCart,
    navigateTo,
    showToast
  } = useLunia();

  // Mode: 'cart' | 'checkout' | 'qris' | 'success'
  const [viewMode, setViewMode] = useState<'cart' | 'checkout' | 'qris' | 'success'>('cart');
  const [voucherCodeInput, setVoucherCodeInput] = useState('');
  const [voucherFeedback, setVoucherFeedback] = useState<{ error?: string; success?: string }>({});

  // Checkout form fields - strictly empty by default (no prefilled names)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('Jakarta Selatan');
  const [province, setProvince] = useState('DKI Jakarta');
  const [postalCode, setPostalCode] = useState('12190');
  const [paymentMethod, setPaymentMethod] = useState('QRIS (Pembayaran Instan)');

  // QRIS & Order tracking states
  const [previewOrderId, setPreviewOrderId] = useState<string>('');
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(14 * 60 + 59);
  const [isVerifyingPayment, setIsVerifyingPayment] = useState<boolean>(false);
  const [createdOrderId, setCreatedOrderId] = useState<string | null>(null);

  // Generate preview order ID when entering checkout or drawer opens
  useEffect(() => {
    if (cartDrawerOpen) {
      const randomNum = Math.floor(5000 + Math.random() * 5000);
      setPreviewOrderId(`LUNIA-ORD-${randomNum}`);
      setTimeLeftSeconds(14 * 60 + 59);
    }
  }, [cartDrawerOpen]);

  // Countdown timer for QRIS
  useEffect(() => {
    if (viewMode !== 'qris') return;

    const timer = setInterval(() => {
      setTimeLeftSeconds(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [viewMode]);

  if (!cartDrawerOpen) return null;

  // Format time mm:ss
  const formatCountdown = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleApplyVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    setVoucherFeedback({});
    if (!voucherCodeInput.trim()) return;

    const res = applyVoucher(voucherCodeInput);
    if (res.success) {
      setVoucherFeedback({ success: res.message });
      setVoucherCodeInput('');
    } else {
      setVoucherFeedback({ error: res.message });
    }
  };

  const handleProceedCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !street.trim() || !city.trim()) {
      showToast('Mohon lengkapi nama penerima, nomor WhatsApp, dan alamat pengiriman.', 'error');
      return;
    }

    if (paymentMethod === 'QRIS (Pembayaran Instan)') {
      setViewMode('qris');
    } else {
      // Direct checkout for other methods (VA, COD)
      executeOrderCheckout(paymentMethod);
    }
  };

  const executeOrderCheckout = (paidMethodTitle: string) => {
    setIsVerifyingPayment(true);

    setTimeout(() => {
      setIsVerifyingPayment(false);

      const res = checkoutCart({
        customerName: name.trim() || 'Pelanggan LUNIA',
        customerEmail: email.trim() || 'order@lunia.co.id',
        customerPhone: phone.trim(),
        street: street.trim(),
        city: city.trim(),
        province: province.trim(),
        postalCode: postalCode.trim(),
        paymentMethod: paidMethodTitle
      });

      if (res.success && res.orderId) {
        setCreatedOrderId(res.orderId);
        setViewMode('success');
      }
    }, paymentMethod === 'QRIS (Pembayaran Instan)' ? 1200 : 400);
  };

  // Download QR Code action
  const handleDownloadQR = () => {
    const link = document.createElement('a');
    link.href = '/assets/aistudio/WhatsApp_Image_2026-12-01_at_14.53.01_e7f0a6c1.jpeg';
    link.download = `QRIS-LUNIA-Shop-${previewOrderId}.jpeg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Gambar Kode QRIS pembayaran produk berhasil diunduh.', 'success');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setCartDrawerOpen(false)}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-lg bg-[#FAF6EE] shadow-2xl flex flex-col border-l border-[#E9DCC3]">
          {/* Header */}
          <div className="bg-[#702B38] text-[#F7F0DE] p-4 flex items-center justify-between border-b border-[#B58A3A]/30">
            <div className="flex items-center gap-2">
              {viewMode === 'qris' ? (
                <button
                  type="button"
                  onClick={() => setViewMode('checkout')}
                  className="p-1 -ml-1 text-[#F7F0DE]/80 hover:text-white rounded hover:bg-white/10 transition-colors cursor-pointer mr-1"
                  title="Kembali ke formulir pengiriman"
                >
                  <ArrowLeft className="w-5 h-5 text-[#B58A3A]" />
                </button>
              ) : viewMode === 'checkout' ? (
                <button
                  type="button"
                  onClick={() => setViewMode('cart')}
                  className="p-1 -ml-1 text-[#F7F0DE]/80 hover:text-white rounded hover:bg-white/10 transition-colors cursor-pointer mr-1"
                  title="Kembali ke keranjang"
                >
                  <ArrowLeft className="w-5 h-5 text-[#B58A3A]" />
                </button>
              ) : (
                <ShoppingBag className="w-5 h-5 text-[#B58A3A]" />
              )}

              <div>
                <h3 className="font-serif font-bold text-base tracking-wide leading-tight">
                  {viewMode === 'qris'
                    ? 'Pembayaran Instan via QRIS'
                    : viewMode === 'checkout'
                    ? 'Konfirmasi Pengiriman & Checkout'
                    : viewMode === 'success'
                    ? 'Pesanan Berhasil Diproses'
                    : `Keranjang Belanja (${cart.length})`}
                </h3>
                <span className="text-[10px] text-[#E9DCC3]/80">
                  LUNIA Botanical Wellness Shop
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                setCartDrawerOpen(false);
                setViewMode('cart');
              }}
              className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Success Screen */}
          {viewMode === 'success' ? (
            <div className="p-8 text-center flex-1 flex flex-col justify-center items-center space-y-4">
              <div className="w-16 h-16 bg-[#B58A3A]/20 text-[#702B38] rounded-full flex items-center justify-center border border-[#B58A3A]">
                <CheckCircle2 className="w-10 h-10 text-[#702B38]" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#B58A3A] bg-[#B58A3A]/10 px-2 py-0.5 rounded">
                PEMBAYARAN &amp; PESANAN BERHASIL (DEMO)
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#702B38]">
                Terima Kasih{name.trim() ? `, ${name}` : ''}!
              </h2>
              <p className="text-xs text-[#5B4035] leading-relaxed max-w-xs">
                Nomor Pesanan Anda adalah:{' '}
                <strong className="text-[#702B38] font-mono text-sm block mt-1 py-1 px-2 bg-[#E9DCC3]/60 rounded">
                  {createdOrderId}
                </strong>
                Metode Pembayaran: <strong className="text-[#5B4035]">{paymentMethod}</strong>. Pesanan produk Botani Mandiri Anda sedang disiapkan dengan cermat.
              </p>

              <div className="pt-4 flex flex-col gap-2 w-full max-w-xs">
                <button
                  onClick={() => {
                    setCartDrawerOpen(false);
                    setViewMode('cart');
                    navigateTo('account');
                  }}
                  className="w-full py-2.5 bg-[#702B38] text-white text-xs font-semibold tracking-wider uppercase rounded hover:bg-[#5B4035] transition-colors cursor-pointer"
                >
                  Lihat Riwayat Pesanan
                </button>
                <button
                  onClick={() => {
                    setCartDrawerOpen(false);
                    setViewMode('cart');
                    navigateTo('shop');
                  }}
                  className="w-full py-2 text-xs text-[#5B4035] border border-[#B58A3A] rounded hover:bg-[#E9DCC3] transition-colors cursor-pointer"
                >
                  Lanjut Belanja
                </button>
              </div>
            </div>
          ) : viewMode === 'qris' ? (
            /* ============================================================== */
            /* QRIS PAYMENT VIEW FOR PRODUCT SHOP / CART                      */
            /* ============================================================== */
            <div className="flex-1 flex flex-col justify-between overflow-hidden">
              <div className="p-5 overflow-y-auto space-y-4 flex-1 text-xs">
                {/* Official QRIS Header Badge & Countdown */}
                <div className="bg-white p-3.5 rounded border border-[#E9DCC3] shadow-2xs space-y-2">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                    <div className="flex items-center gap-2">
                      <div className="bg-white border-2 border-[#E9DCC3] px-2 py-0.5 rounded shadow-2xs">
                        <span className="font-extrabold font-mono text-sm tracking-tighter text-[#1C1C1E]">
                          QR<span className="text-[#ED1C24]">I</span>S
                        </span>
                      </div>
                      <div>
                        <strong className="text-xs font-serif text-[#702B38] block leading-tight">
                          Pembayaran Instan via QRIS
                        </strong>
                        <span className="text-[10px] text-gray-500">
                          LUNIA Botanical Skincare &amp; Wellness
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 bg-amber-50 text-amber-900 border border-amber-200 px-2.5 py-0.5 rounded text-[11px] font-mono font-bold shrink-0">
                      <Clock className="w-3 h-3 text-[#B58A3A] animate-pulse" />
                      <span>{formatCountdown(timeLeftSeconds)}</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-gray-600 leading-snug">
                    Mendukung semua e-wallet (<strong>GoPay, OVO, DANA, LinkAja, ShopeePay</strong>) dan Mobile Banking (<strong>BCA, Mandiri, BRI, BNI, CIMB</strong>, dll.).
                  </p>
                </div>

                {/* QR Visual Card */}
                <div className="bg-white p-4 rounded border-2 border-[#B58A3A] shadow-md flex flex-col items-center text-center space-y-2.5">
                  <div className="w-full bg-[#FAF6EE] border-b border-[#E9DCC3] pb-1.5 pt-0.5">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#702B38] block">
                      NMID: ID1026580879462
                    </span>
                    <span className="text-xs font-serif font-bold text-[#5B4035]">
                      LUNIA WELLNESS CENTER
                    </span>
                    <span className="text-[9px] text-gray-500 block">
                      (widy's business &bull; A01)
                    </span>
                  </div>

                  {/* QR Image */}
                  <div className="relative w-full max-w-[210px] aspect-[3/4] bg-white rounded overflow-hidden shadow-inner border border-gray-200 p-1 flex items-center justify-center">
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-12-01_at_14.53.01_e7f0a6c1.jpeg"
                      alt="Kode QRIS Resmi LUNIA Wellness Center"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadQR}
                    className="w-full py-1.5 bg-[#FAF6EE] hover:bg-[#E9DCC3] text-[#702B38] border border-[#B58A3A]/60 rounded-xs text-[11px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-[#B58A3A]" />
                    <span>Unduh Gambar Kode QR</span>
                  </button>
                </div>

                {/* Order Summary & Itemized List */}
                <div className="bg-white p-3.5 rounded border border-[#E9DCC3] shadow-2xs space-y-2 text-xs">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#B58A3A] block border-b border-gray-100 pb-1">
                    Rincian Pembelian Produk:
                  </span>

                  <div className="flex justify-between border-b border-gray-100 pb-1">
                    <span className="text-gray-500">No. Pesanan:</span>
                    <span className="font-mono font-bold text-[#702B38]">{previewOrderId}</span>
                  </div>

                  <div className="flex justify-between border-b border-gray-100 pb-1">
                    <span className="text-gray-500">Nama Pembeli:</span>
                    <span className="font-semibold text-gray-800">{name.trim() || '[Nama Pembeli]'}</span>
                  </div>

                  <div className="flex justify-between border-b border-gray-100 pb-1">
                    <span className="text-gray-500">Alamat Pengiriman:</span>
                    <span className="text-gray-800 text-right max-w-[200px] truncate">
                      {street}, {city}
                    </span>
                  </div>

                  {/* List of cart items */}
                  <div className="space-y-1 pt-1 border-b border-gray-100 pb-1.5">
                    <span className="text-[10px] font-bold text-gray-500 block">Daftar Produk:</span>
                    {cart.map(item => (
                      <div key={item.product.id} className="flex justify-between text-[11px] text-[#5B4035]">
                        <span className="truncate max-w-[200px]">
                          {item.product.name} &times; {item.quantity}
                        </span>
                        <span className="tabular-nums font-medium">
                          Rp {(item.product.price * item.quantity).toLocaleString('id-ID')}
                        </span>
                      </div>
                    ))}
                  </div>

                  {cartDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600 text-[11px]">
                      <span>Diskon Voucher ({appliedVoucher?.code}):</span>
                      <span>-Rp {cartDiscount.toLocaleString('id-ID')}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-gray-500 text-[11px]">
                    <span>Ongkos Kirim:</span>
                    <span>{cartShippingFee === 0 ? 'GRATIS' : `Rp ${cartShippingFee.toLocaleString('id-ID')}`}</span>
                  </div>

                  <div className="flex justify-between text-sm font-bold text-[#702B38] border-t border-gray-100 pt-1.5">
                    <span>Total Pembayaran (Lunas):</span>
                    <span className="font-serif text-base tabular-nums">
                      Rp {cartTotal.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>

                {/* Petunjuk Pembayaran */}
                <div className="bg-[#FAF6EE] p-3 rounded border border-[#E9DCC3] space-y-1 text-[#5B4035]">
                  <strong className="block font-serif text-[#702B38] text-[11px]">
                    Petunjuk Pembayaran QRIS:
                  </strong>
                  <ol className="list-decimal list-inside space-y-0.5 text-[10px] text-gray-700 leading-snug">
                    <li>Buka aplikasi e-wallet atau mobile banking Anda.</li>
                    <li>Pindai (scan) kode QR di atas atau unggah gambar yang telah diunduh.</li>
                    <li>Periksa nama merchant: <strong>"LUNIA WELLNESS CENTER"</strong>.</li>
                    <li>Pastikan nominal pembayaran <strong>Rp {cartTotal.toLocaleString('id-ID')}</strong> lalu konfirmasi transaksi.</li>
                  </ol>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-4 bg-white border-t border-[#E9DCC3] space-y-2">
                <button
                  type="button"
                  onClick={() => executeOrderCheckout('QRIS (Pembayaran Instan)')}
                  disabled={isVerifyingPayment}
                  className="w-full py-2.5 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-bold tracking-wider uppercase rounded transition-colors shadow-xs cursor-pointer flex items-center justify-center gap-2"
                >
                  {isVerifyingPayment ? (
                    <>
                      <RefreshCw className="w-4 h-4 text-[#B58A3A] animate-spin" />
                      <span>Memverifikasi Pembayaran QRIS...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#B58A3A]" />
                      <span>Saya Sudah Bayar (Konfirmasi Otomatis)</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between text-[11px]">
                  <button
                    type="button"
                    onClick={() => setViewMode('checkout')}
                    className="text-gray-500 hover:text-black cursor-pointer"
                  >
                    Ubah Data Pengiriman
                  </button>

                  <a
                    href={`https://wa.me/6281234567890?text=Halo%20Admin%20LUNIA%20Shop,%20saya%20butuh%20bantuan%20terkait%20pembayaran%20QRIS%20pesanan%20${previewOrderId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#702B38] hover:underline flex items-center gap-1 font-semibold"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#B58A3A]" />
                    <span>Bantuan Admin WA</span>
                  </a>
                </div>
              </div>
            </div>
          ) : viewMode === 'checkout' ? (
            /* Checkout Form */
            <form onSubmit={handleProceedCheckout} className="flex-1 flex flex-col justify-between overflow-hidden">
              <div className="p-5 overflow-y-auto space-y-4 flex-1 text-xs">
                <div className="bg-amber-50 border border-amber-200 text-amber-900 p-2.5 rounded text-[11px]">
                  <strong>DEMO CHECKOUT:</strong> Ini adalah simulasi transaksi e-commerce produk Botani Mandiri LUNIA.
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold uppercase tracking-wider text-[#702B38] text-[11px]">
                    1. Data Penerima
                  </h4>
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Masukkan nama lengkap penerima"
                      className="w-full bg-white border border-[#E9DCC3] rounded p-2 text-xs text-[#5B4035] focus:outline-hidden"
                      required
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="tel"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        placeholder="Nomor WhatsApp aktif"
                        className="w-full bg-white border border-[#E9DCC3] rounded p-2 text-xs text-[#5B4035] focus:outline-hidden"
                        required
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="Alamat email"
                        className="w-full bg-white border border-[#E9DCC3] rounded p-2 text-xs text-[#5B4035] focus:outline-hidden"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold uppercase tracking-wider text-[#702B38] text-[11px]">
                    2. Alamat Pengiriman
                  </h4>
                  <textarea
                    rows={2}
                    value={street}
                    onChange={e => setStreet(e.target.value)}
                    placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan..."
                    className="w-full bg-white border border-[#E9DCC3] rounded p-2 text-xs text-[#5B4035] focus:outline-hidden"
                    required
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={city}
                      onChange={e => setCity(e.target.value)}
                      placeholder="Kota / Kab"
                      className="w-full bg-white border border-[#E9DCC3] rounded p-2 text-xs text-[#5B4035] focus:outline-hidden"
                      required
                    />
                    <input
                      type="text"
                      value={province}
                      onChange={e => setProvince(e.target.value)}
                      placeholder="Provinsi"
                      className="w-full bg-white border border-[#E9DCC3] rounded p-2 text-xs text-[#5B4035] focus:outline-hidden"
                      required
                    />
                    <input
                      type="text"
                      value={postalCode}
                      onChange={e => setPostalCode(e.target.value)}
                      placeholder="Kode Pos"
                      className="w-full bg-white border border-[#E9DCC3] rounded p-2 text-xs text-[#5B4035] focus:outline-hidden"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold uppercase tracking-wider text-[#702B38] text-[11px]">
                    3. Metode Pembayaran (Pilih Salah Satu)
                  </h4>
                  <div className="space-y-1.5">
                    {[
                      {
                        id: 'QRIS (Pembayaran Instan)',
                        label: 'QRIS (Pembayaran Instan)',
                        desc: 'Scan QR instant via GoPay, OVO, DANA, BCA Mobile, Livin, dll.',
                        badge: 'Direkomendasikan'
                      },
                      {
                        id: 'BCA Virtual Account (Demo)',
                        label: 'BCA Virtual Account (Demo)',
                        desc: 'Transfer via ATM atau Mobile Banking BCA'
                      },
                      {
                        id: 'Mandiri Virtual Account (Demo)',
                        label: 'Mandiri Virtual Account (Demo)',
                        desc: 'Transfer via Livin by Mandiri'
                      },
                      {
                        id: 'COD / Bayar di Tempat (Kurir LUNIA)',
                        label: 'COD / Bayar di Tempat (Kurir LUNIA)',
                        desc: 'Bayar tunai kepada kurir saat pesanan tiba di alamat Anda'
                      }
                    ].map(method => (
                      <label
                        key={method.id}
                        className={`flex items-start justify-between p-2.5 rounded border cursor-pointer text-xs transition-all ${
                          paymentMethod === method.id
                            ? 'bg-white border-[#702B38] font-semibold text-[#702B38] shadow-2xs'
                            : 'bg-white/60 border-[#E9DCC3] text-[#5B4035] hover:border-[#B58A3A]'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <input
                            type="radio"
                            name="payment"
                            checked={paymentMethod === method.id}
                            onChange={() => setPaymentMethod(method.id)}
                            className="mt-0.5 accent-[#702B38]"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold">{method.label}</span>
                              {method.badge && (
                                <span className="text-[9px] bg-[#B58A3A] text-white px-1.5 py-0.2 rounded font-bold uppercase">
                                  {method.badge}
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-gray-500 block mt-0.5">
                              {method.desc}
                            </span>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Mini Summary */}
                <div className="bg-white p-3 rounded border border-[#E9DCC3] space-y-1 text-xs">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal Produk ({cart.length} item):</span>
                    <span>Rp {cartSubtotal.toLocaleString('id-ID')}</span>
                  </div>
                  {cartDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <span>Diskon Voucher:</span>
                      <span>-Rp {cartDiscount.toLocaleString('id-ID')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-500">
                    <span>Ongkos Kirim:</span>
                    <span>
                      {cartShippingFee === 0 ? (
                        <span className="text-emerald-600 font-semibold">GRATIS</span>
                      ) : (
                        `Rp ${cartShippingFee.toLocaleString('id-ID')}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-sm text-[#702B38] pt-1 border-t border-gray-100">
                    <span>Total Pembayaran:</span>
                    <span className="tabular-nums">Rp {cartTotal.toLocaleString('id-ID')}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-4 bg-white border-t border-[#E9DCC3] flex gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode('cart')}
                  className="px-4 py-2.5 border border-[#E9DCC3] text-[#5B4035] text-xs font-semibold rounded hover:bg-gray-50 cursor-pointer"
                >
                  Kembali
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-semibold tracking-wider uppercase rounded transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>
                    {paymentMethod === 'QRIS (Pembayaran Instan)'
                      ? 'Lanjut ke Pembayaran QRIS'
                      : 'Bayar Sekarang (DEMO)'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#B58A3A]" />
                </button>
              </div>
            </form>
          ) : (
            /* Standard Cart View */
            <div className="flex-1 flex flex-col justify-between overflow-hidden">
              {cart.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-[#5B4035]/70">
                  <ShoppingBag className="w-12 h-12 text-[#B58A3A]/40 mb-3" />
                  <p className="font-serif text-lg font-semibold text-[#5B4035]">
                    Keranjang Anda Kosong
                  </p>
                  <p className="text-xs mt-1 max-w-xs">
                    Jelajahi produk perawatan wajah dan tubuh eksklusif berbahan botani Nusantara LUNIA.
                  </p>
                  <button
                    onClick={() => {
                      setCartDrawerOpen(false);
                      navigateTo('shop');
                    }}
                    className="mt-5 px-5 py-2 bg-[#702B38] text-white text-xs font-semibold tracking-wider uppercase rounded hover:bg-[#5B4035] transition-colors cursor-pointer"
                  >
                    Buka Katalog Shop
                  </button>
                </div>
              ) : (
                <>
                  {/* Cart Item List */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {cart.map(item => (
                      <div
                        key={item.product.id}
                        className="bg-white p-3 rounded border border-[#E9DCC3] flex gap-3 items-center"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-16 object-cover rounded shrink-0 border border-[#E9DCC3]"
                        />

                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-semibold text-[#702B38] truncate">
                            {item.product.name}
                          </h4>
                          <span className="text-[10px] text-gray-500 block">
                            {item.product.volume}
                          </span>
                          <span className="text-xs font-bold text-[#5B4035] tabular-nums">
                            Rp {item.product.price.toLocaleString('id-ID')}
                          </span>

                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex items-center border border-[#E9DCC3] rounded bg-[#FAF6EE]">
                              <button
                                onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                                className="p-1 text-gray-600 hover:text-[#702B38] cursor-pointer"
                                aria-label="Kurang"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 text-xs font-semibold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                                className="p-1 text-gray-600 hover:text-[#702B38] cursor-pointer"
                                aria-label="Tambah"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-gray-400 hover:text-red-600 p-1 cursor-pointer transition-colors"
                              title="Hapus"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Voucher promo section */}
                    <div className="pt-2">
                      <form onSubmit={handleApplyVoucher} className="flex gap-2">
                        <div className="relative flex-1">
                          <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
                          <input
                            type="text"
                            value={voucherCodeInput}
                            onChange={e => setVoucherCodeInput(e.target.value)}
                            placeholder="Kode Voucher (cth: LUNIAWELCOME)"
                            className="w-full bg-white border border-[#E9DCC3] rounded pl-8 pr-3 py-1.5 text-xs text-[#5B4035] uppercase focus:outline-hidden"
                          />
                        </div>
                        <button
                          type="submit"
                          className="px-3 py-1.5 bg-[#B58A3A] hover:bg-[#C9A050] text-[#5B4035] text-xs font-bold rounded transition-colors cursor-pointer"
                        >
                          Terapkan
                        </button>
                      </form>

                      {voucherFeedback.error && (
                        <p className="text-[11px] text-red-600 mt-1">{voucherFeedback.error}</p>
                      )}
                      {voucherFeedback.success && (
                        <p className="text-[11px] text-emerald-600 mt-1">{voucherFeedback.success}</p>
                      )}

                      {appliedVoucher && (
                        <div className="mt-2 flex items-center justify-between bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1.5 rounded text-xs">
                          <span>
                            Voucher aktif: <strong>{appliedVoucher.code}</strong> (-{appliedVoucher.discountPercent}%)
                          </span>
                          <button
                            onClick={removeVoucher}
                            className="text-xs text-red-600 hover:underline cursor-pointer"
                          >
                            Hapus
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Summary & Checkout Button */}
                  <div className="p-4 bg-white border-t border-[#E9DCC3] space-y-2.5">
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between text-gray-500">
                        <span>Subtotal Produk:</span>
                        <span className="tabular-nums">Rp {cartSubtotal.toLocaleString('id-ID')}</span>
                      </div>
                      {cartDiscount > 0 && (
                        <div className="flex justify-between text-emerald-600 font-medium">
                          <span>Diskon Voucher ({appliedVoucher?.code}):</span>
                          <span className="tabular-nums">-Rp {cartDiscount.toLocaleString('id-ID')}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-gray-500">
                        <span>Ongkos Kirim:</span>
                        <span>
                          {cartShippingFee === 0 ? (
                            <span className="text-emerald-600 font-semibold">GRATIS</span>
                          ) : (
                            `Rp ${cartShippingFee.toLocaleString('id-ID')}`
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm font-bold text-[#702B38] pt-1.5 border-t border-gray-100">
                        <span>Total Pembayaran:</span>
                        <span className="tabular-nums">Rp {cartTotal.toLocaleString('id-ID')}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setViewMode('checkout')}
                      className="w-full py-3 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-semibold tracking-wider uppercase rounded transition-colors shadow-xs cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Lanjut ke Pengiriman (Checkout)</span>
                      <ArrowRight className="w-4 h-4 text-[#B58A3A]" />
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
