import React, { useState } from 'react';
import { useLunia } from '../context/LuniaContext';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo, showToast, toggleAdminMode, isAdminMode } = useLunia();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      showToast('Mohon masukkan alamat email yang valid.', 'error');
      return;
    }
    setNewsletterSubscribed(true);
    showToast('Terima kasih! Kode voucher LUNIAWELCOME telah dikirim ke email Anda.', 'success');
  };

  return (
    <footer className="bg-[#5B4035] text-[#F7F0DE] pt-16 pb-12 border-t border-[#B58A3A]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#E9DCC3]/20">
          {/* Col 1: Brand Info & Identity (2 cols on large screen) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/Logo_LUNIA_e0a42e0a.png"
                alt="LUNIA Official Logo"
                className="h-14 w-14 object-contain rounded-md bg-[#FAF6EE] p-1 shadow-md"
              />
              <div>
                <span className="font-serif text-2xl font-bold tracking-widest text-[#F7F0DE] block">
                  LUNIA
                </span>
                <span className="text-[11px] tracking-[0.25em] uppercase text-[#B58A3A] font-medium block">
                  Beauty Beyond the Surface
                </span>
              </div>
            </div>

            <p className="text-sm text-[#E9DCC3]/80 leading-relaxed max-w-sm pt-2">
              LUNIA menghadirkan harmoni perawatan kecantikan wajah dan tubuh holistik. Memadukan teknologi dermatologi modern dengan kearifan tradisi lulur dan spa keraton Indonesia untuk memancarkan pesona sejati Anda.
            </p>

            <div className="pt-2 text-xs text-[#E9DCC3]/70 space-y-1">
              <p className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B58A3A]" />
                Kategori: Face, Body &amp; Wellness Center
              </p>
              <p className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B58A3A]" />
                Sertifikasi: 100% Licensed Skin Therapists &amp; Doctors
              </p>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-[#B58A3A] tracking-wider">
              Eksplorasi
            </h4>
            <ul className="space-y-2 text-sm text-[#E9DCC3]/80">
              <li>
                <button
                  onClick={() => navigateTo('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us (Profil &amp; Filosofi)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('treatments')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Treatments Catalog
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('consultation')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Online Skin Consultation
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('shop')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  LUNIA Skincare Shop
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('journal')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  LUNIA Journal &amp; Edukasi
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('rps-hub')}
                  className="hover:text-white transition-colors cursor-pointer text-[#E9DCC3] hover:text-[#B58A3A] flex items-center gap-1.5"
                >
                  <span>Business &amp; RPS Hub</span>
                  <span className="text-[10px] bg-[#B58A3A] text-white px-1.5 py-0.2 rounded">14 Modul</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Hubungi Kami &amp; Lokasi
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Signature Experiences & Contact */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-[#B58A3A] tracking-wider">
              Layanan Utama
            </h4>
            <ul className="space-y-2 text-sm text-[#E9DCC3]/80">
              <li>
                <button
                  onClick={() => navigateTo('treatments')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Face Rituals &amp; Facials
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('treatments')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Traditional Lulur &amp; Scrub
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('treatments')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Indonesian Traditional Massage
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('treatments')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Luxury Flower Bath
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('treatments')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Botox &amp; Aesthetic Consultation
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('account')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  LUNIA Privé Loyalty Program
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Operational & Newsletter */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold text-[#B58A3A] tracking-wider">
              Jam &amp; Kontak
            </h4>

            <div className="space-y-2.5 text-xs text-[#E9DCC3]/90">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#B58A3A] shrink-0 mt-0.5" />
                <span>Senin – Minggu: 09:00 – 21:00 WIB</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#B58A3A] shrink-0 mt-0.5" />
                <span>Jl. Senopati Raya No. 42, Kebayoran Baru, Jakarta Selatan</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#B58A3A] shrink-0" />
                <span>concierge@luniawellness.id</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#B58A3A] shrink-0" />
                <span>+62 812-3456-7890 (WhatsApp Demo)</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="pt-2">
              <span className="text-xs font-semibold text-[#F7F0DE] block mb-2">
                Daftar Buletin &amp; Promo Eksklusif
              </span>
              {newsletterSubscribed ? (
                <div className="flex items-center gap-2 text-xs text-[#B58A3A] bg-[#702B38]/50 p-2 rounded">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Terima kasih! Anda telah terdaftar.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="flex gap-1.5">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={e => setNewsletterEmail(e.target.value)}
                    placeholder="Email Anda..."
                    className="bg-[#FAF6EE] text-[#5B4035] text-xs px-3 py-2 rounded-xs focus:outline-hidden w-full placeholder:text-[#5B4035]/60"
                  />
                  <button
                    type="submit"
                    className="bg-[#B58A3A] hover:bg-[#C9A050] text-[#5B4035] px-3 py-2 rounded-xs transition-colors cursor-pointer"
                    aria-label="Subscribe"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar & Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#E9DCC3]/70">
          <div>
            <p>
              &copy; {new Date().getFullYear()} LUNIA Face, Body &amp; Wellness Center. Seluruh hak cipta dilindungi.
            </p>
            <p className="text-[11px] text-[#B58A3A] mt-1">
              DEMO NOTICE: Website ini dibuat sebagai representasi demo profesional. Transaksi finansial dan booking bersifat simulasi edukatif.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => navigateTo('about')}
              className="hover:underline hover:text-white"
            >
              Kebijakan Privasi
            </button>
            <button
              onClick={() => navigateTo('contact')}
              className="hover:underline hover:text-white"
            >
              Syarat &amp; Ketentuan
            </button>
            <button
              onClick={toggleAdminMode}
              className="flex items-center gap-1.5 text-[#B58A3A] hover:text-white underline cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{isAdminMode ? 'Kembali ke Customer' : 'Akses Admin Demo'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
