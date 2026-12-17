import React, { useState } from 'react';
import { useLunia } from '../context/LuniaContext';
import {
  ShoppingBag,
  User,
  Calendar,
  Menu,
  X,
  Sparkles,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    activePage,
    navigateTo,
    cart,
    setCartDrawerOpen,
    openBookingModal,
    isAdminMode,
    toggleAdminMode
  } = useLunia();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'treatments', label: 'Treatments' },
    { id: 'consultation', label: 'Consultation' },
    { id: 'shop', label: 'Shop' },
    { id: 'journal', label: 'Journal' },
    { id: 'rps-hub', label: 'Business & RPS Hub' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (pageId: string) => {
    navigateTo(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF6EE]/95 backdrop-blur-md border-b border-[#E9DCC3] shadow-xs">
      {/* Top Demo & Marketing Notice Banner */}
      <div className="bg-[#702B38] text-[#F7F0DE] text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold tracking-wider uppercase text-[10px] bg-[#B58A3A] text-white px-2 py-0.5 rounded-sm">
              LUNIA SANCTUARY
            </span>
            <span className="text-xs text-[#E9DCC3] hidden sm:inline">
              Suaka Relaksasi Wajah &amp; Tubuh Holistik &bull; Senopati, Jakarta Selatan
            </span>
            <span className="text-xs text-[#E9DCC3] sm:hidden">
              Wellness Sanctuary Jakarta
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span>
              Voucher: <strong className="text-[#B58A3A] tracking-wider">LUNIAWELCOME</strong> (-10%)
            </span>
            <button
              onClick={toggleAdminMode}
              className="flex items-center gap-1.5 bg-[#5B4035] hover:bg-[#B58A3A] text-[#F7F0DE] px-2.5 py-0.5 rounded transition-colors cursor-pointer"
              title="Beralih antara tampilan pelanggan dan dashboard admin demo"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{isAdminMode ? 'Kembali ke Customer' : 'Mode Admin (Demo)'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Top Bar (Strict 3-zone contract) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark & Official Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3.5 text-left group cursor-pointer focus:outline-hidden"
        >
          <img
            src="/assets/aistudio/Logo_LUNIA_e0a42e0a.png"
            alt="LUNIA Logo"
            className="h-12 w-12 object-contain rounded-md shadow-2xs group-hover:scale-105 transition-transform"
          />
          <div>
            <span className="font-serif text-2xl font-bold tracking-widest text-[#702B38] block leading-none">
              LUNIA
            </span>
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#B58A3A] font-medium block mt-1">
              Beauty Beyond the Surface
            </span>
          </div>
        </button>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#5B4035]">
          {navLinks.map(link => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`transition-colors whitespace-nowrap cursor-pointer relative py-1 hover:text-[#702B38] ${
                  isActive ? 'text-[#702B38] font-semibold' : 'text-[#5B4035]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#B58A3A]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Interactive Affordances & Primary Action */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Cart Drawer Trigger */}
          <button
            onClick={() => setCartDrawerOpen(true)}
            className="p-2 text-[#5B4035] hover:text-[#702B38] hover:bg-[#E9DCC3]/50 rounded-full transition-colors relative cursor-pointer"
            aria-label="Keranjang Belanja"
            title="Keranjang Belanja LUNIA"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#702B38] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center tabular-nums shadow-xs">
                {cartItemsCount}
              </span>
            )}
          </button>

          {/* Customer Account Button */}
          <button
            onClick={() => handleNavClick('account')}
            className={`p-2 rounded-full transition-colors cursor-pointer ${
              activePage === 'account'
                ? 'bg-[#702B38] text-white'
                : 'text-[#5B4035] hover:text-[#702B38] hover:bg-[#E9DCC3]/50'
            }`}
            aria-label="Akun Pelanggan"
            title="Akun & Riwayat Pemesanan"
          >
            <User className="w-5 h-5" />
          </button>

          {/* Book Now Primary CTA */}
          <button
            onClick={() => openBookingModal()}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#702B38] hover:bg-[#5B4035] rounded-sm transition-all shadow-xs hover:shadow-md cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 text-[#B58A3A]" />
            <span>Book Now</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(prev => !prev)}
            className="lg:hidden p-2 text-[#5B4035] hover:text-[#702B38] rounded-md focus:outline-hidden cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF6EE] border-b border-[#E9DCC3] px-6 py-6 animate-fadeIn">
          <nav className="flex flex-col gap-4">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left text-base py-2 flex items-center justify-between border-b border-[#E9DCC3]/50 ${
                  activePage === link.id
                    ? 'text-[#702B38] font-bold'
                    : 'text-[#5B4035] font-medium'
                }`}
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-[#B58A3A]" />
              </button>
            ))}

            <button
              onClick={() => handleNavClick('account')}
              className="text-left text-base py-2 flex items-center justify-between border-b border-[#E9DCC3]/50 text-[#5B4035]"
            >
              <span>Akun &amp; Riwayat Saya</span>
              <User className="w-4 h-4 text-[#B58A3A]" />
            </button>

            {isAdminMode && (
              <button
                onClick={() => handleNavClick('admin')}
                className="text-left text-base py-2 flex items-center justify-between border-b border-[#E9DCC3]/50 text-[#702B38] font-semibold"
              >
                <span>Dashboard Admin</span>
                <ShieldCheck className="w-4 h-4 text-[#702B38]" />
              </button>
            )}

            <div className="pt-4 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openBookingModal();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold tracking-wider uppercase text-white bg-[#702B38] rounded-sm shadow-xs"
              >
                <Calendar className="w-4 h-4 text-[#B58A3A]" />
                <span>Book Your Experience</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  toggleAdminMode();
                }}
                className="w-full py-2.5 text-xs text-[#5B4035] border border-[#B58A3A] rounded-sm hover:bg-[#E9DCC3]/40"
              >
                {isAdminMode ? 'Kembali ke Customer' : 'Beralih ke Mode Admin (Demo)'}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
