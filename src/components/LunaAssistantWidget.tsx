import React, { useState, useRef, useEffect } from 'react';
import { useLunia } from '../context/LuniaContext';
import {
  Sparkles,
  X,
  Send,
  Calendar,
  ShoppingBag,
  MessageCircle,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  Bot
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'luna' | 'user';
  text: string;
  timestamp: string;
  suggestedTreatments?: string[];
  suggestedProducts?: string[];
}

export const LunaAssistantWidget: React.FC = () => {
  const {
    openBookingModal,
    addToCart,
    treatments,
    products,
    navigateTo,
    activePage
  } = useLunia();

  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const initialGreeting =
    'Halo, saya LUNA—asisten konsultasi LUNIA Face & Body Wellness Center. Ceritakan kondisi kulit atau kebutuhan relaksasimu hari ini.';

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'luna',
      text: initialGreeting,
      timestamp: 'Baru saja'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isTyping]);

  const quickPrompts = [
    {
      label: '🌿 Jerawat & Pori',
      query: 'Kulit saya sedang berjerawat dan pori-pori tampak membesar. Apa solusi yang tepat?'
    },
    {
      label: '💧 Kulit Kering & Dehidrasi',
      query: 'Kulit wajah terasa kencang, tertarik, dan dehidrasi karena sering di ruangan AC.'
    },
    {
      label: '✨ Kulit Kusam & Belang',
      query: 'Kulit saya kusam dan belang setelah terpapar matahari. Butuh pencerah alami.'
    },
    {
      label: '🌸 Relaksasi Tubuh & Pegal',
      query: 'Badan saya sangat lelah, otot pegal, dan ingin relaksasi spa tradisional Nusantara.'
    },
    {
      label: '🍃 Produk Skincare Pemula',
      query: 'Saya pemula dalam skincare herbal. Rekomendasikan rangkaian produk Botani Mandiri dasar.'
    }
  ];

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const lower = query.toLowerCase();
      let replyText = '';
      let suggestedTreatments: string[] = [];
      let suggestedProducts: string[] = [];

      if (lower.includes('jerawat') || lower.includes('acne') || lower.includes('pori') || lower.includes('komedo') || lower.includes('bruntus')) {
        replyText =
          'Untuk meredakan peradangan jerawat tanpa merusak skin barrier, LUNA menyarankan pembersihan terstandar dengan antiseptik daun sirih alami dan tea tree. Hindari scrub kasar pada area meradang.';
        suggestedTreatments = ['Acne Care Facial', 'Skin Analysis'];
        suggestedProducts = ['LUNIA Gentle Facial Cleanser', 'LUNIA Botanical Jasmine & Rose Face Mist'];
      } else if (lower.includes('kering') || lower.includes('dehidrasi') || lower.includes('mengelupas') || lower.includes('tarik') || lower.includes('dry')) {
        replyText =
          'Kulit Anda membutuhkan hidrasi bertingkat dengan humektan asam hialuronat nabati dan ceramide herbal. Di LUNIA, kami menyarankan treatment hydrating untuk mengunci kelembapan hingga lapisan terdalam.';
        suggestedTreatments = ['Hydrating Facial', 'LUNIA Facial Glow'];
        suggestedProducts = ['LUNIA Hydrating Face Serum', 'LUNIA Daily Moisturizer'];
      } else if (lower.includes('kusam') || lower.includes('belang') || lower.includes('flek') || lower.includes('cerah') || lower.includes('brightening')) {
        replyText =
          'Untuk mengatasi kulit kusam dan mengembalikan kilau alami (glow), formulasi ekstrak bengkoang organik dan vitamin C botani kami bekerja mengangkat sel mati secara lembut.';
        suggestedTreatments = ['Brightening Facial', 'LUNIA Facial Glow'];
        suggestedProducts = ['LUNIA Hydrating Face Serum', 'LUNIA Traditional Body Lulur'];
      } else if (lower.includes('badan') || lower.includes('pegal') || lower.includes('pijat') || lower.includes('lulur') || lower.includes('spa') || lower.includes('relaks')) {
        replyText =
          'Untuk mengendurkan otot tegang dan memulihkan vitalitas tubuh, ritual Lulur Keraton dan pijatan aromaterapi kenanga kami adalah pilihan terfavorit.';
        suggestedTreatments = ['Traditional Lulur', 'LUNIA Heritage Ritual', 'Traditional Body Massage'];
        suggestedProducts = ['LUNIA Traditional Body Lulur', 'LUNIA Herbal Body Scrub', 'LUNIA Body Moisturizing Lotion'];
      } else if (lower.includes('sensitif') || lower.includes('merah') || lower.includes('perih') || lower.includes('gatal')) {
        replyText =
          'Kulit sensitif membutuhkan ketenangan ekstra dengan ekstrak bunga chamomile liar dan lidah buaya. Kami sarankan Soothing Facial yang menenangkan tanpa sensasi menyengat.';
        suggestedTreatments = ['Soothing Facial', 'Professional Skin Consultation'];
        suggestedProducts = ['LUNIA Gentle Facial Cleanser', 'LUNIA Daily Moisturizer'];
      } else {
        replyText =
          'Terima kasih telah berbagi kondisi Anda. Berdasarkan filosofi holistik LUNIA, perawatan terbaik memadukan facial rutin untuk membersihkan pori serta hidrasi teratur dengan produk Botani Mandiri.';
        suggestedTreatments = ['Deep Cleansing Facial', 'Personalized Treatment Recommendation'];
        suggestedProducts = ['LUNIA Gentle Facial Cleanser', 'LUNIA Daily Moisturizer', 'LUNIA Hydrating Face Serum'];
      }

      const lunaMsg: ChatMessage = {
        id: `luna-${Date.now()}`,
        sender: 'luna',
        text: replyText,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        suggestedTreatments,
        suggestedProducts
      };

      setMessages(prev => [...prev, lunaMsg]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <>
      {/* Floating Action Launcher Button */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group flex items-center gap-2.5 bg-[#702B38] hover:bg-[#5B4035] text-white pl-3.5 pr-4 py-2.5 rounded-full shadow-xl border border-[#B58A3A] transition-all duration-300 hover:scale-105 cursor-pointer"
          aria-label="Tanya LUNA Asisten Virtual"
        >
          <div className="w-7 h-7 rounded-full bg-[#B58A3A] flex items-center justify-center text-[#702B38] font-bold text-xs shadow-inner">
            <Sparkles className="w-4 h-4 text-[#FAF6EE]" />
          </div>
          <div className="text-left">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#B58A3A] block leading-none">
              Asisten Virtual
            </span>
            <span className="text-xs font-serif font-bold text-white leading-tight">
              Tanya LUNA
            </span>
          </div>
        </button>
      </div>

      {/* Floating Chat Modal / Drawer */}
      {isOpen && (
        <div className="fixed bottom-20 left-4 sm:left-6 z-50 w-[92vw] sm:w-[420px] max-h-[85vh] bg-[#FAF6EE] rounded-lg shadow-2xl border-2 border-[#B58A3A] flex flex-col overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="bg-[#702B38] text-white p-4 flex items-center justify-between border-b border-[#B58A3A]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FAF6EE] border-2 border-[#B58A3A] flex items-center justify-center text-[#702B38] shadow-sm">
                <Sparkles className="w-5 h-5 text-[#B58A3A]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif font-bold text-base text-white">LUNA</h3>
                  <span className="bg-[#B58A3A]/30 text-[#FAF6EE] text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider font-semibold border border-[#B58A3A]/40">
                    Online
                  </span>
                </div>
                <p className="text-[11px] text-[#E9DCC3] leading-none mt-0.5">
                  Asisten Konsultasi Kulit &amp; Wellness LUNIA
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  setIsOpen(false);
                  if (activePage !== 'consultation') {
                    navigateTo('consultation');
                  }
                }}
                className="text-[#E9DCC3] hover:text-white text-[11px] underline px-2 py-1 cursor-pointer mr-1"
                title="Buka Halaman Lengkap"
              >
                Halaman Penuh
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="text-[#FAF6EE] hover:text-white p-1.5 rounded hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Info Badge */}
          <div className="bg-[#E9DCC3]/60 px-4 py-2 border-b border-[#E9DCC3] flex items-center justify-between text-[11px] text-[#5B4035]">
            <span className="flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B58A3A]" />
              Panduan Perawatan Personal &amp; Botani Mandiri
            </span>
            <button
              onClick={() => {
                setMessages([
                  {
                    id: `msg-${Date.now()}`,
                    sender: 'luna',
                    text: initialGreeting,
                    timestamp: 'Baru saja'
                  }
                ]);
              }}
              className="text-[10px] text-[#702B38] font-bold hover:underline cursor-pointer"
            >
              Reset Chat
            </button>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[420px] bg-white/70">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-lg p-3 text-xs leading-relaxed shadow-xs ${
                    msg.sender === 'user'
                      ? 'bg-[#702B38] text-white rounded-tr-none'
                      : 'bg-[#FAF6EE] text-[#5B4035] border border-[#E9DCC3] rounded-tl-none'
                  }`}
                >
                  {msg.sender === 'luna' && (
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#B58A3A] mb-1 uppercase tracking-wider">
                      <Sparkles className="w-3 h-3" />
                      <span>LUNA — LUNIA Wellness</span>
                    </div>
                  )}

                  <p className="whitespace-pre-line">{msg.text}</p>

                  {/* Suggested Treatments in message */}
                  {msg.suggestedTreatments && msg.suggestedTreatments.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-[#E9DCC3] space-y-1.5">
                      <span className="text-[10px] font-bold text-[#702B38] uppercase tracking-wider block">
                        Rekomendasi Treatment Terkait:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.suggestedTreatments.map(tName => {
                          const tObj = treatments.find(t => t.name === tName);
                          return (
                            <button
                              key={tName}
                              onClick={() => {
                                setIsOpen(false);
                                openBookingModal(tObj?.id);
                              }}
                              className="bg-white hover:bg-[#FAF6EE] border border-[#B58A3A] text-[#702B38] px-2.5 py-1 rounded text-[10px] font-semibold flex items-center gap-1 shadow-xs transition-colors cursor-pointer"
                            >
                              <Calendar className="w-3 h-3 text-[#B58A3A]" />
                              <span>{tName}</span>
                              <ArrowRight className="w-2.5 h-2.5 text-[#B58A3A]" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Suggested Products in message */}
                  {msg.suggestedProducts && msg.suggestedProducts.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-[#E9DCC3] space-y-1.5">
                      <span className="text-[10px] font-bold text-[#702B38] uppercase tracking-wider block">
                        Kurasi Botani Mandiri:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.suggestedProducts.map(pName => {
                          const pObj = products.find(p => p.name === pName);
                          return (
                            <button
                              key={pName}
                              onClick={() => {
                                if (pObj) {
                                  addToCart(pObj, 1);
                                }
                              }}
                              className="bg-white hover:bg-[#FAF6EE] border border-[#B58A3A] text-[#5B4035] px-2.5 py-1 rounded text-[10px] font-semibold flex items-center gap-1 shadow-xs transition-colors cursor-pointer"
                            >
                              <ShoppingBag className="w-3 h-3 text-[#B58A3A]" />
                              <span>+ {pName.replace('LUNIA ', '')}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <span
                    className={`block text-[9px] mt-1 text-right ${
                      msg.sender === 'user' ? 'text-[#FAF6EE]/70' : 'text-gray-400'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-[#5B4035] bg-[#FAF6EE] border border-[#E9DCC3] px-3 py-2 rounded-lg w-fit">
                <Sparkles className="w-3 h-3 text-[#B58A3A] animate-spin" />
                <span className="italic text-[11px]">LUNA sedang menganalisis kondisi kulitmu...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Carousel */}
          <div className="p-2.5 bg-[#FAF6EE] border-t border-[#E9DCC3] overflow-x-auto">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#5B4035] block mb-1.5">
              Pilih Pertanyaan Cepat:
            </span>
            <div className="flex gap-1.5 pb-1">
              {quickPrompts.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(item.query)}
                  className="shrink-0 bg-white hover:bg-[#E9DCC3] text-[#702B38] border border-[#E9DCC3] px-2.5 py-1 rounded text-[10px] font-medium transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Input */}
          <div className="p-3 bg-white border-t border-[#E9DCC3] flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  handleSend();
                }
              }}
              placeholder="Ketik keluhan kulit atau relaksasi..."
              className="flex-1 bg-[#FAF6EE] border border-[#E9DCC3] rounded-full px-3.5 py-2 text-xs text-[#5B4035] focus:outline-hidden focus:border-[#702B38]"
            />
            <button
              onClick={() => handleSend()}
              disabled={!inputText.trim() || isTyping}
              className="w-8 h-8 rounded-full bg-[#702B38] hover:bg-[#5B4035] disabled:opacity-40 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              aria-label="Kirim Pesan"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
