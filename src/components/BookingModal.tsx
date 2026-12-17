import React, { useState, useEffect } from 'react';
import { useLunia } from '../context/LuniaContext';
import {
  X,
  Calendar as CalendarIcon,
  Clock,
  User,
  Phone,
  Mail,
  CheckCircle2,
  AlertCircle,
  FileText,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  QrCode,
  Download,
  MessageCircle,
  Copy,
  Check,
  ArrowLeft,
  CreditCard,
  Building2,
  RefreshCw,
  Wallet
} from 'lucide-react';
import { AVAILABLE_TIME_SLOTS } from '../data/initialData';

export const BookingModal: React.FC = () => {
  const {
    bookingModal,
    closeBookingModal,
    treatments,
    packages,
    createBooking,
    checkTimeSlotAvailability,
    navigateTo,
    customerProfile,
    showToast
  } = useLunia();

  // Wizard Views: 'form' | 'qris' | 'bank_transfer' | 'confirmed'
  const [viewStep, setViewStep] = useState<'form' | 'qris' | 'bank_transfer' | 'confirmed'>('form');

  // Selected treatment or package
  const [selectedType, setSelectedType] = useState<'treatment' | 'package'>('treatment');
  const [selectedId, setSelectedId] = useState<string>('');
  
  // Date and Time (default to tomorrow)
  const getTomorrowDateString = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const [selectedDate, setSelectedDate] = useState<string>(getTomorrowDateString());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('13:30');

  // Therapist Selection
  const therapistList = [
    { id: 'rina', name: 'Rina (Senior Specialist - Facial & Acupressure)' },
    { id: 'maya', name: 'Maya (Aroma & Body Spa Expert)' },
    { id: 'sari', name: 'Sari (Herbal & Traditional Lulur Specialist)' },
    { id: 'auto', name: 'Terapis Rekomendasi LUNIA (Auto-Assign)' }
  ];
  const [selectedTherapist, setSelectedTherapist] = useState<string>(therapistList[3].name);

  // Customer Contact Info - strictly empty by default (no pre-filled executive name)
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  // Payment Method Selection: 'qris_full' | 'bank_transfer' | 'qris_dp'
  const [paymentOption, setPaymentOption] = useState<'qris_full' | 'bank_transfer' | 'qris_dp'>('qris_full');

  // QRIS & Verification Simulation States
  const [previewBookingId, setPreviewBookingId] = useState<string>('');
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(14 * 60 + 59); // 14:59
  const [isVerifyingPayment, setIsVerifyingPayment] = useState<boolean>(false);
  const [copiedVA, setCopiedVA] = useState<boolean>(false);

  // Form error
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [confirmedBookingId, setConfirmedBookingId] = useState<string | null>(null);
  const [confirmedPaymentDetail, setConfirmedPaymentDetail] = useState<{
    method: string;
    amountPaid: number;
    remaining: number;
  }>({ method: '', amountPaid: 0, remaining: 0 });

  // Sync preselected treatment / package when modal opens
  useEffect(() => {
    if (bookingModal.packageId) {
      setSelectedType('package');
      setSelectedId(bookingModal.packageId);
    } else if (bookingModal.treatmentId) {
      setSelectedType('treatment');
      setSelectedId(bookingModal.treatmentId);
    } else {
      setSelectedType('treatment');
      setSelectedId(treatments[0]?.id || '');
    }
    setErrorMessage('');
    setViewStep('form');
    setConfirmedBookingId(null);
    setTimeLeftSeconds(14 * 60 + 59);
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');

    // Pre-generate pending booking number
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setPreviewBookingId(`LN-202412-${randomNum}`);
  }, [bookingModal, treatments]);

  // Countdown timer when in QRIS view
  useEffect(() => {
    if (viewStep !== 'qris' && viewStep !== 'bank_transfer') return;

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
  }, [viewStep]);

  if (!bookingModal.isOpen) return null;

  const currentItem = selectedType === 'package'
    ? packages.find(p => p.id === selectedId)
    : treatments.find(t => t.id === selectedId);

  const isMedical = selectedType === 'treatment' && (currentItem as any)?.isMedical;
  const medicalNote = (currentItem as any)?.medicalNote;

  // Format time mm:ss
  const formatCountdown = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Payment amounts
  const fullPrice = currentItem ? currentItem.price : 0;
  const dpAmount = 50000;
  const amountToPayNow = paymentOption === 'qris_dp' ? dpAmount : fullPrice;
  const remainingAtClinic = paymentOption === 'qris_dp' ? Math.max(0, fullPrice - dpAmount) : 0;

  // Step 1: Proceed to Payment from Form
  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!selectedId || !currentItem) {
      setErrorMessage('Silakan pilih layanan yang ingin Anda pesan.');
      return;
    }

    if (!selectedDate) {
      setErrorMessage('Silakan tentukan tanggal kunjungan.');
      return;
    }

    if (!selectedTimeSlot) {
      setErrorMessage('Silakan pilih jam kedatangan.');
      return;
    }

    if (!name.trim() || !phone.trim() || !email.trim()) {
      setErrorMessage('Mohon lengkapi nama, nomor telepon, dan email Anda.');
      return;
    }

    // Double-booking check
    const isSlotAvailable = checkTimeSlotAvailability(selectedDate, selectedTimeSlot);
    if (!isSlotAvailable) {
      setErrorMessage(
        `Jadwal pada tanggal ${selectedDate} pukul ${selectedTimeSlot} sudah dipesan klien lain. Silakan pilih jam atau tanggal lain.`
      );
      return;
    }

    // Route based on selected payment method
    if (paymentOption === 'qris_full' || paymentOption === 'qris_dp') {
      setViewStep('qris');
    } else {
      setViewStep('bank_transfer');
    }
  };

  // Step 2: Finalize booking after payment simulation
  const handleFinalizeBooking = (paidMethodTitle: string) => {
    if (!currentItem) return;

    setIsVerifyingPayment(true);

    setTimeout(() => {
      setIsVerifyingPayment(false);

      const result = createBooking({
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        treatmentId: currentItem.id,
        treatmentName: currentItem.name,
        treatmentCategory: selectedType === 'package' ? 'Signature Package' : (currentItem as any).categoryLabel,
        therapist: selectedTherapist,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        notes: notes.trim(),
        totalPrice: currentItem.price,
        paymentMethod: paidMethodTitle,
        downPaymentAmount: paymentOption === 'qris_dp' ? dpAmount : undefined
      });

      if (result.success && result.bookingId) {
        setConfirmedBookingId(result.bookingId);
        setConfirmedPaymentDetail({
          method: paidMethodTitle,
          amountPaid: amountToPayNow,
          remaining: remainingAtClinic
        });
        setViewStep('confirmed');
      } else {
        setErrorMessage(result.message);
        setViewStep('form');
      }
    }, 1200);
  };

  // Download QR Code image action
  const handleDownloadQR = () => {
    const link = document.createElement('a');
    link.href = '/assets/aistudio/WhatsApp_Image_2026-12-01_at_14.53.01_e7f0a6c1.jpeg';
    link.download = `QRIS-LUNIA-${previewBookingId}.jpeg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Gambar Kode QRIS berhasil diunduh.', 'success');
  };

  // Copy Virtual Account number
  const handleCopyVA = (vaNumber: string) => {
    navigator.clipboard.writeText(vaNumber);
    setCopiedVA(true);
    showToast('Nomor Virtual Account disalin ke clipboard.', 'info');
    setTimeout(() => setCopiedVA(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-[#FAF6EE] rounded-sm max-w-2xl w-full max-h-[94vh] overflow-y-auto shadow-2xl border border-[#B58A3A]/40 my-6">
        {/* Header */}
        <div className="sticky top-0 bg-[#702B38] text-[#F7F0DE] px-6 py-4 flex items-center justify-between border-b border-[#B58A3A]/30 z-20">
          <div className="flex items-center gap-2.5">
            {viewStep === 'qris' || viewStep === 'bank_transfer' ? (
              <button
                type="button"
                onClick={() => setViewStep('form')}
                className="p-1 -ml-1 text-[#F7F0DE]/80 hover:text-white rounded hover:bg-white/10 transition-colors cursor-pointer mr-1"
                title="Kembali ke formulir"
              >
                <ArrowLeft className="w-5 h-5 text-[#B58A3A]" />
              </button>
            ) : (
              <CalendarIcon className="w-5 h-5 text-[#B58A3A]" />
            )}
            <div>
              <h3 className="font-serif text-lg font-semibold tracking-wide">
                {viewStep === 'qris'
                  ? 'Pembayaran Instan via QRIS'
                  : viewStep === 'bank_transfer'
                  ? 'Pembayaran Transfer Bank (VA)'
                  : viewStep === 'confirmed'
                  ? 'Reservasi & Pembayaran Berhasil'
                  : 'Reservasi Pengalaman LUNIA'}
              </h3>
              <p className="text-[11px] text-[#E9DCC3]/80">
                LUNIA Face, Body &amp; Wellness Center
              </p>
            </div>
          </div>

          <button
            onClick={closeBookingModal}
            className="p-1 rounded-full text-[#F7F0DE]/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ============================================================== */}
        {/* VIEW 1: QRIS PAYMENT MODAL / SECTION                          */}
        {/* ============================================================== */}
        {viewStep === 'qris' ? (
          <div className="p-5 sm:p-7 space-y-6 animate-fadeIn">
            {/* Header: Official QRIS Logo & Support Badges */}
            <div className="bg-white p-4 rounded-sm border border-[#E9DCC3] shadow-2xs space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-2.5">
                <div className="flex items-center gap-2.5">
                  {/* QRIS Official Logo Mark Badge */}
                  <div className="bg-white border-2 border-[#E9DCC3] px-2 py-0.5 rounded flex items-center shadow-2xs">
                    <span className="font-extrabold font-mono text-base tracking-tighter text-[#1C1C1E]">
                      QR<span className="text-[#ED1C24]">I</span>S
                    </span>
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#702B38] leading-tight">
                      {paymentOption === 'qris_dp'
                        ? 'Down Payment (DP) Minimal Rp50.000 via QRIS'
                        : 'Pembayaran Penuh Instan via QRIS'}
                    </h4>
                    <span className="text-[10px] text-gray-500 font-medium block">
                      Quick Response Code Indonesian Standard (ASPI / Bank Indonesia)
                    </span>
                  </div>
                </div>

                {/* Countdown Timer */}
                <div className="flex items-center gap-1.5 bg-amber-50 text-amber-900 border border-amber-200 px-3 py-1 rounded text-xs font-mono font-bold shrink-0">
                  <Clock className="w-3.5 h-3.5 text-[#B58A3A] animate-pulse" />
                  <span>Selesaikan dalam: {formatCountdown(timeLeftSeconds)}</span>
                </div>
              </div>

              {/* Supported E-Wallets & Banks info strip */}
              <p className="text-[11px] text-gray-600 leading-relaxed">
                Mendukung semua e-wallet (<strong className="text-[#5B4035]">GoPay, OVO, DANA, LinkAja, ShopeePay</strong>) &amp; Mobile Banking (<strong className="text-[#5B4035]">BCA Mobile, Livin by Mandiri, BRImo, BNI Mobile, CIMB Octo</strong>, dan seluruh bank peserta QRIS).
              </p>
            </div>

            {/* Transaction Details & QR Code Visual Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Left Column: Authentic QRIS Visual Asset */}
              <div className="md:col-span-6 bg-white p-4 rounded-sm border-2 border-[#B58A3A] shadow-md flex flex-col items-center text-center space-y-3 relative">
                {/* Decorative Banner */}
                <div className="w-full bg-[#FAF6EE] border-b border-[#E9DCC3] pb-2 pt-1 text-center">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#702B38] block">
                    NMID: ID1026580879462
                  </span>
                  <span className="text-xs font-serif font-bold text-[#5B4035]">
                    LUNIA WELLNESS CENTER
                  </span>
                  <span className="text-[10px] text-gray-500 block">
                    (widy's business &bull; A01)
                  </span>
                </div>

                {/* QR Image Asset */}
                <div className="relative w-full max-w-[260px] aspect-[3/4] bg-white rounded overflow-hidden shadow-inner border border-gray-200 p-1 flex items-center justify-center">
                  <img
                    src="/assets/aistudio/WhatsApp_Image_2026-12-01_at_14.53.01_e7f0a6c1.jpeg"
                    alt="Kode QRIS Resmi LUNIA Wellness Center"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="text-[10px] text-gray-500 space-y-0.5">
                  <span className="block font-semibold text-[#702B38]">
                    SATU QRIS UNTUK SEMUA APLIKASI
                  </span>
                  <span className="block text-[9px]">
                    Dicetak oleh Penyelenggara Resmi &bull; Versi 1.0.03
                  </span>
                </div>

                {/* Download QR Action Button */}
                <button
                  type="button"
                  onClick={handleDownloadQR}
                  className="w-full py-2 bg-[#FAF6EE] hover:bg-[#E9DCC3] text-[#702B38] border border-[#B58A3A]/60 rounded-xs text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#B58A3A]" />
                  <span>Unduh Gambar Kode QR</span>
                </button>
              </div>

              {/* Right Column: Transaction Summary & Instructions */}
              <div className="md:col-span-6 space-y-4">
                {/* Summary Table */}
                <div className="bg-white p-4 rounded-sm border border-[#E9DCC3] shadow-2xs space-y-2.5 text-xs">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#B58A3A] block border-b border-gray-100 pb-1">
                    Rincian Transaksi Reservasi:
                  </span>

                  <div className="flex justify-between border-b border-gray-100 pb-1.5">
                    <span className="text-gray-500">No. Reservasi:</span>
                    <span className="font-mono font-bold text-[#702B38]">{previewBookingId}</span>
                  </div>

                  <div className="flex justify-between border-b border-gray-100 pb-1.5">
                    <span className="text-gray-500">Nama Klien:</span>
                    <span className="font-semibold text-gray-800">{name.trim() || '[Nama Klien]'}</span>
                  </div>

                  <div className="flex justify-between border-b border-gray-100 pb-1.5">
                    <span className="text-gray-500">Treatment:</span>
                    <span className="font-semibold text-gray-800 text-right max-w-[180px] truncate">
                      {currentItem?.name}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-gray-100 pb-1.5">
                    <span className="text-gray-500">Jadwal:</span>
                    <span className="text-gray-800 font-medium">
                      {selectedDate} &bull; {selectedTimeSlot} WIB
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-gray-100 pb-1.5">
                    <span className="text-gray-500">Terapis:</span>
                    <span className="text-gray-800 font-medium text-right max-w-[180px] truncate">
                      {selectedTherapist}
                    </span>
                  </div>

                  {paymentOption === 'qris_dp' ? (
                    <>
                      <div className="flex justify-between text-gray-500">
                        <span>Total Biaya Treatment:</span>
                        <span className="tabular-nums">Rp {fullPrice.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between text-emerald-700 font-bold border-t border-gray-100 pt-1.5">
                        <span>Nominal DP Dibayar Sekarang:</span>
                        <span className="font-serif text-base tabular-nums">Rp {dpAmount.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between text-[11px] text-gray-500 italic bg-[#FAF6EE] p-2 rounded">
                        <span>Sisa dibayar di kasir saat kedatangan:</span>
                        <span className="font-semibold text-[#702B38] tabular-nums">
                          Rp {remainingAtClinic.toLocaleString('id-ID')}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="flex justify-between text-sm font-bold text-[#702B38] border-t border-gray-100 pt-2">
                      <span>Total Pembayaran (Lunas):</span>
                      <span className="font-serif text-lg tabular-nums">
                        Rp {fullPrice.toLocaleString('id-ID')}
                      </span>
                    </div>
                  )}
                </div>

                {/* Instructions Steps (1-4) */}
                <div className="bg-[#FAF6EE] p-3.5 rounded border border-[#E9DCC3] space-y-1.5 text-xs text-[#5B4035]">
                  <strong className="block font-serif text-[#702B38] text-[11px]">
                    Petunjuk Pembayaran QRIS:
                  </strong>
                  <ol className="list-decimal list-inside space-y-1 text-[11px] text-gray-700 leading-snug">
                    <li>Buka aplikasi e-wallet atau mobile banking Anda (GoPay, OVO, DANA, BCA, Livin, dll.).</li>
                    <li>Pindai (scan) kode QR di samping atau unggah gambar yang telah diunduh.</li>
                    <li>Periksa nama merchant: <strong>"LUNIA WELLNESS CENTER" (widy's business)</strong>.</li>
                    <li>Pastikan nominal pembayaran <strong>Rp {amountToPayNow.toLocaleString('id-ID')}</strong> lalu konfirmasi transaksi.</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[#E9DCC3] flex flex-col sm:flex-row items-center justify-between gap-3">
              <a
                href={`https://wa.me/6281234567890?text=Halo%20LUNIA%20Concierge,%20saya%20butuh%20bantuan%20terkait%20pembayaran%20QRIS%20untuk%20reservasi%20${previewBookingId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#702B38] hover:text-[#B58A3A] hover:underline flex items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4 text-[#B58A3A]" />
                <span>Hubungi Admin WA jika Terkendala</span>
              </a>

              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setViewStep('form')}
                  className="px-4 py-2.5 text-xs text-gray-600 hover:text-black transition-colors border border-gray-300 rounded cursor-pointer"
                >
                  Ubah Jadwal / Data
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleFinalizeBooking(
                      paymentOption === 'qris_dp'
                        ? 'DP Rp50.000 via QRIS (Demo)'
                        : 'Lunas via QRIS (Demo)'
                    )
                  }
                  disabled={isVerifyingPayment}
                  className="flex-1 sm:flex-initial px-6 py-2.5 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-bold tracking-wider uppercase rounded transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
                >
                  {isVerifyingPayment ? (
                    <>
                      <RefreshCw className="w-4 h-4 text-[#B58A3A] animate-spin" />
                      <span>Memverifikasi QRIS...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#B58A3A]" />
                      <span>Saya Sudah Bayar (Konfirmasi Otomatis)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ) : viewStep === 'bank_transfer' ? (
          /* ============================================================== */
          /* VIEW 2: BANK TRANSFER (VIRTUAL ACCOUNT)                        */
          /* ============================================================== */
          <div className="p-6 sm:p-8 space-y-6 animate-fadeIn">
            <div className="bg-white p-5 rounded border border-[#E9DCC3] shadow-2xs space-y-4 text-xs">
              <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                <h4 className="font-serif font-bold text-base text-[#702B38] flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#B58A3A]" />
                  <span>Transfer Bank Virtual Account (Simulasi DEMO)</span>
                </h4>
                <span className="font-mono text-xs font-bold text-gray-500">
                  {previewBookingId}
                </span>
              </div>

              {/* VA Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-1.5">
                  <span className="font-bold text-[#702B38] block text-[11px]">BCA Virtual Account</span>
                  <div className="flex items-center justify-between font-mono text-sm font-bold text-[#5B4035] bg-white p-2 rounded border border-[#E9DCC3]">
                    <span>88012-081234567890</span>
                    <button
                      type="button"
                      onClick={() => handleCopyVA('88012081234567890')}
                      className="text-xs text-[#B58A3A] hover:text-[#702B38]"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="text-[10px] text-gray-500 block">Atas Nama: LUNIA WELLNESS</span>
                </div>

                <div className="p-3.5 bg-[#FAF6EE] rounded border border-[#E9DCC3] space-y-1.5">
                  <span className="font-bold text-[#702B38] block text-[11px]">Mandiri Virtual Account</span>
                  <div className="flex items-center justify-between font-mono text-sm font-bold text-[#5B4035] bg-white p-2 rounded border border-[#E9DCC3]">
                    <span>89012-081234567890</span>
                    <button
                      type="button"
                      onClick={() => handleCopyVA('89012081234567890')}
                      className="text-xs text-[#B58A3A] hover:text-[#702B38]"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="text-[10px] text-gray-500 block">Atas Nama: LUNIA WELLNESS</span>
                </div>
              </div>

              <div className="flex justify-between items-center p-3 bg-white border border-[#E9DCC3] rounded">
                <span className="text-gray-500">Total yang Harus Ditransfer:</span>
                <span className="font-serif font-bold text-lg text-[#702B38] tabular-nums">
                  Rp {fullPrice.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setViewStep('form')}
                className="px-4 py-2.5 text-xs text-gray-600 border border-gray-300 rounded cursor-pointer"
              >
                Kembali ke Formulir
              </button>

              <button
                type="button"
                onClick={() => handleFinalizeBooking('Transfer Bank Virtual Account (Demo)')}
                disabled={isVerifyingPayment}
                className="w-full sm:w-auto px-6 py-2.5 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-bold tracking-wider uppercase rounded transition-colors shadow-xs cursor-pointer flex items-center justify-center gap-2"
              >
                {isVerifyingPayment ? (
                  <>
                    <RefreshCw className="w-4 h-4 text-[#B58A3A] animate-spin" />
                    <span>Memverifikasi Transfer...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#B58A3A]" />
                    <span>Saya Sudah Transfer (Konfirmasi)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ) : viewStep === 'confirmed' ? (
          /* ============================================================== */
          /* VIEW 3: CONFIRMATION SUCCESS SCREEN                            */
          /* ============================================================== */
          <div className="p-8 text-center space-y-6 animate-fadeIn">
            <div className="w-16 h-16 bg-[#B58A3A]/20 text-[#702B38] rounded-full flex items-center justify-center mx-auto border border-[#B58A3A]">
              <CheckCircle2 className="w-10 h-10 text-[#702B38]" />
            </div>

            <div>
              <span className="text-xs uppercase tracking-widest text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded font-bold inline-block mb-1 border border-emerald-200">
                PEMBAYARAN &amp; RESERVASI TERVERIFIKASI (DEMO)
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#702B38]">
                Terima Kasih{name.trim() ? `, ${name}` : ''}!
              </h2>
              <p className="text-sm text-[#5B4035] mt-2 max-w-md mx-auto">
                Nomor reservasi resmi Anda adalah{' '}
                <strong className="text-[#702B38] font-mono font-bold text-base px-2 py-0.5 bg-[#E9DCC3]/60 rounded">
                  {confirmedBookingId}
                </strong>
                . Bukti transaksi dan pengingat jadwal telah tercatat rapi di akun Anda.
              </p>
            </div>

            {/* Summary card */}
            <div className="bg-white p-5 rounded border border-[#E9DCC3] max-w-md mx-auto text-left text-xs space-y-2.5">
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Layanan:</span>
                <span className="font-semibold text-[#702B38]">{currentItem?.name}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Terapis:</span>
                <span className="font-semibold text-gray-800">{selectedTherapist}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Jadwal:</span>
                <span className="font-semibold text-gray-800">
                  {selectedDate} &bull; Pukul {selectedTimeSlot} WIB
                </span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Metode Pembayaran:</span>
                <span className="font-semibold text-emerald-800">
                  {confirmedPaymentDetail.method}
                </span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Jumlah Dibayar:</span>
                <span className="font-bold text-sm text-[#702B38] tabular-nums">
                  Rp {confirmedPaymentDetail.amountPaid.toLocaleString('id-ID')}
                </span>
              </div>
              {confirmedPaymentDetail.remaining > 0 && (
                <div className="flex justify-between text-amber-800 bg-amber-50 p-2 rounded">
                  <span>Sisa Bayar di Kasir Klinik:</span>
                  <span className="font-bold tabular-nums">
                    Rp {confirmedPaymentDetail.remaining.toLocaleString('id-ID')}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <button
                onClick={() => {
                  closeBookingModal();
                  navigateTo('account');
                }}
                className="px-6 py-2.5 bg-[#702B38] text-white text-xs font-semibold tracking-wider uppercase rounded hover:bg-[#5B4035] transition-colors cursor-pointer"
              >
                Lihat di Akun Saya
              </button>
              <button
                onClick={closeBookingModal}
                className="px-6 py-2.5 bg-[#FAF6EE] text-[#5B4035] border border-[#B58A3A] text-xs font-semibold tracking-wider uppercase rounded hover:bg-[#E9DCC3] transition-colors cursor-pointer"
              >
                Selesai
              </button>
            </div>
          </div>
        ) : (
          /* ============================================================== */
          /* VIEW 4: MAIN RESERVATION FORM                                  */
          /* ============================================================== */
          <form onSubmit={handleProceedToPayment} className="p-6 space-y-6">
            {/* Step 1: Select Type & Treatment */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#702B38]">
                1. Pilih Jenis Layanan / Paket
              </label>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedType('treatment');
                    setSelectedId(treatments[0]?.id || '');
                  }}
                  className={`py-2 px-3 text-xs font-medium rounded border transition-colors cursor-pointer ${
                    selectedType === 'treatment'
                      ? 'bg-[#702B38] text-white border-[#702B38]'
                      : 'bg-white text-[#5B4035] border-[#E9DCC3] hover:bg-[#F7F0DE]'
                  }`}
                >
                  Katalog Treatment Satuan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedType('package');
                    setSelectedId(packages[0]?.id || '');
                  }}
                  className={`py-2 px-3 text-xs font-medium rounded border transition-colors cursor-pointer ${
                    selectedType === 'package'
                      ? 'bg-[#702B38] text-white border-[#702B38]'
                      : 'bg-white text-[#5B4035] border-[#E9DCC3] hover:bg-[#F7F0DE]'
                  }`}
                >
                  Signature Package Eksklusif
                </button>
              </div>

              {/* Dropdown select */}
              <select
                value={selectedId}
                onChange={e => setSelectedId(e.target.value)}
                className="w-full bg-white border border-[#B58A3A]/40 rounded px-3 py-2 text-sm text-[#5B4035] focus:outline-hidden focus:border-[#702B38]"
              >
                {selectedType === 'treatment'
                  ? treatments.map(t => (
                      <option key={t.id} value={t.id}>
                        [{t.categoryLabel}] {t.name} — Rp {t.price.toLocaleString('id-ID')} ({t.durationMin} Menit)
                      </option>
                    ))
                  : packages.map(p => (
                      <option key={p.id} value={p.id}>
                        [Paket] {p.name} — Rp {p.price.toLocaleString('id-ID')} ({p.durationMin} Menit)
                      </option>
                    ))}
              </select>

              {/* Selected service preview */}
              {currentItem && (
                <div className="bg-white p-3.5 rounded border border-[#E9DCC3] flex gap-3 text-xs">
                  <img
                    src={currentItem.image}
                    alt={currentItem.name}
                    className="w-16 h-16 object-cover rounded shrink-0 border border-[#E9DCC3]"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-[#702B38]">
                        {currentItem.name}
                      </span>
                      <span className="font-bold text-[#702B38] tabular-nums">
                        Rp {currentItem.price.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <p className="text-gray-600 line-clamp-2">
                      {(currentItem as any).shortDesc || (currentItem as any).description}
                    </p>
                    <div className="text-[11px] text-[#B58A3A] font-medium">
                      Estimasi durasi: {currentItem.durationMin} menit
                    </div>
                  </div>
                </div>
              )}

              {/* Medical Aesthetic Disclaimer */}
              {isMedical && (
                <div className="bg-[#FAF0E6] border border-[#B58A3A] p-3 rounded text-xs text-[#5B4035] flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#B58A3A] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-semibold text-[#702B38]">
                      Pemberitahuan Medis Khusus:
                    </strong>
                    <span>{medicalNote}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Step 2: Date & Available Time Slot */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#702B38]">
                  2. Pilih Tanggal
                </label>
                <div className="relative">
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={selectedDate}
                    onChange={e => setSelectedDate(e.target.value)}
                    className="w-full bg-white border border-[#B58A3A]/40 rounded px-3 py-2 text-sm text-[#5B4035] focus:outline-hidden focus:border-[#702B38]"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#702B38]">
                  3. Pilih Jam Kedatangan
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {AVAILABLE_TIME_SLOTS.map(slot => {
                    const isAvailable = checkTimeSlotAvailability(selectedDate, slot);
                    const isSelected = selectedTimeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={!isAvailable}
                        onClick={() => setSelectedTimeSlot(slot)}
                        className={`py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer ${
                          !isAvailable
                            ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed line-through'
                            : isSelected
                            ? 'bg-[#702B38] text-white border-[#702B38]'
                            : 'bg-white text-[#5B4035] border-[#E9DCC3] hover:border-[#B58A3A]'
                        }`}
                        title={!isAvailable ? 'Jadwal telah terisi' : `Pukul ${slot}`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 3: Therapist Selection */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#702B38]">
                4. Pilih Terapis Anda
              </label>
              <select
                value={selectedTherapist}
                onChange={e => setSelectedTherapist(e.target.value)}
                className="w-full bg-white border border-[#B58A3A]/40 rounded px-3 py-2 text-xs text-[#5B4035] focus:outline-hidden"
              >
                {therapistList.map(t => (
                  <option key={t.id} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 4: Customer Information */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#702B38]">
                5. Data Kontak &amp; Preferensi
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] text-gray-600 mb-1">Nama Lengkap</label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Masukkan nama lengkap Anda"
                    className="w-full bg-white border border-[#B58A3A]/40 rounded px-3 py-1.5 text-xs text-[#5B4035] focus:outline-hidden"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-gray-600 mb-1">Nomor WhatsApp</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="0812-xxxx-xxxx"
                    className="w-full bg-white border border-[#B58A3A]/40 rounded px-3 py-1.5 text-xs text-[#5B4035] focus:outline-hidden"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-gray-600 mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full bg-white border border-[#B58A3A]/40 rounded px-3 py-1.5 text-xs text-[#5B4035] focus:outline-hidden"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-gray-600 mb-1">
                  Catatan Tambahan / Permintaan Khusus (Opsional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="Contoh: Preferensi aromaterapi melati, memiliki riwayat alergi tertentu, atau permohonan khusus lainnya."
                  className="w-full bg-white border border-[#B58A3A]/40 rounded p-2.5 text-xs text-[#5B4035] focus:outline-hidden placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Step 5: Payment Method Selection */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#702B38]">
                6. Metode Pembayaran (Payment Method)
              </label>

              <div className="space-y-2">
                {/* Option 1: QRIS Full (Recommended) */}
                <label
                  className={`flex items-start justify-between p-3.5 rounded border cursor-pointer transition-all ${
                    paymentOption === 'qris_full'
                      ? 'bg-white border-[#702B38] shadow-xs'
                      : 'bg-white/60 border-[#E9DCC3] hover:border-[#B58A3A]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="radio"
                      name="payment_option"
                      checked={paymentOption === 'qris_full'}
                      onChange={() => setPaymentOption('qris_full')}
                      className="mt-1 accent-[#702B38]"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <strong className="text-xs text-[#702B38] font-bold">
                          QRIS (Pembayaran Instan)
                        </strong>
                        <span className="text-[10px] bg-[#B58A3A] text-white px-2 py-0.2 rounded font-bold uppercase tracking-wider">
                          Direkomendasikan
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-600 mt-0.5">
                        Scan cepat bebas biaya admin via GoPay, OVO, DANA, BCA, Mandiri, BRImo, dll.
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#702B38] tabular-nums shrink-0">
                    Rp {fullPrice.toLocaleString('id-ID')}
                  </span>
                </label>

                {/* Option 2: Bayar di Klinik (DP Minimal Rp50.000 via QRIS) */}
                <label
                  className={`flex items-start justify-between p-3.5 rounded border cursor-pointer transition-all ${
                    paymentOption === 'qris_dp'
                      ? 'bg-white border-[#702B38] shadow-xs'
                      : 'bg-white/60 border-[#E9DCC3] hover:border-[#B58A3A]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="radio"
                      name="payment_option"
                      checked={paymentOption === 'qris_dp'}
                      onChange={() => setPaymentOption('qris_dp')}
                      className="mt-1 accent-[#702B38]"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <strong className="text-xs text-[#5B4035] font-bold">
                          Bayar di Klinik (DP Minimal Rp50.000 via QRIS)
                        </strong>
                      </div>
                      <p className="text-[11px] text-gray-600 mt-0.5">
                        Kunci slot reservasi dengan membayar DP Rp50.000 sekarang via QRIS, sisa dibayar di kasir saat kedatangan.
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#B58A3A] tabular-nums shrink-0">
                    DP: Rp 50.000
                  </span>
                </label>

                {/* Option 3: Transfer Bank (VA) */}
                <label
                  className={`flex items-start justify-between p-3.5 rounded border cursor-pointer transition-all ${
                    paymentOption === 'bank_transfer'
                      ? 'bg-white border-[#702B38] shadow-xs'
                      : 'bg-white/60 border-[#E9DCC3] hover:border-[#B58A3A]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="radio"
                      name="payment_option"
                      checked={paymentOption === 'bank_transfer'}
                      onChange={() => setPaymentOption('bank_transfer')}
                      className="mt-1 accent-[#702B38]"
                    />
                    <div>
                      <strong className="text-xs text-[#5B4035] font-bold">
                        Transfer Bank (BCA &amp; Mandiri Virtual Account)
                      </strong>
                      <p className="text-[11px] text-gray-600 mt-0.5">
                        Transfer manual via ATM, m-Banking, atau Internet Banking.
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#5B4035] tabular-nums shrink-0">
                    Rp {fullPrice.toLocaleString('id-ID')}
                  </span>
                </label>
              </div>
            </div>

            {/* Error message */}
            {errorMessage && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Footer Summary & Proceed to Payment Button */}
            <div className="pt-4 border-t border-[#E9DCC3] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-[11px] text-gray-500 block">
                  {paymentOption === 'qris_dp' ? 'Nominal DP Dibayar Sekarang:' : 'Total Tagihan Layanan:'}
                </span>
                <span className="text-xl font-bold font-serif text-[#702B38] tabular-nums">
                  Rp {amountToPayNow.toLocaleString('id-ID')}
                </span>
                {paymentOption === 'qris_dp' && (
                  <span className="text-[10px] text-[#B58A3A] block font-medium">
                    *Sisa Rp {remainingAtClinic.toLocaleString('id-ID')} dibayar saat kedatangan di kasir klinik
                  </span>
                )}
              </div>

              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={closeBookingModal}
                  className="px-4 py-2.5 text-xs text-gray-600 hover:text-gray-800 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 sm:flex-initial px-6 py-2.5 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-semibold tracking-wider uppercase rounded transition-all shadow-xs cursor-pointer flex items-center justify-center gap-2"
                >
                  {paymentOption === 'qris_full' || paymentOption === 'qris_dp' ? (
                    <>
                      <QrCode className="w-4 h-4 text-[#B58A3A]" />
                      <span>Lanjut Pembayaran QRIS</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4 text-[#B58A3A]" />
                      <span>Lanjut Transfer Bank</span>
                    </>
                  )}
                  <ArrowRight className="w-4 h-4 text-[#B58A3A]" />
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
