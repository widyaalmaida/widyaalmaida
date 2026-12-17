import React from 'react';
import { LuniaProvider, useLunia } from './context/LuniaContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { CartDrawer } from './components/CartDrawer';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { ConsultationPage } from './pages/ConsultationPage';
import { ShopPage } from './pages/ShopPage';
import { JournalPage } from './pages/JournalPage';
import { ContactPage } from './pages/ContactPage';
import { CustomerAccountPage } from './pages/CustomerAccountPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { RpsHubPage } from './pages/RpsHubPage';
import { LunaAssistantWidget } from './components/LunaAssistantWidget';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

const AppContent: React.FC = () => {
  const { activePage, toast } = useLunia();

  const renderCurrentPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'treatments':
        return <TreatmentsPage />;
      case 'consultation':
        return <ConsultationPage />;
      case 'shop':
        return <ShopPage />;
      case 'journal':
        return <JournalPage />;
      case 'rps-hub':
        return <RpsHubPage />;
      case 'contact':
        return <ContactPage />;
      case 'account':
        return <CustomerAccountPage />;
      case 'admin':
        return <AdminDashboardPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F0DE] text-[#5B4035] selection:bg-[#B58A3A]/20 selection:text-[#702B38]">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Page Body */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* Global Modals & Drawers */}
      <BookingModal />
      <CartDrawer />
      <ProductQuickViewModal />
      <LunaAssistantWidget />

      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#702B38] text-white px-4 py-3 rounded shadow-xl border border-[#B58A3A] animate-fadeIn text-xs max-w-sm">
          {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-[#B58A3A] shrink-0" />}
          {toast.type === 'error' && <AlertCircle className="w-4 h-4 text-rose-300 shrink-0" />}
          {toast.type === 'info' && <Info className="w-4 h-4 text-[#B58A3A] shrink-0" />}
          <span className="leading-snug">{toast.message}</span>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <LuniaProvider>
      <AppContent />
    </LuniaProvider>
  );
}
