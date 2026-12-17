import React, { useState } from 'react';
import { useLunia } from '../context/LuniaContext';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { showToast } = useLunia();

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Pertanyaan Layanan Spa');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  // FAQ Accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Bagaimana prosedur reservasi perawatan di LUNIA?',
      a: 'Anda dapat melakukan reservasi secara online melalui tombol "Book Now" di website ini. Pilih jenis perawatan, tanggal, dan jam yang masih tersedia. Setelah reservasi terkonfirmasi, Anda akan menerima nomor booking resmi.'
    },
    {
      q: 'Apakah ada kebijakan pembatalan atau perubahan jadwal (reschedule)?',
      a: 'Perubahan jadwal atau pembatalan dapat dilakukan melalui halaman Akun Pelanggan selambat-lambatnya 4 jam sebelum jam perawatan yang dijadwalkan tanpa dikenakan biaya administrasi.'
    },
    {
      q: 'Apakah tindakan estetika seperti Botox atau suntik medis bisa langsung dilakukan?',
      a: 'Tidak. Demi keselamatan dan kepatuhan medis, LUNIA mewajibkan sesi konsultasi fisik dan pemeriksaan menyeluruh oleh dokter berizin resmi terlebih dahulu untuk memastikan tidak ada kontraindikasi dan menentukan dosis yang tepat.'
    },
    {
      q: 'Apakah produk dan lulur LUNIA aman untuk ibu hamil atau kulit sangat sensitif?',
      a: 'Seluruh produk lulur dan perawatan kami berbahan alami ramah skin barrier. Namun, bagi ibu hamil kami memiliki protokol khusus (Pregnancy-Safe Ritual) tanpa minyak esensial tertentu. Silakan beri tahu terapis kami saat reservasi.'
    },
    {
      q: 'Berapa lama estimasi pengiriman pesanan skincare LUNIA?',
      a: 'Pengiriman untuk wilayah Jabodetabek memakan waktu 1-2 hari kerja. Untuk wilayah luar kota di seluruh Indonesia memakan waktu 2-4 hari kerja dengan ekspedisi resmi terdaftar.'
    }
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      showToast('Mohon lengkapi formulir pesan Anda.', 'error');
      return;
    }

    setIsSent(true);
    showToast('Pesan Anda berhasil terkirim! Tim Concierge LUNIA akan segera merespons.', 'success');
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Header Banner */}
      <section className="bg-[#702B38] text-[#F7F0DE] py-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B58A3A] block">
            Kami Siap Membantu Anda
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-white">
            Hubungi LUNIA Concierge
          </h1>
          <p className="text-sm sm:text-base text-[#E9DCC3] max-w-2xl mx-auto">
            Punya pertanyaan mengenai paket perawatan, reservasi privat, atau konsultasi produk? Tim kami dengan senang hati menyambut Anda.
          </p>
        </div>
      </section>

      {/* Main Grid: Info + Contact Form */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Direct Info & Location Map Placeholder */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-6 sm:p-8 rounded-sm border border-[#E9DCC3] shadow-xs space-y-6">
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                Informasi Kontak &amp; Lokasi
              </h3>

              <div className="space-y-4 text-xs text-[#5B4035]">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded bg-[#FAF6EE] text-[#702B38] flex items-center justify-center shrink-0 border border-[#B58A3A]/30">
                    <MapPin className="w-4 h-4 text-[#B58A3A]" />
                  </div>
                  <div>
                    <strong className="block text-sm font-semibold text-[#702B38]">
                      LUNIA Sanctuary Flagship
                    </strong>
                    <p className="text-gray-600 mt-0.5 leading-relaxed">
                      Jl. Senopati Raya No. 42, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12190
                    </p>
                    <span className="text-[10px] text-[#B58A3A] font-bold block mt-1">
                      (Tersedia Layanan Valet Parking &amp; Private Suites)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded bg-[#FAF6EE] text-[#702B38] flex items-center justify-center shrink-0 border border-[#B58A3A]/30">
                    <Clock className="w-4 h-4 text-[#B58A3A]" />
                  </div>
                  <div>
                    <strong className="block text-sm font-semibold text-[#702B38]">
                      Jam Operasional
                    </strong>
                    <p className="text-gray-600 mt-0.5">
                      Senin – Minggu: 09:00 – 21:00 WIB
                    </p>
                    <span className="text-[10px] text-gray-500 block">
                      *Reservasi terakhir pukul 19:30 WIB
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded bg-[#FAF6EE] text-[#702B38] flex items-center justify-center shrink-0 border border-[#B58A3A]/30">
                    <Phone className="w-4 h-4 text-[#B58A3A]" />
                  </div>
                  <div>
                    <strong className="block text-sm font-semibold text-[#702B38]">
                      WhatsApp Concierge (Placeholder Demo)
                    </strong>
                    <p className="text-gray-600 mt-0.5 font-mono">
                      +62 812-3456-7890
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded bg-[#FAF6EE] text-[#702B38] flex items-center justify-center shrink-0 border border-[#B58A3A]/30">
                    <Mail className="w-4 h-4 text-[#B58A3A]" />
                  </div>
                  <div>
                    <strong className="block text-sm font-semibold text-[#702B38]">
                      Email Resmi
                    </strong>
                    <p className="text-gray-600 mt-0.5">
                      concierge@luniawellness.id
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Location Map Simulation */}
            <div className="bg-[#FAF6EE] p-6 rounded-sm border border-[#B58A3A]/40 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#702B38] block">
                Peta Lokasi Sanctuary (Simulasi Interaktif)
              </span>

              <div className="relative h-48 w-full bg-[#E9DCC3] rounded overflow-hidden flex items-center justify-center border border-[#B58A3A]/30">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#702B38_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="relative z-10 text-center space-y-1 p-4 bg-white/90 backdrop-blur-xs rounded shadow-md border border-[#B58A3A]">
                  <MapPin className="w-6 h-6 text-[#702B38] mx-auto animate-bounce" />
                  <span className="font-serif font-bold text-xs text-[#702B38] block">
                    LUNIA Senopati Sanctuary
                  </span>
                  <span className="text-[10px] text-gray-500 block">
                    Kebayoran Baru, Jakarta Selatan
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-gray-500 italic text-center">
                Dekat pusat bisnis SCBD &bull; Parkir luas dengan penjagaan aman.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-sm border border-[#E9DCC3] shadow-xs space-y-6">
            <div className="border-b border-gray-100 pb-4">
              <h3 className="font-serif text-2xl font-bold text-[#702B38]">
                Kirim Pesan / Permintaan Informasi
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Isi formulir berikut dan staf kami akan membalas dalam waktu maksimal 2 jam kerja.
              </p>
            </div>

            {isSent ? (
              <div className="p-8 text-center space-y-4 bg-[#FAF6EE] rounded border border-[#B58A3A]/40">
                <CheckCircle2 className="w-12 h-12 text-[#702B38] mx-auto" />
                <h4 className="font-serif text-xl font-bold text-[#702B38]">
                  Pesan Anda Telah Diterima!
                </h4>
                <p className="text-xs text-[#5B4035] max-w-sm mx-auto">
                  Terima kasih, {name}. Tim Concierge LUNIA telah menerima pesan Anda dan akan menghubungi Anda via WhatsApp atau email.
                </p>
                <button
                  onClick={() => setIsSent(false)}
                  className="px-5 py-2 bg-[#702B38] text-white text-xs font-semibold rounded hover:bg-[#5B4035] cursor-pointer"
                >
                  Kirim Pesan Lainnya
                </button>
              </div>
            ) : (
              <form onSubmit={handleSendMessage} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-gray-700 mb-1">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Nama Anda"
                      className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded p-2.5 text-xs text-[#5B4035] focus:outline-hidden"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-gray-700 mb-1">
                      Nomor WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="0812-xxxx-xxxx"
                      className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded p-2.5 text-xs text-[#5B4035] focus:outline-hidden"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-gray-700 mb-1">
                      Alamat Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="email@anda.com"
                      className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded p-2.5 text-xs text-[#5B4035] focus:outline-hidden"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-gray-700 mb-1">
                      Kategori Kebutuhan
                    </label>
                    <select
                      value={subject}
                      onChange={e => setSubject(e.target.value)}
                      className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded p-2.5 text-xs text-[#5B4035] focus:outline-hidden"
                    >
                      <option value="Pertanyaan Layanan Spa">Pertanyaan Layanan Spa &amp; Ritual</option>
                      <option value="Reservasi Rombongan / Acara">Reservasi Rombongan / Acara Privat</option>
                      <option value="Konsultasi Produk Skincare">Konsultasi Produk Skincare</option>
                      <option value="Kerjasama Bisnis & Kemitraan">Kerjasama Bisnis &amp; Kemitraan</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    Isi Pesan
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="Tuliskan pertanyaan atau informasi yang ingin Anda ketahui..."
                    className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded p-2.5 text-xs text-[#5B4035] focus:outline-hidden"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-semibold tracking-wider uppercase rounded transition-colors shadow-xs cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-[#B58A3A]" />
                  <span>Kirimkan Pesan Anda</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="bg-[#FAF6EE] py-16 border-t border-[#E9DCC3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A3A]">
              Pertanyaan yang Sering Diajukan
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#702B38]">
              Frequently Asked Questions (FAQ)
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded border border-[#E9DCC3] overflow-hidden transition-all shadow-2xs"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF6EE]/50 transition-colors"
                  >
                    <span className="font-serif font-bold text-sm text-[#702B38]">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#B58A3A] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#B58A3A] shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs text-[#5B4035] leading-relaxed border-t border-gray-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
