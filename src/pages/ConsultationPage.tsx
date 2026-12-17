import React, { useState, useRef, useEffect } from 'react';
import { useLunia } from '../context/LuniaContext';
import {
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  ShoppingBag,
  ArrowRight,
  HelpCircle,
  FileText,
  AlertCircle,
  MessageCircle,
  Send,
  RotateCcw,
  Heart,
  Droplets,
  Sun,
  Flame,
  Leaf
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'luna' | 'user';
  text: string;
  timestamp: string;
  suggestedTreatments?: string[];
  suggestedProducts?: string[];
}

export const ConsultationPage: React.FC = () => {
  const {
    submitConsultation,
    openBookingModal,
    addToCart,
    products,
    treatments,
    navigateTo
  } = useLunia();

  // Active view tab: 'chat' (Interactive with LUNA) | 'form' (Comprehensive Intake Form)
  const [activeTab, setActiveTab] = useState<'chat' | 'form'>('chat');

  // LUNA Greeting constant
  const lunaGreeting =
    'Halo, saya LUNA—asisten konsultasi LUNIA Face & Body Wellness Center. Ceritakan kondisi kulit atau kebutuhan relaksasimu hari ini.';

  // --- Chat Assistant State ---
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'luna-init',
      sender: 'luna',
      text: lunaGreeting,
      timestamp: 'Baru saja',
      suggestedTreatments: ['Deep Cleansing Facial', 'Personalized Treatment Recommendation'],
      suggestedProducts: ['LUNIA Gentle Facial Cleanser', 'LUNIA Daily Moisturizer']
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isLunaTyping, setIsLunaTyping] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatScrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isLunaTyping, activeTab]);

  // --- Form Intake State (Strictly empty defaults, NO pre-filled Widya Almaida) ---
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [selectedConcern, setSelectedConcern] = useState<string>('Skin Concern');
  const [skinType, setSkinType] = useState<string>('Kombinasi');
  const [description, setDescription] = useState<string>('');
  const [preferredService, setPreferredService] = useState<string>('Facial & Skincare Rutin Harian');

  const [recommendationResult, setRecommendationResult] = useState<{
    id: string;
    clientName: string;
    summary: string;
    suggestedTreatments: string[];
    suggestedProducts: string[];
  } | null>(null);

  // Consultation concerns options
  const concernOptions = [
    { id: 'Skin Concern', label: 'Skin Concern (Masalah Kulit Umum)', desc: 'Pori besar, komedo, tekstur tidak merata' },
    { id: 'Acne Concern', label: 'Acne Concern (Jerawat & Breakout)', desc: 'Jerawat aktif, beruntusan, kemerahan' },
    { id: 'Dry Skin', label: 'Dry Skin (Kulit Kering & Dehidrasi)', desc: 'Kulit tertarik, mengelupas, kasar di ruangan AC' },
    { id: 'Sensitive Skin', label: 'Sensitive Skin (Kulit Sensitif)', desc: 'Mudah perih, kemerahan, reaksi terhadap produk' },
    { id: 'Dull Skin', label: 'Dull Skin (Kulit Kusam & Noda)', desc: 'Kehilangan kilau, belang akibat sinar matahari, flek' },
    { id: 'Body Care Concern', label: 'Body Care Concern (Perawatan Tubuh)', desc: 'Kulit badan kering, kasar, pegal otot, butuh lulur' },
    { id: 'General Beauty Consultation', label: 'General Beauty Consultation', desc: 'Rencana perawatan menyeluruh untuk pemula' }
  ];

  // Quick guidance topics for LUNA Chat
  const quickConsultationTopics = [
    {
      title: 'Jerawat & Pori-Pori',
      desc: 'Menenangkan peradangan & kontrol sebum',
      icon: Flame,
      query: 'Wajah saya sedang beruntusan dan jerawat aktif di area T-Zone. Rekomendasikan perawatan dan produk yang aman.'
    },
    {
      title: 'Kulit Kering & Dehidrasi',
      desc: 'Memulihkan barrier & hidrasi mendalam',
      icon: Droplets,
      query: 'Kulit terasa kencang tertarik dan mulai mengelupas halus karena sering bekerja di ruangan ber-AC.'
    },
    {
      title: 'Kulit Kusam & Noda Belang',
      desc: 'Mencerahkan rona kulit alami',
      icon: Sun,
      query: 'Kulit saya tampak kusam dan belang setelah aktivitas outdoor. Saya ingin rona wajah cerah alami.'
    },
    {
      title: 'Relaksasi Spa & Tubuh',
      desc: 'Lulur Keraton & pemulihan otot lelah',
      icon: Heart,
      query: 'Tubuh saya terasa sangat lelah dan pegal. Saya ingin spa tradisional dan lulur pembersih daki tubuh.'
    },
    {
      title: 'Pemula Skincare Botani',
      desc: 'Rangkaian dasar herbal Botani Mandiri',
      icon: Leaf,
      query: 'Saya baru ingin memulai perawatan kulit alami. Apa saja urutan produk Botani Mandiri yang wajib dimiliki?'
    }
  ];

  // Logic to generate LUNA's answer
  const generateLunaAnswer = (query: string) => {
    const q = query.toLowerCase();

    if (q.includes('jerawat') || q.includes('acne') || q.includes('bruntus') || q.includes('pori') || q.includes('komedo')) {
      return {
        text: 'Halo! Untuk menangani jerawat dan bruntusan tanpa merusak mantel pelindung kulit (skin barrier), LUNA sangat menyarankan fokus pada pembersihan lembut antiseptik alami berbasis daun sirih dan tea tree.\n\nHindari memencet jerawat atau memakai scrub berbutir kasar pada area meradang. Di klinik, Acne Care Facial akan membantu ekstraksi higienis dengan uap ozon herbal.',
        treatments: ['Acne Care Facial', 'Skin Analysis'],
        products: ['LUNIA Gentle Facial Cleanser', 'LUNIA Botanical Jasmine & Rose Face Mist']
      };
    }

    if (q.includes('kering') || q.includes('dehidrasi') || q.includes('ngelupas') || q.includes('tarik') || q.includes('dry')) {
      return {
        text: 'Kulit yang terasa tertarik dan dehidrasi menandakan pelembap alami kulit menguap (Transepidermal Water Loss). Kuncinya adalah hidrasi bertingkat: basahi dengan Face Mist, kunci dengan Serum Asam Hialuronat nabati, lalu segel dengan Daily Moisturizer kami.\n\nUntuk perawatan intensif, LUNA merekomendasikan Hydrating Facial di klinik LUNIA agar kelembapan terkunci maksimal.',
        treatments: ['Hydrating Facial', 'LUNIA Facial Glow'],
        products: ['LUNIA Hydrating Face Serum', 'LUNIA Daily Moisturizer']
      };
    }

    if (q.includes('kusam') || q.includes('belang') || q.includes('cerah') || q.includes('noda') || q.includes('flek') || q.includes('glow')) {
      return {
        text: 'Untuk mengatasi kulit kusam dan noda matahari, tradisi kecantikan keraton Nusantara mengandalkan sari pati bengkoang dan beras organik yang kaya vitamin C botani.\n\nPerawatan Brightening Facial kami secara efektif mengangkat tumpukan sel kulit mati tanpa iritasi kimiawi keras, membuat kulit kembali bercahaya alami.',
        treatments: ['Brightening Facial', 'LUNIA Facial Glow'],
        products: ['LUNIA Hydrating Face Serum', 'LUNIA Traditional Body Lulur']
      };
    }

    if (q.includes('badan') || q.includes('tubuh') || q.includes('pegal') || q.includes('lulur') || q.includes('pijat') || q.includes('massage') || q.includes('spa')) {
      return {
        text: 'Tubuh dan jiwa yang lelah berhak mendapatkan suaka relaksasi terbaik. LUNA merekomendasikan ritual Traditional Lulur Keraton yang dipadukan dengan Traditional Body Massage.\n\nAroma minyak atsiri kenanga dan rempah hangat akan melancarkan sirkulasi darah serta melepas ketegangan otot secara menyeluruh.',
        treatments: ['Traditional Lulur', 'LUNIA Heritage Ritual', 'Traditional Body Massage'],
        products: ['LUNIA Traditional Body Lulur', 'LUNIA Herbal Body Scrub', 'LUNIA Body Moisturizing Lotion']
      };
    }

    if (q.includes('pemula') || q.includes('dasar') || q.includes('skincare') || q.includes('produk') || q.includes('botani')) {
      return {
        text: 'Selamat memulai perjalanan self-care alami bersama LUNIA! Tiga langkah utama yang LUNA rekomendasikan untuk pemula adalah:\n1. Cleanser: Bersihkan debu tanpa rasa kesat dengan Gentle Facial Cleanser.\n2. Hydrate: Berikan nutrisi esensial dengan Hydrating Face Serum.\n3. Protect: Kunci hidrasi dengan Daily Moisturizer botani.',
        treatments: ['Skin Analysis', 'Deep Cleansing Facial'],
        products: ['LUNIA Gentle Facial Cleanser', 'LUNIA Hydrating Face Serum', 'LUNIA Daily Moisturizer']
      };
    }

    return {
      text: 'Terima kasih telah berkonsultasi dengan LUNA. Berdasarkan keluhan yang kamu sampaikan, langkah awal yang paling aman dan efektif adalah melakukan Deep Cleansing Facial untuk evaluasi menyeluruh serta pembersihan pori secara steril, dipadukan dengan pelembap harian Botani Mandiri.',
      treatments: ['Deep Cleansing Facial', 'Personalized Treatment Recommendation'],
      products: ['LUNIA Gentle Facial Cleanser', 'LUNIA Daily Moisturizer']
    };
  };

  const handleSendChat = (textToSend?: string) => {
    const text = (textToSend || chatInput).trim();
    if (!text) return;

    const userMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMessage]);
    if (!textToSend) setChatInput('');
    setIsLunaTyping(true);

    setTimeout(() => {
      const lunaResponse = generateLunaAnswer(text);

      const lunaMessage: ChatMessage = {
        id: `luna-${Date.now()}`,
        sender: 'luna',
        text: lunaResponse.text,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        suggestedTreatments: lunaResponse.treatments,
        suggestedProducts: lunaResponse.products
      };

      setChatMessages(prev => [...prev, lunaMessage]);
      setIsLunaTyping(false);
    }, 600);
  };

  // Algorithm for personalized recommendations via Form
  const generateFormRecommendations = (concern: string, type: string) => {
    switch (concern) {
      case 'Acne Concern':
        return {
          summary:
            'Kondisi kulit Anda membutuhkan penanganan inflamasi tanpa mengikis kelembapan alami barrier. LUNA menyarankan pembersihan terstandar dan bahan antibakteri herbal seperti daun sirih & tea tree.',
          suggestedTreatments: ['Acne Care Facial', 'Skin Analysis'],
          suggestedProducts: ['LUNIA Gentle Facial Cleanser', 'LUNIA Botanical Jasmine & Rose Face Mist']
        };
      case 'Dry Skin':
        return {
          summary:
            'Lapisan pelindung kulit Anda membutuhkan hidrasi mendalam dengan humektan bertingkat serta pelembap emolien yang mengunci kelembapan sepanjang hari.',
          suggestedTreatments: ['Hydrating Facial', 'LUNIA Facial Glow'],
          suggestedProducts: ['LUNIA Hydrating Face Serum', 'LUNIA Daily Moisturizer']
        };
      case 'Sensitive Skin':
        return {
          summary:
            'Dibutuhkan pendekatan ultra-gentle yang menenangkan peradangan mikro dan menstabilkan mikrobioma kulit dengan ekstrak chamomile liar dan oat kernel.',
          suggestedTreatments: ['Soothing Facial', 'Professional Skin Consultation'],
          suggestedProducts: ['LUNIA Gentle Facial Cleanser', 'LUNIA Daily Moisturizer']
        };
      case 'Dull Skin':
        return {
          summary:
            'Diperlukan regenerasi stratum korneum lembut dengan sari bengkoang dan vitamin C stabil untuk mencerahkan noda hitam dan mengembalikan rona alami.',
          suggestedTreatments: ['Brightening Facial', 'LUNIA Facial Glow'],
          suggestedProducts: ['LUNIA Hydrating Face Serum', 'LUNIA Traditional Body Lulur']
        };
      case 'Body Care Concern':
        return {
          summary:
            'Kesehatan kulit tubuh membutuhkan eksfoliasi herbal berkala untuk mengangkat sel mati yang menumpuk, dilanjutkan pemulihan otot melalui pijatan tradisional.',
          suggestedTreatments: ['Traditional Lulur', 'LUNIA Heritage Ritual', 'Traditional Body Massage'],
          suggestedProducts: ['LUNIA Traditional Body Lulur', 'LUNIA Herbal Body Scrub', 'LUNIA Body Moisturizing Lotion']
        };
      default:
        return {
          summary:
            'LUNA merekomendasikan pembersihan mendalam (Deep Cleansing) untuk membersihkan pori secara menyeluruh, dipadukan dengan evaluasi rutinitas harian.',
          suggestedTreatments: ['Deep Cleansing Facial', 'Personalized Treatment Recommendation'],
          suggestedProducts: ['LUNIA Gentle Facial Cleanser', 'LUNIA Daily Moisturizer']
        };
    }
  };

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const rec = generateFormRecommendations(selectedConcern, skinType);
    const clientName = name.trim() || 'Sahabat LUNIA';

    const submissionId = submitConsultation({
      name: clientName,
      email: email.trim(),
      phone: phone.trim(),
      concern: selectedConcern,
      skinType,
      description,
      preferredService,
      recommendations: {
        treatments: rec.suggestedTreatments,
        products: rec.suggestedProducts,
        summary: rec.summary
      }
    });

    setRecommendationResult({
      id: submissionId,
      clientName,
      ...rec
    });

    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  return (
    <div className="space-y-12 pb-20">
      {/* Header Banner introducing LUNA */}
      <section className="bg-[#702B38] text-[#F7F0DE] py-14 sm:py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#B58A3A_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#B58A3A]/25 border border-[#B58A3A] px-3 py-1 rounded-full text-xs font-semibold text-[#FAF6EE]">
            <Sparkles className="w-3.5 h-3.5 text-[#B58A3A]" />
            <span>Asisten Virtual Konsultasi &bull; LUNA</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white">
            Konsultasi Bersama LUNA
          </h1>

          {/* LUNA Signature Greeting Card */}
          <div className="bg-[#FAF6EE]/10 backdrop-blur-xs border border-[#B58A3A]/50 p-5 rounded-lg max-w-2xl mx-auto text-left flex items-start gap-3.5 shadow-lg">
            <div className="w-11 h-11 rounded-full bg-[#FAF6EE] border-2 border-[#B58A3A] flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-5 h-5 text-[#702B38]" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-white text-sm">LUNA</span>
                <span className="text-[10px] bg-[#B58A3A] text-[#702B38] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  Asisten Konsultasi Kulit &amp; Wellness
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#F7F0DE] italic leading-relaxed font-light">
                &ldquo;{lunaGreeting}&rdquo;
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#E9DCC3] max-w-2xl mx-auto pt-2">
            LUNA siap mendengarkan kebutuhan relaksasi dan menganalisis profil kulit Anda untuk merekomendasikan treatment salon/spa serta rangkaian produk Botani Mandiri yang paling cocok.
          </p>

          {/* Tab Switcher */}
          <div className="pt-4 flex justify-center">
            <div className="inline-flex bg-[#5B4035]/60 p-1 rounded-lg border border-[#B58A3A]/40 text-xs">
              <button
                onClick={() => setActiveTab('chat')}
                className={`px-5 py-2 rounded-md font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === 'chat'
                    ? 'bg-[#B58A3A] text-[#702B38] shadow-sm'
                    : 'text-[#E9DCC3] hover:text-white'
                }`}
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat Interaktif bersama LUNA</span>
              </button>

              <button
                onClick={() => setActiveTab('form')}
                className={`px-5 py-2 rounded-md font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === 'form'
                    ? 'bg-[#B58A3A] text-[#702B38] shadow-sm'
                    : 'text-[#E9DCC3] hover:text-white'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Formulir Analisis Mendalam</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================= MODE 1: CHAT INTERAKTIF BERSAMA LUNA ================= */}
        {activeTab === 'chat' && (
          <div className="space-y-6">
            {/* Quick Topic Prompts Bar */}
            <div className="bg-[#FAF6EE] border border-[#E9DCC3] p-4 rounded-lg">
              <span className="text-xs uppercase font-bold tracking-wider text-[#702B38] block mb-2.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#B58A3A]" />
                <span>Topik Populer yang Sering Ditanyakan ke LUNA:</span>
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {quickConsultationTopics.map((topic, i) => {
                  const Icon = topic.icon;
                  return (
                    <button
                      key={i}
                      onClick={() => handleSendChat(topic.query)}
                      className="bg-white hover:bg-[#FAF6EE] p-3 rounded border border-[#E9DCC3] hover:border-[#B58A3A] text-left transition-all duration-200 cursor-pointer shadow-xs group"
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#B58A3A] shrink-0 group-hover:scale-110 transition-transform" />
                        <h4 className="text-xs font-bold text-[#702B38]">{topic.title}</h4>
                      </div>
                      <p className="text-[11px] text-[#5B4035] mt-1 leading-snug">
                        {topic.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Chat Interactive Window */}
            <div className="bg-white rounded-lg border-2 border-[#B58A3A]/40 shadow-sm flex flex-col overflow-hidden min-h-[500px]">
              {/* Window Header */}
              <div className="bg-[#FAF6EE] px-5 py-3.5 border-b border-[#E9DCC3] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#702B38] text-white flex items-center justify-center font-serif font-bold text-sm shadow-xs">
                    L
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-[#702B38] text-sm">
                      Sesi Konsultasi Langsung dengan LUNA
                    </h3>
                    <p className="text-[11px] text-[#5B4035]">
                      Asisten Virtual LUNIA Face &amp; Body Wellness Center
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setChatMessages([
                      {
                        id: `luna-reset-${Date.now()}`,
                        sender: 'luna',
                        text: lunaGreeting,
                        timestamp: 'Baru saja',
                        suggestedTreatments: ['Deep Cleansing Facial', 'Personalized Treatment Recommendation'],
                        suggestedProducts: ['LUNIA Gentle Facial Cleanser', 'LUNIA Daily Moisturizer']
                      }
                    ]);
                  }}
                  className="text-xs text-[#5B4035] hover:text-[#702B38] flex items-center gap-1 cursor-pointer font-medium"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#B58A3A]" />
                  <span>Ulang Percakapan</span>
                </button>
              </div>

              {/* Chat Message Stream */}
              <div className="flex-1 p-5 space-y-5 overflow-y-auto max-h-[500px] bg-[#F7F0DE]/20">
                {chatMessages.map(msg => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] sm:max-w-[75%] rounded-lg p-4 text-xs sm:text-sm leading-relaxed shadow-xs ${
                        msg.sender === 'user'
                          ? 'bg-[#702B38] text-white rounded-tr-none'
                          : 'bg-white text-[#5B4035] border border-[#E9DCC3] rounded-tl-none'
                      }`}
                    >
                      {msg.sender === 'luna' && (
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#B58A3A] mb-1.5 uppercase tracking-wider">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>LUNA &bull; Virtual Wellness Guide</span>
                        </div>
                      )}

                      <p className="whitespace-pre-line">{msg.text}</p>

                      {/* Attached Treatment Suggestions */}
                      {msg.suggestedTreatments && msg.suggestedTreatments.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-[#E9DCC3] space-y-2">
                          <span className="text-[11px] font-bold text-[#702B38] uppercase tracking-wider block">
                            Pilihan Treatment yang Cocok:
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {msg.suggestedTreatments.map(tName => {
                              const matchTr = treatments.find(t => t.name === tName);
                              return (
                                <div
                                  key={tName}
                                  className="bg-[#FAF6EE] p-2.5 rounded border border-[#E9DCC3] flex flex-col justify-between"
                                >
                                  <div>
                                    <h5 className="font-serif font-bold text-xs text-[#702B38]">
                                      {tName}
                                    </h5>
                                    <span className="text-[11px] font-bold text-[#5B4035] block mt-0.5">
                                      Rp {matchTr?.price.toLocaleString('id-ID') || '350.000'}
                                    </span>
                                  </div>
                                  <button
                                    onClick={() => openBookingModal(matchTr?.id)}
                                    className="mt-2 w-full py-1.5 bg-[#702B38] hover:bg-[#5B4035] text-white text-[11px] font-semibold rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                                  >
                                    <Calendar className="w-3 h-3 text-[#B58A3A]" />
                                    <span>Pesan Treatment</span>
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Attached Product Suggestions */}
                      {msg.suggestedProducts && msg.suggestedProducts.length > 0 && (
                        <div className="mt-3 pt-2.5 border-t border-[#E9DCC3] space-y-2">
                          <span className="text-[11px] font-bold text-[#702B38] uppercase tracking-wider block">
                            Kurasi Produk Botani Mandiri di Rumah:
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {msg.suggestedProducts.map(pName => {
                              const matchPr = products.find(p => p.name === pName);
                              return (
                                <div
                                  key={pName}
                                  className="bg-[#FAF6EE] p-2.5 rounded border border-[#E9DCC3] flex items-center justify-between gap-2"
                                >
                                  <div className="min-w-0">
                                    <h5 className="font-serif font-bold text-[11px] text-[#702B38] truncate">
                                      {pName}
                                    </h5>
                                    <span className="text-[10px] font-bold text-[#5B4035]">
                                      Rp {matchPr?.price.toLocaleString('id-ID') || '185.000'}
                                    </span>
                                  </div>
                                  {matchPr && (
                                    <button
                                      onClick={() => addToCart(matchPr, 1)}
                                      className="px-2.5 py-1 bg-[#B58A3A] hover:bg-[#702B38] text-white text-[10px] font-bold rounded cursor-pointer shrink-0 transition-colors flex items-center gap-1"
                                    >
                                      <ShoppingBag className="w-3 h-3" />
                                      <span>Beli</span>
                                    </button>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <span
                        className={`block text-[10px] mt-2 text-right ${
                          msg.sender === 'user' ? 'text-[#FAF6EE]/70' : 'text-gray-400'
                        }`}
                      >
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                ))}

                {isLunaTyping && (
                  <div className="flex items-center gap-2 bg-white border border-[#E9DCC3] px-4 py-2.5 rounded-lg w-fit text-xs text-[#5B4035] shadow-xs">
                    <Sparkles className="w-4 h-4 text-[#B58A3A] animate-spin" />
                    <span className="italic">LUNA sedang menganalisis kondisi kulitmu...</span>
                  </div>
                )}
                <div ref={chatScrollRef} />
              </div>

              {/* Chat Input Bar */}
              <div className="p-4 bg-white border-t border-[#E9DCC3] flex items-center gap-3">
                <input
                  type="text"
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      handleSendChat();
                    }
                  }}
                  placeholder="Ceritakan kondisi kulit wajah atau tubuhmu kepada LUNA..."
                  className="flex-1 bg-[#FAF6EE] border border-[#E9DCC3] rounded-md px-4 py-3 text-xs sm:text-sm text-[#5B4035] focus:outline-hidden focus:border-[#702B38]"
                />
                <button
                  onClick={() => handleSendChat()}
                  disabled={!chatInput.trim() || isLunaTyping}
                  className="px-5 py-3 bg-[#702B38] hover:bg-[#5B4035] disabled:opacity-40 text-white rounded-md text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer shrink-0"
                >
                  <span>Kirim</span>
                  <Send className="w-4 h-4 text-[#B58A3A]" />
                </button>
              </div>
            </div>

            {/* Medical Disclaimer under chat */}
            <div className="bg-[#FAF0E6] border border-[#B58A3A] p-4 rounded text-xs text-[#5B4035] flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#B58A3A] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-bold text-[#702B38]">
                  Pernyataan Penafian Medis (Medical Disclaimer):
                </h4>
                <p className="leading-relaxed">
                  Sesi konsultasi virtual bersama LUNA bersifat panduan edukatif umum dan <strong>BUKAN merupakan diagnosis medis klinis</strong> dokter spesialis kulit. Untuk tindakan medis estetika seperti injeksi Botox atau laser dermatologi, pasien wajib menjalani konsultasi tatap muka langsung di klinik LUNIA dengan dokter penanggung jawab berizin resmi.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ================= MODE 2: FORMULIR ANALISIS MENDALAM ================= */}
        {activeTab === 'form' && (
          <div>
            {recommendationResult ? (
              /* Recommendation Result Display */
              <div className="bg-[#FAF6EE] border-2 border-[#B58A3A] p-6 sm:p-10 rounded-sm shadow-md space-y-8 animate-fadeIn mb-12">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E9DCC3]">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles className="w-4 h-4 text-[#B58A3A]" />
                      <span className="text-xs font-bold uppercase tracking-widest text-[#B58A3A]">
                        Hasil Analisis Virtual oleh LUNA (#{recommendationResult.id})
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#702B38]">
                      Rencana Perawatan untuk {recommendationResult.clientName}
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                      Fokus Kebutuhan: <strong>{selectedConcern}</strong> &bull; Tipe Kulit: <strong>{skinType}</strong>
                    </p>
                  </div>

                  <button
                    onClick={() => setRecommendationResult(null)}
                    className="px-4 py-2 border border-[#B58A3A] text-[#5B4035] text-xs font-semibold rounded hover:bg-[#E9DCC3] transition-colors cursor-pointer self-start sm:self-auto"
                  >
                    Ulangi Formulir
                  </button>
                </div>

                {/* Analysis Summary */}
                <div className="bg-white p-5 rounded border border-[#E9DCC3] space-y-2">
                  <h3 className="font-serif text-base font-bold text-[#702B38] flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#B58A3A]" />
                    <span>Catatan &amp; Analisis Ahli dari LUNA:</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5B4035] leading-relaxed">
                    {recommendationResult.summary}
                  </p>
                </div>

                {/* Recommended Treatments */}
                <div className="space-y-4">
                  <h3 className="font-serif text-xl font-bold text-[#702B38] flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#B58A3A]" />
                    <span>Layanan Treatment yang Direkomendasikan LUNA:</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {recommendationResult.suggestedTreatments.map(tName => {
                      const matchTr = treatments.find(t => t.name === tName);
                      return (
                        <div
                          key={tName}
                          className="bg-white p-4 rounded border border-[#E9DCC3] flex flex-col justify-between space-y-3"
                        >
                          <div>
                            <span className="text-[10px] text-[#B58A3A] font-bold uppercase tracking-wider block">
                              Perawatan Salon &amp; Spa
                            </span>
                            <h4 className="font-serif font-bold text-base text-[#702B38]">
                              {tName}
                            </h4>
                            <p className="text-xs text-gray-600 mt-1">
                              {matchTr?.shortDesc || 'Layanan unggulan dengan efikasi teruji.'}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                            <span className="text-xs font-bold text-[#5B4035]">
                              Rp {matchTr?.price.toLocaleString('id-ID') || '350.000'}
                            </span>
                            <button
                              onClick={() => openBookingModal(matchTr?.id)}
                              className="px-3 py-1.5 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-semibold rounded cursor-pointer"
                            >
                              Book Layanan
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recommended Products */}
                <div className="space-y-4">
                  <h3 className="font-serif text-xl font-bold text-[#702B38] flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#B58A3A]" />
                    <span>Kurasi Botani Mandiri Pendukung di Rumah:</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {recommendationResult.suggestedProducts.map(pName => {
                      const matchPr = products.find(p => p.name === pName);
                      return (
                        <div
                          key={pName}
                          className="bg-white p-4 rounded border border-[#E9DCC3] flex gap-3 items-center"
                        >
                          {matchPr && (
                            <img
                              src={matchPr.image}
                              alt={matchPr.name}
                              className="w-16 h-16 object-contain rounded shrink-0 bg-[#FAF6EE] p-1 border border-[#E9DCC3]"
                            />
                          )}
                          <div className="flex-1 min-w-0">
                            <h4 className="font-serif font-bold text-xs text-[#702B38] truncate">
                              {pName}
                            </h4>
                            <span className="text-xs font-bold text-[#5B4035] block mt-0.5">
                              Rp {matchPr?.price.toLocaleString('id-ID') || '185.000'}
                            </span>
                            {matchPr && (
                              <button
                                onClick={() => addToCart(matchPr, 1)}
                                className="mt-2 text-[11px] font-bold text-[#B58A3A] hover:underline cursor-pointer flex items-center gap-1"
                              >
                                <span>+ Tambah ke Keranjang</span>
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Medical Disclaimer */}
                <div className="bg-[#FAF0E6] border border-[#B58A3A] p-4 rounded text-xs text-[#5B4035] flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#B58A3A] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="font-bold text-[#702B38]">
                      Pernyataan Penafian Medis (Medical Disclaimer):
                    </h4>
                    <p className="leading-relaxed">
                      Hasil rekomendasi di atas bersifat panduan edukatif umum berdasarkan informasi yang Anda berikan dan <strong>BUKAN merupakan diagnosis medis klinis</strong>, resep obat keras, atau pengganti sesi konsultasi tatap muka dengan dokter spesialis kulit berlisensi resmi. Untuk kondisi patologis atau tindakan medis lanjutan, silakan menjadwalkan <em>Medical Aesthetic Consultation</em> di klinik LUNIA.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-4 pt-4">
                  <button
                    onClick={() => openBookingModal()}
                    className="px-8 py-3 bg-[#702B38] text-white text-xs font-bold uppercase tracking-wider rounded hover:bg-[#5B4035] transition-colors cursor-pointer"
                  >
                    Pesan Treatment Rekomendasi
                  </button>
                  <button
                    onClick={() => navigateTo('account')}
                    className="px-6 py-3 border border-[#B58A3A] text-[#5B4035] text-xs font-semibold uppercase tracking-wider rounded hover:bg-[#E9DCC3] transition-colors cursor-pointer"
                  >
                    Lihat di Riwayat Akun
                  </button>
                </div>
              </div>
            ) : (
              /* Intake Form */
              <div className="bg-white p-6 sm:p-10 rounded-sm border border-[#E9DCC3] shadow-xs space-y-8">
                <div className="border-b border-[#E9DCC3] pb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Sparkles className="w-4 h-4 text-[#B58A3A]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#B58A3A]">
                      Asisten Virtual LUNA
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[#702B38]">
                    Formulir Analisis Kebutuhan Kulit &amp; Relaksasi
                  </h2>
                  <p className="text-xs text-gray-600 mt-1">
                    Lengkapi formulir singkat di bawah ini agar LUNA dapat merekomendasikan regimen dan perawatan terbaik untukmu.
                  </p>
                </div>

                <form onSubmit={handleConsultSubmit} className="space-y-6">
                  {/* Step 1: Concern Category */}
                  <div className="space-y-3">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#702B38]">
                      1. Pilih Fokus Kebutuhan Kulit / Keluhan Utama
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {concernOptions.map(opt => (
                        <label
                          key={opt.id}
                          className={`p-3 rounded border cursor-pointer transition-all ${
                            selectedConcern === opt.id
                              ? 'bg-[#FAF6EE] border-[#702B38] shadow-xs'
                              : 'bg-white border-[#E9DCC3] hover:border-[#B58A3A]'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <input
                              type="radio"
                              name="concern"
                              value={opt.id}
                              checked={selectedConcern === opt.id}
                              onChange={() => setSelectedConcern(opt.id)}
                              className="mt-1 accent-[#702B38]"
                            />
                            <div>
                              <strong className="block text-xs text-[#5B4035] font-semibold">
                                {opt.label}
                              </strong>
                              <span className="text-[11px] text-gray-500 block mt-0.5">
                                {opt.desc}
                              </span>
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Step 2: Skin Type & Service Preference */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#702B38]">
                        2. Tipe Kulit Anda
                      </label>
                      <select
                        value={skinType}
                        onChange={e => setSkinType(e.target.value)}
                        className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded px-3 py-2 text-xs text-[#5B4035] focus:outline-hidden"
                      >
                        <option value="Normal">Normal (Seimbang, jarang bermasalah)</option>
                        <option value="Kering">Kering (Mudah bersisik, kencang tertarik)</option>
                        <option value="Berminyak">Berminyak (Kilap berlebih di seluruh wajah)</option>
                        <option value="Kombinasi">Kombinasi (Berminyak di T-Zone, kering di pipi)</option>
                        <option value="Sensitif">Sensitif (Mudah memerah, gatal, reaktif)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#702B38]">
                        3. Preferensi Layanan yang Diinginkan
                      </label>
                      <select
                        value={preferredService}
                        onChange={e => setPreferredService(e.target.value)}
                        className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded px-3 py-2 text-xs text-[#5B4035] focus:outline-hidden"
                      >
                        <option value="Facial & Skincare Rutin Harian">Facial &amp; Skincare Rutin Harian</option>
                        <option value="Body Spa, Lulur & Relaksasi Tradisional">Body Spa, Lulur &amp; Relaksasi Tradisional</option>
                        <option value="Paket Eksklusif Face & Body Terpadu">Paket Eksklusif Face &amp; Body Terpadu</option>
                        <option value="Konsultasi Medis Estetika Dokter">Konsultasi Medis Estetika Dokter</option>
                      </select>
                    </div>
                  </div>

                  {/* Step 3: Detailed Description */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#702B38]">
                      4. Deskripsi Keluhan Kulit atau Pertanyaan Anda
                    </label>
                    <textarea
                      rows={3}
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                      placeholder="Ceritakan detail keluhan Anda, berapa lama dirasakan, atau produk yang saat ini sedang Anda gunakan..."
                      className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded p-3 text-xs text-[#5B4035] focus:outline-hidden"
                    />
                  </div>

                  {/* Step 4: Contact Details (Strictly empty defaults, neutral placeholders) */}
                  <div className="space-y-3">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#702B38]">
                      5. Informasi Kontak Klien
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <input
                          type="text"
                          value={name}
                          onChange={e => setName(e.target.value)}
                          placeholder="Masukkan nama lengkap Anda"
                          className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded px-3 py-2 text-xs text-[#5B4035] focus:outline-hidden"
                          required
                        />
                      </div>
                      <div>
                        <input
                          type="tel"
                          value={phone}
                          onChange={e => setPhone(e.target.value)}
                          placeholder="No. WhatsApp (08xxxxxxxxxx)"
                          className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded px-3 py-2 text-xs text-[#5B4035] focus:outline-hidden"
                          required
                        />
                      </div>
                      <div>
                        <input
                          type="email"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          placeholder="Alamat Email Anda"
                          className="w-full bg-[#FAF6EE] border border-[#E9DCC3] rounded px-3 py-2 text-xs text-[#5B4035] focus:outline-hidden"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="submit"
                      className="px-8 py-3 bg-[#702B38] hover:bg-[#5B4035] text-white text-xs font-semibold tracking-wider uppercase rounded transition-colors shadow-xs cursor-pointer flex items-center gap-2"
                    >
                      <span>Dapatkan Rekomendasi dari LUNA</span>
                      <ArrowRight className="w-4 h-4 text-[#B58A3A]" />
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
