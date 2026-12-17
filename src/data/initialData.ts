import { Treatment, SignaturePackage, Product, JournalArticle, Booking, Order, Voucher } from '../types';

export const INITIAL_TREATMENTS: Treatment[] = [
  // Face Rituals
  {
    id: 'tr-face-deep-clean',
    name: 'Deep Cleansing Facial',
    category: 'face',
    categoryLabel: 'Face Rituals',
    shortDesc: 'Pembersihan pori mendalam dengan ekstraksi lembut dan masker purifikasi alami.',
    description: 'Perawatan esensial untuk mengangkat minyak berlebih, kotoran menumpuk, dan komedo tanpa merusak lapisan pelindung kulit. Menggunakan botanical purifying clay dan steam herbal hangat.',
    durationMin: 75,
    price: 380000,
    benefits: ['Mengangkat komedo & sebum', 'Mengecilkan penampakan pori', 'Menyeimbangkan produksi sebum', 'Menyegarkan tekstur kulit'],
    recommendedFor: 'Kulit berminyak, rentan komedo, dan sering terpapar polusi perkotaan',
    image: '/src/assets/images/facial_aesthetic_care_1797085728681.jpg',
    isFeatured: true
  },
  {
    id: 'tr-face-hydrating',
    name: 'Hydrating Facial',
    category: 'face',
    categoryLabel: 'Face Rituals',
    shortDesc: 'Infusi kelembapan intensif dengan ekstrak lidah buaya organik dan hyaluronic essence.',
    description: 'Ritual pemulihan kadar air optimal untuk kulit dehidrasi. Mengembalikan kekenyalan, memperbaiki skin barrier, dan memberikan kelembapan tahan lama dengan pijatan drainase limfatik wajah.',
    durationMin: 60,
    price: 350000,
    benefits: ['Mengunci kelembapan mendalam', 'Meredakan sensasi kulit kering tertarik', 'Menghaluskan garis dehidrasi', 'Memperbaiki skin barrier'],
    recommendedFor: 'Kulit kering, kusam akibat AC, dehidrasi setelah perjalanan udara',
    image: '/src/assets/images/facial_aesthetic_care_1797085728681.jpg',
    isFeatured: true
  },
  {
    id: 'tr-face-acne',
    name: 'Acne Care Facial',
    category: 'face',
    categoryLabel: 'Face Rituals',
    shortDesc: 'Terapi lembut antibakteri dengan ekstrak daun sirih hijau dan tea tree murni.',
    description: 'Pendekatan holistik menenangkan jerawat aktif dan peradangan. Formulasi ekstrak daun sirih dan tea tree membantu meredakan inflamasi tanpa membuat kulit terasa kering atau mengelupas.',
    durationMin: 75,
    price: 400000,
    benefits: ['Meredakan jerawat meradang', 'Membunuh bakteri penyebab jerawat', 'Menenangkan kemerahan', 'Mencegah noda bekas jerawat'],
    recommendedFor: 'Kulit berjerawat aktif, kemerahan, dan rentan breakout',
    image: '/src/assets/images/facial_aesthetic_care_1797085728681.jpg'
  },
  {
    id: 'tr-face-soothing',
    name: 'Soothing Facial',
    category: 'face',
    categoryLabel: 'Face Rituals',
    shortDesc: 'Perawatan ultra-gentle untuk meredakan kemerahan dan kulit sensitif.',
    description: 'Didesain khusus untuk kulit reaktif dengan kandungan ekstrak chamomile liar, calendula, dan centella asiatica Indonesia. Mengembalikan rasa nyaman dan memperkuat pelindung kulit.',
    durationMin: 60,
    price: 360000,
    benefits: ['Menenangkan iritasi dan perih', 'Mengurangi sensasi panas', 'Memperkuat resistensi kulit', 'Menghidrasi dengan hipoalergenik formula'],
    recommendedFor: 'Kulit sensitif, mudah memerah, dan kulit reaktif pasca cuaca ekstrem',
    image: '/src/assets/images/facial_aesthetic_care_1797085728681.jpg'
  },
  {
    id: 'tr-face-brightening',
    name: 'Brightening Facial',
    category: 'face',
    categoryLabel: 'Face Rituals',
    shortDesc: 'Pencerahan alami dengan perpaduan sari bengkoang murni, licorice, dan vitamin C.',
    description: 'Terinspirasi dari rahasia putri keraton dalam merawat kecerahan kulit. Formula bengkoang segar dipadukan dengan stabilisator vitamin C modern untuk mencerahkan noda hitam dan meratakan rona wajah.',
    durationMin: 75,
    price: 420000,
    benefits: ['Menyamarkan flek & noda hitam', 'Mencerahkan rona kulit kusam', 'Memberikan efek glass skin alami', 'Kaya antioksidan pelindung'],
    recommendedFor: 'Kulit kusam, warna kulit tidak merata, dan paparan sinar matahari',
    image: '/src/assets/images/facial_aesthetic_care_1797085728681.jpg',
    isFeatured: true
  },
  {
    id: 'tr-face-anti-aging',
    name: 'Anti-Aging Facial',
    category: 'face',
    categoryLabel: 'Face Rituals',
    shortDesc: 'Stimulasi kolagen dengan teknik pijat lifting Guasha giok dan peptide complex.',
    description: 'Kombinasi teknologi micro-current ringan dengan pijatan lifting tradisional menggunakan batu giok dingin. Merangsang peremajaan sel, menyamarkan kerutan halus, dan mengencangkan kontur wajah.',
    durationMin: 90,
    price: 490000,
    benefits: ['Mengencangkan elastisitas kulit', 'Menyamarkan garis halus & kerutan', 'Membentuk kontur V-line alami', 'Meningkatkan sirkulasi darah mikro'],
    recommendedFor: 'Usia 28+, kulit yang mengalami penurunan elastisitas dan garis ekspresi',
    image: '/src/assets/images/facial_aesthetic_care_1797085728681.jpg'
  },

  // Body Rituals
  {
    id: 'tr-body-lulur',
    name: 'Traditional Lulur',
    category: 'body',
    categoryLabel: 'Body Rituals',
    shortDesc: 'Lulur kuning kunyit temugiring dan tepung beras khas tradisi keraton Jawa.',
    description: 'Ritual kecantikan legendaris putri bangsawan Indonesia. Campuran kunyit segar, temugiring, akar wangi, dan butiran beras halus digosokkan lembut ke seluruh tubuh untuk mengangkat sel kulit mati dan menghaluskan kulit seketika.',
    durationMin: 60,
    price: 320000,
    benefits: ['Mengangkat sel kulit mati menyeluruh', 'Mencerahkan dan melembutkan kulit', 'Aroma herbal menenangkan jiwa', 'Merangsang pergantian sel baru'],
    recommendedFor: 'Kulit tubuh kasar, kusam, dan persiapan menjelang hari istimewa',
    image: '/src/assets/images/traditional_lulur_scrub_1797085729377.jpg',
    isFeatured: true
  },
  {
    id: 'tr-body-herbal-scrub',
    name: 'Herbal Body Scrub',
    category: 'body',
    categoryLabel: 'Body Rituals',
    shortDesc: 'Eksfoliasi beraroma rempah Nusantara: cengkeh, kayu manis, dan biji kopi Bali.',
    description: 'Scrub tubuh berenergi hangat yang melancarkan sirkulasi darah serta membantu detoksifikasi racun kulit. Sangat cocok untuk mengusir rasa lelah dan menyegarkan kembali tubuh yang letih.',
    durationMin: 60,
    price: 330000,
    benefits: ['Menghangatkan tubuh & meredakan pegal', 'Detoksifikasi pori-pori kulit', 'Menghaluskan area tubuh yang kasar', 'Meningkatkan sirkulasi limfatik'],
    recommendedFor: 'Tubuh yang lelah, otot kaku, dan kulit tubuh yang kehilangan vitalitas',
    image: '/src/assets/images/traditional_lulur_scrub_1797085729377.jpg'
  },
  {
    id: 'tr-body-massage',
    name: 'Traditional Body Massage',
    category: 'body',
    categoryLabel: 'Body Rituals',
    shortDesc: 'Pijat tradisional Indonesia dengan minyak kelapa virgin berpadu minyak atsiri murni.',
    description: 'Teknik urut khas Nusantara dengan tekanan jari, telapak tangan, dan usapan ritmis berirama. Memecah ketegangan otot di punggung, bahu, dan betis sekaligus menyeimbangkan energi tubuh.',
    durationMin: 90,
    price: 390000,
    benefits: ['Merelaksasi otot yang tegang', 'Mengurangi stres dan kecemasan', 'Melancarkan peredaran darah', 'Meningkatkan kualitas tidur malam'],
    recommendedFor: 'Kelelahan fisik, stres mental, insomnia, dan pegal kronis',
    image: '/src/assets/images/hero_lunia_spa_1797085729704.jpg',
    isFeatured: true
  },
  {
    id: 'tr-body-flower-bath',
    name: 'Flower Bath',
    category: 'body',
    categoryLabel: 'Body Rituals',
    shortDesc: 'Berendam mewah di bak batu alami bertabur kelopak mawar segar, kenanga, dan melati.',
    description: 'Pengalaman berendam eksklusif dalam air hangat bertabur bunga segar dan minyak esensial kenanga. Memberikan relaksasi sensorik tingkat tinggi dan keharuman alami yang melekat berjam-jam.',
    durationMin: 45,
    price: 280000,
    benefits: ['Aromaterapi menenangkan pikiran', 'Melembutkan kulit dengan essential oil', 'Meredakan ketegangan sistem saraf', 'Pengalaman sensori yang memanjakan'],
    recommendedFor: 'Relaksasi mendalam, pasangan, self-reward, dan me-time premium',
    image: '/src/assets/images/luxury_flower_bath_1797085743431.jpg'
  },
  {
    id: 'tr-body-moisturizing',
    name: 'Body Moisturizing Treatment',
    category: 'body',
    categoryLabel: 'Body Rituals',
    shortDesc: 'Enveloping body butter mask dari shea butter, minyak kelapa, dan sari melati.',
    description: 'Perawatan intensif hidrasi tubuh. Seluruh tubuh diolesi formula kaya emolien kemudian dibungkus selimut termal hangat untuk penyerapan nutrisi maksimal ke dalam dermis.',
    durationMin: 60,
    price: 340000,
    benefits: ['Memperbaiki kulit tubuh sangat kering', 'Mengembalikan kilau lembut kulit', 'Mencegah stretch mark & elastisitas', 'Aroma lembut mewah'],
    recommendedFor: 'Kulit tubuh sangat kering, bersisik, atau sering di ruangan ber-AC',
    image: '/src/assets/images/traditional_lulur_scrub_1797085729377.jpg'
  },
  {
    id: 'tr-body-herbal-mask',
    name: 'Herbal Body Mask',
    category: 'body',
    categoryLabel: 'Body Rituals',
    shortDesc: 'Masker tubuh rempah alami untuk mengencangkan dan meregenerasi sel kulit.',
    description: 'Balutan rempah alami terdiri dari daun kemuning, temu lawak, dan akar wangi yang membantu mengencangkan kulit kendur serta memberikan sensasi kesegaran tahan lama.',
    durationMin: 60,
    price: 320000,
    benefits: ['Mengencangkan kulit tubuh', 'Meratakan warna kulit punggung & paha', 'Menyegarkan aroma tubuh alami', 'Efek antioksidan kuat'],
    recommendedFor: 'Perawatan peremajaan kulit tubuh berkala',
    image: '/src/assets/images/traditional_lulur_scrub_1797085729377.jpg'
  },

  // Hand & Foot Care
  {
    id: 'tr-hf-hand',
    name: 'Hand Spa',
    category: 'hand-foot',
    categoryLabel: 'Hand & Foot Care',
    shortDesc: 'Perawatan telapak dan jari tangan: eksfoliasi garam laut, perapian kuku, dan pijat relaksasi.',
    description: 'Merawat tangan yang lelah akibat aktivitas harian. Mencakup perendaman air hangat beraroma, scrub gula aren, perawatan kutikula bernutrisi, dan masker pelembap tangan.',
    durationMin: 45,
    price: 190000,
    benefits: ['Melembutkan kulit tangan kasar', 'Kuku lebih bersih dan mengilap', 'Merilekskan sendi dan jari tangan', 'Mencegah penuaan dini pada punggung tangan'],
    recommendedFor: 'Tangan kering akibat hand sanitizer, sering mengetik, dan kuku kusam',
    image: '/src/assets/images/hero_lunia_spa_1797085729704.jpg'
  },
  {
    id: 'tr-hf-foot',
    name: 'Foot Spa',
    category: 'hand-foot',
    categoryLabel: 'Hand & Foot Care',
    shortDesc: 'Rendaman herbal garam mineral Bali, pengangkatan kapalan lembut, dan pijat titik refleksi.',
    description: 'Relaksasi total untuk kaki lelah. Dimulai dengan rendaman garam laut hangat dan minyak peppermint, penghalusan tumit kering, hingga pijat titik refleksi telapak kaki yang menyegarkan seluruh tubuh.',
    durationMin: 50,
    price: 210000,
    benefits: ['Mengatasi tumit pecah-pecah', 'Meredakan pegal kaki dan betis', 'Menghilangkan bau kaki secara alami', 'Menstimulasi titik refleksi tubuh'],
    recommendedFor: 'Sering memakai high heels, berdiri lama, atau berolahraga intensif',
    image: '/src/assets/images/hero_lunia_spa_1797085729704.jpg'
  },
  {
    id: 'tr-hf-combo',
    name: 'Hand & Foot Ritual',
    category: 'hand-foot',
    categoryLabel: 'Hand & Foot Care',
    shortDesc: 'Paket lengkap pemanjaan tangan dan kaki dalam satu sesi relaksasi harmoni.',
    description: 'Kombinasi eksklusif Hand Spa dan Foot Spa lengkap dengan masker parafin herbal hangat untuk kelembutan ekstra dan relaksasi menyeluruh.',
    durationMin: 90,
    price: 360000,
    benefits: ['Hemat waktu & biaya paket', 'Pemanjaan komprehensif', 'Kuku dan kulit tangan-kaki halus bercahaya', 'Sirkulasi darah extremitas optimal'],
    recommendedFor: 'Perawatan berkala mingguan untuk kesempurnaan penampilan',
    image: '/src/assets/images/hero_lunia_spa_1797085729704.jpg'
  },

  // Aesthetic Services
  {
    id: 'tr-aes-skin-consult',
    name: 'Professional Skin Consultation',
    category: 'aesthetic',
    categoryLabel: 'Aesthetic Services',
    shortDesc: 'Konsultasi mendalam dengan skin specialist berlisensi dan analisa dermatoskopik digital.',
    description: 'Sesi privat 1-on-1 dengan ahli kecantikan berlisensi untuk mengevaluasi lapisan epidermis, tingkat hidrasi, pigmentasi tersembunyi, dan toleransi kulit Anda terhadap bahan aktif.',
    durationMin: 30,
    price: 150000,
    benefits: ['Pemeriksaan dermatoskopik digital', 'Penyusunan regimen skincare personal', 'Rekomendasi tindakan non-invasif', 'Edukasi bahan aktif yang aman'],
    recommendedFor: 'Siapa pun yang ingin memahami kondisi kulit sebelum memilih tindakan',
    image: '/src/assets/images/facial_aesthetic_care_1797085728681.jpg'
  },
  {
    id: 'tr-aes-medical-consult',
    name: 'Medical Aesthetic Consultation',
    category: 'aesthetic',
    categoryLabel: 'Aesthetic Services',
    shortDesc: 'Konsultasi medis resmi oleh dokter estetika tersertifikasi dengan izin praktik legal.',
    description: 'Penilaian klinis oleh dokter medis estetika berizin (SIP resmi) untuk tindakan estetika tingkat lanjut seperti laser, chemical peel medis, dan terapi bio-stimulator. Tidak ada tindakan medis yang dilakukan tanpa konsultasi ini.',
    durationMin: 45,
    price: 250000,
    benefits: ['Pemeriksaan oleh dokter medis bersertifikat', 'Riwayat kesehatan dan kontraindikasi diverifikasi', 'Rencana penanganan medis terstruktur', 'Prioritas keselamatan dan hasil proporsional'],
    recommendedFor: 'Pasien dengan masalah kulit kompleks, melasma berat, atau scars mendalam',
    image: '/src/assets/images/facial_aesthetic_care_1797085728681.jpg',
    isMedical: true,
    medicalNote: 'PEMBERITAHUAN MEDIS: Tindakan medis hanya dapat dilakukan setelah persetujuan dan assessment fisik langsung oleh dokter berizin resmi di klinik LUNIA.'
  },
  {
    id: 'tr-aes-botox-consult',
    name: 'Botox Consultation',
    category: 'aesthetic',
    categoryLabel: 'Aesthetic Services',
    shortDesc: 'Penilaian medis mendalam anatomi wajah dan kontraksi otot sebelum prosedur botulinum toxin.',
    description: 'Konsultasi pra-tindakan khusus untuk menganalisis dinamika kerutan dinamis (crow feet, forehead lines, glabella) serta hipertrofi masseter. Dokter akan menentukan kelayakan medis, dosis presisi, dan ekspektasi hasil yang natural.',
    durationMin: 40,
    price: 300000,
    benefits: ['Analisis anatomi otot ekspresi oleh dokter ahli', 'Simulasi dosis dan estimasi hasil alami', 'Verifikasi keamanan dan tidak adanya kontraindikasi', 'Tanpa komitmen tindakan instan'],
    recommendedFor: 'Garis kerutan dinamis di dahi/mata dan perampingan rahang masseter',
    image: '/src/assets/images/facial_aesthetic_care_1797085728681.jpg',
    isMedical: true,
    medicalNote: 'PEMBERITAHUAN MEDIS: Pemesanan otomatis untuk tindakan penyuntikan Botox tidak tersedia. Konsultasi ini wajib untuk evaluasi klinis dokter sebelum tindakan di klinik fisik LUNIA.'
  },

  // Consultation Services
  {
    id: 'tr-con-analysis',
    name: 'Skin Analysis',
    category: 'consultation',
    categoryLabel: 'Consultation',
    shortDesc: 'Pemindaian spektrum multi-layer untuk mendeteksi pori, kelembapan, sebum, dan melanin.',
    description: 'Diagnosis presisi menggunakan alat analizer modern 3D untuk memetakan kondisi kulit di permukaan dan lapisan bawah yang belum tampak secara kasat mata.',
    durationMin: 30,
    price: 120000,
    benefits: ['Laporan digital komprehensif', 'Visualisasi kondisi sebum & pori', 'Rekomendasi berbasis data', 'Tersimpan di akun profil LUNIA Anda'],
    recommendedFor: 'Evaluasi berkala progres kesehatan kulit',
    image: '/src/assets/images/facial_aesthetic_care_1797085728681.jpg'
  },
  {
    id: 'tr-con-skincare',
    name: 'Skincare Consultation',
    category: 'consultation',
    categoryLabel: 'Consultation',
    shortDesc: 'Evaluasi rutinitas produk skincare harian agar tidak terjadi benturan bahan aktif berbahaya.',
    description: 'Bawa produk perawatan rumah Anda dan diskusikan bersama konsultan kecantikan LUNIA untuk mengeliminasi pemborosan produk dan merancang rutinitas yang benar-benar efektif.',
    durationMin: 35,
    price: 130000,
    benefits: ['Audit rutinitas skincare pribadi', 'Pencegahan purging / over-exfoliation', 'Panduan kombinasi AM & PM regimen', 'Rekomendasi produk herbal adaptif'],
    recommendedFor: 'Yang bingung memadukan produk skincare atau sering ganti produk',
    image: '/src/assets/images/facial_aesthetic_care_1797085728681.jpg'
  },
  {
    id: 'tr-con-bodycare',
    name: 'Body Care Consultation',
    category: 'consultation',
    categoryLabel: 'Consultation',
    shortDesc: 'Analisis kebutuhan kulit tubuh, hiperpigmentasi lipatan, dan kekenyalan kulit.',
    description: 'Konsultasi terfokus pada kesehatan kulit tubuh, masalah keratosis pilaris (strawberry skin), kekeringan kronis, dan pemilihan lulur rempah yang tepat untuk metabolisme Anda.',
    durationMin: 30,
    price: 130000,
    benefits: ['Solusi untuk masalah tekstur tubuh', 'Panduan perawatan lipatan dan area gelap', 'Rekomendasi frekuensi lulur & massage', 'Pilihan minyak aromaterapi personal'],
    recommendedFor: 'Kulit tubuh kasar, belang akibat matahari, dan peremajaan tubuh',
    image: '/src/assets/images/traditional_lulur_scrub_1797085729377.jpg'
  },
  {
    id: 'tr-con-personalized',
    name: 'Personalized Treatment Recommendation',
    category: 'consultation',
    categoryLabel: 'Consultation',
    shortDesc: 'Penyusunan kurasi paket perawatan holistik wajah dan tubuh sesuai gaya hidup Anda.',
    description: 'Sesi komprehensif memadukan analisis kulit wajah, profil ketegangan otot tubuh, dan preferensi ritual tradisional untuk menyusun rencana perawatan triwulan yang personal.',
    durationMin: 45,
    price: 180000,
    benefits: ['Pelan perawatan terpadu face & body', 'Penyesuaian ritme jadwal kerja dan istirahat', 'Insentif paket hemat terpadu', 'Pendampingan wellness berkelanjutan'],
    recommendedFor: 'Klien yang menginginkan transformasi penampilan menyeluruh dan berkesinambungan',
    image: '/src/assets/images/hero_lunia_spa_1797085729704.jpg',
    isFeatured: true
  }
];

export const INITIAL_PACKAGES: SignaturePackage[] = [
  {
    id: 'pkg-facial-glow',
    name: 'LUNIA Facial Glow',
    tagline: 'Kecerahan & Hidrasi Paripurna Wajah',
    description: 'Perpaduan sempurna antara pembersihan pori mendalam (Deep Cleansing Facial) dan infusi hidrasi intensif (Hydrating Facial). Menjadikan kulit wajah bersih tuntas, lembap kenyal, dan memancarkan kilau sehat seketika.',
    includedServices: [
      'Deep Cleansing Facial (75 Menit)',
      'Hydrating Facial (60 Menit)',
      'Bonus: Relaksasi Leher & Bahu dengan Minyak Aromatik Kenanga'
    ],
    durationMin: 135,
    price: 650000,
    originalPrice: 730000,
    image: '/src/assets/images/facial_aesthetic_care_1797085728681.jpg',
    badge: 'Best Seller Face Ritual'
  },
  {
    id: 'pkg-heritage-ritual',
    name: 'LUNIA Heritage Ritual',
    tagline: 'Kemewahan Ritual Tradisi Keraton Nusantara',
    description: 'Paket warisan kecantikan agung Indonesia yang menggabungkan Traditional Lulur kuning keemasan, Herbal Body Scrub rempah berenergi hangat, dan diakhiri dengan Flower Bath mewah di bak batu berendam bertabur bunga segar.',
    includedServices: [
      'Traditional Lulur Kunyit Keraton (60 Menit)',
      'Herbal Body Scrub Rempah Hangat (60 Menit)',
      'Flower Bath Kelopak Mawar & Melati (45 Menit)',
      'Bonus: Jamu Herbal Hangat Kunyit Asam Segar'
    ],
    durationMin: 165,
    price: 820000,
    originalPrice: 930000,
    image: '/src/assets/images/luxury_flower_bath_1797085743431.jpg',
    badge: 'Signature Heritage Experience'
  },
  {
    id: 'pkg-complete-escape',
    name: 'LUNIA Complete Escape',
    tagline: 'Pemulihan Holistik Total dari Ujung Rambut ke Kaki',
    description: 'Rangkaian pemanjaan menyeluruh yang meremajakan wajah, mengendurkan setiap serat otot tubuh melalui pijat tradisional, serta merestorasi kaki lelah melalui ritual Foot Spa mewah.',
    includedServices: [
      'Facial Treatment Pilihan (Hydrating / Soothing / Brightening) (60 Menit)',
      'Traditional Body Massage (90 Menit)',
      'Foot Spa & Rendaman Herbal Garam Bali (50 Menit)',
      'Bonus: Teh Herbal Chamomile Organik & Snack Sehat'
    ],
    durationMin: 200,
    price: 890000,
    originalPrice: 990000,
    image: '/src/assets/images/hero_lunia_spa_1797085729704.jpg',
    badge: 'Ultimate Luxury Retreat'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-cleanser',
    name: 'LUNIA Gentle Facial Cleanser',
    category: 'facial-skincare',
    categoryLabel: 'Facial Skincare',
    price: 185000,
    originalPrice: 210000,
    stock: 45,
    rating: 4.9,
    reviewsCount: 128,
    volume: '150 ml',
    description: 'Pembersih wajah berbusa lembut dengan pH seimbang (5.5). Diformulasikan dengan ekstrak oat liar dan centella asiatica Indonesia untuk membersihkan debu dan makeup tanpa merusak moisture barrier alami kulit.',
    howToUse: 'Basahi wajah, tuangkan 1-2 pump ke telapak tangan, busakan lembut dengan air dan pijat memutar pada wajah selama 60 detik. Bilas dengan air suam-suam kuku.',
    keyIngredients: ['Ekstrak Centella Asiatica', 'Oat Kernel Extract', 'Glycerin Alami', 'Ekstrak Chamomile'],
    image: '/src/assets/images/skincare_products_lunia_1797085743107.jpg',
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 'prod-serum',
    name: 'LUNIA Hydrating Face Serum',
    category: 'facial-skincare',
    categoryLabel: 'Facial Skincare',
    price: 275000,
    originalPrice: 320000,
    stock: 32,
    rating: 5.0,
    reviewsCount: 210,
    volume: '30 ml',
    description: 'Serum konsentrat tinggi yang menggabungkan 4 jenis Hyaluronic Acid molekul multi-bobot dengan fermentasi sari beras Jawa dan niacinamide 4% untuk hidrasi mendalam dan kilau alami bercahaya.',
    howToUse: 'Aplikasikan 3-4 tetes pada wajah dan leher yang bersih sebelum menggunakan pelembap. Tepuk-tepuk perlahan hingga meresap sempurna.',
    keyIngredients: ['Multi-weight Hyaluronic Acid', 'Fermentasi Beras Jawa', 'Niacinamide 4%', 'Panthenol Provitamin B5'],
    image: '/src/assets/images/skincare_products_lunia_1797085743107.jpg',
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 'prod-moisturizer',
    name: 'LUNIA Daily Moisturizer',
    category: 'facial-skincare',
    categoryLabel: 'Facial Skincare',
    price: 235000,
    originalPrice: 260000,
    stock: 28,
    rating: 4.8,
    reviewsCount: 94,
    volume: '50 ml',
    description: 'Krim gel ringan cepat meresap yang mengunci kelembapan hingga 24 jam. Mengandung ceramide NP dan squalane alami dari zaitun untuk memperkuat pelindung kulit terhadap polusi dan udara AC.',
    howToUse: 'Gunakan pagi dan malam hari sebagai langkah penutup rutinitas skincare wajah Anda. Oleskan merata pada wajah dan leher.',
    keyIngredients: ['Ceramide NP', 'Olive Squalane', 'Ekstrak Bunga Lotus', 'Sodium Hyaluronate'],
    image: '/src/assets/images/skincare_products_lunia_1797085743107.jpg',
    isFeatured: true
  },
  {
    id: 'prod-lulur',
    name: 'LUNIA Traditional Body Lulur',
    category: 'traditional-lulur',
    categoryLabel: 'Traditional Lulur',
    price: 165000,
    stock: 60,
    rating: 4.9,
    reviewsCount: 312,
    volume: '250 gram',
    description: 'Lulur tradisional autentik dengan formulasi kunyit organik, temugiring, akar wangi, dan serbuk beras melati halus. Mengangkat sel kulit mati secara lembut dan memberikan rona keemasan yang bercahaya alami.',
    howToUse: 'Campurkan dengan air mawar atau air hangat hingga menjadi pasta lembut. Balurkan ke seluruh tubuh yang kering atau setengah lembap, diamkan hingga setengah mengering lalu gosok perlahan hingga rontok.',
    keyIngredients: ['Kunyit Kuning Organik', 'Temugiring Keraton', 'Akar Wangi Jawa', 'Tepung Beras Melati'],
    image: '/src/assets/images/traditional_lulur_scrub_1797085729377.jpg',
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 'prod-herbal-scrub',
    name: 'LUNIA Herbal Body Scrub',
    category: 'herbal-body-scrub',
    categoryLabel: 'Herbal Body Scrub',
    price: 175000,
    stock: 38,
    rating: 4.9,
    reviewsCount: 156,
    volume: '250 gram',
    description: 'Scrub rempah kaya antioksidan dengan butiran kopi Robusta Bali, cengkeh Maluku, dan kayu manis. Membantu mengurangi tampilan selulit, melancarkan sirkulasi darah, dan menghangatkan tubuh lelah.',
    howToUse: 'Gunakan saat mandi pada tubuh yang basah. Pijat melingkar pada area lengan, paha, dan punggung selama 3-5 menit kemudian bilas dengan air hangat.',
    keyIngredients: ['Kopi Robusta Bali Organik', 'Cengkeh Maluku Halus', 'Kayu Manis Ceylon', 'Minyak Kelapa Virgin'],
    image: '/src/assets/images/traditional_lulur_scrub_1797085729377.jpg',
    isFeatured: true
  },
  {
    id: 'prod-body-lotion',
    name: 'LUNIA Body Moisturizing Lotion',
    category: 'body-moisturizer',
    categoryLabel: 'Body Moisturizer',
    price: 195000,
    originalPrice: 225000,
    stock: 52,
    rating: 4.8,
    reviewsCount: 88,
    volume: '250 ml',
    description: 'Lotion tubuh beraroma bunga melati dan vanila lembut. Kaya akan shea butter Afrika, minyak almond murni, dan vitamin E untuk menutrisi kulit tubuh sepanjang hari tanpa rasa lengket.',
    howToUse: 'Balurkan ke seluruh tubuh sehabis mandi atau saat kulit terasa kering. Berikan perhatian lebih pada area siku, lutut, dan tumit.',
    keyIngredients: ['Raw Shea Butter', 'Sweet Almond Oil', 'Minyak Bunga Melati Asli', 'Vitamin E Tokoferol'],
    image: '/src/assets/images/skincare_products_lunia_1797085743107.jpg'
  },
  {
    id: 'prod-gift-set',
    name: 'LUNIA Traditional Beauty Gift Set',
    category: 'gift-sets',
    categoryLabel: 'Gift Sets & Bundles',
    price: 520000,
    originalPrice: 620000,
    stock: 18,
    rating: 5.0,
    reviewsCount: 73,
    volume: 'Set Eksklusif 4 Produk',
    description: 'Kotak hadiah eksklusif berornamen motif LUNIA emas-burgundy. Berisi Traditional Lulur (250g), Herbal Body Scrub (250g), Body Moisturizing Lotion (250ml), dan satu botol Pure Jasmine Body Mist (100ml) dalam kemasan mewah.',
    howToUse: 'Cocok sebagai hadiah pernikahan, self-reward, atau hantaran eksklusif bagi orang tersayang.',
    keyIngredients: ['Traditional Lulur 250g', 'Herbal Body Scrub 250g', 'Body Lotion 250ml', 'Jasmine Mist 100ml'],
    image: '/src/assets/images/skincare_products_lunia_1797085743107.jpg',
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 'prod-mist',
    name: 'LUNIA Botanical Jasmine & Rose Face Mist',
    category: 'facial-skincare',
    categoryLabel: 'Facial Skincare',
    price: 145000,
    stock: 40,
    rating: 4.9,
    reviewsCount: 110,
    volume: '100 ml',
    description: 'Penyegar wajah hidrosol alami hasil distilasi uap mawar merah dan melati putih. Menyegarkan kulit seketika, mengembalikan kelembapan di ruangan AC, dan dapat dipakai sebagai setting spray riasan.',
    howToUse: 'Semprotkan dari jarak 20 cm ke wajah dengan mata terpejam setiap kali membutuhkan kesegaran instan.',
    keyIngredients: ['Pure Rose Hydrosol', 'Pure Jasmine Distillate', 'Niacinamide 2%', 'Aloe Vera Water'],
    image: '/src/assets/images/skincare_products_lunia_1797085743107.jpg'
  }
];

export const INITIAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-1',
    title: 'Tradisi Lulur Keraton Jawa: Rahasia Kulit Bercahaya Turun Temurun',
    slug: 'tradisi-lulur-keraton-jawa',
    category: 'Traditional Indonesian Beauty',
    date: '8 Desember 2026',
    readTime: '4 min baca',
    author: 'dr. Savitri Wardhani, Sp.D.V.E',
    excerpt: 'Menelusuri sejarah ramuan lulur kuning keraton yang memadukan temugiring dan kunyit untuk regenerasi kulit alami tanpa bahan kimia keras.',
    content: [
      'Sejak abad ke-17 di keraton Jawa, ritual luluran bukan sekadar rutinitas membersihkan badan, melainkan upacara penyucian dan perawatan tubuh menjelang hari pernikahan maupun ritus penting lainnya.',
      'Bahan utama lulur tradisional terdiri dari kunyit (Curcuma longa), temugiring (Curcuma heyneana), serta butiran beras melati tumbuk. Secara ilmiah, kurkuminoid dalam kunyit terbukti memiliki khasiat anti-inflamasi dan antioksidan poten yang meredam radikal bebas serta menghambat enzim tirosinase pembentuk hiperpigmentasi.',
      'Di LUNIA, kami mempertahankan formula otentik ini dengan mengintegrasikan teknik sterilisasi modern dan tingkat kehalusan butiran beras yang terkalibrasi agar tidak menyebabkan micro-tears pada lapisan stratum korneum.',
      'Hasilnya adalah kulit yang halus selembut sutra, bersih dari daki dan sel kulit mati, dengan rona keemasan sehat yang tahan lama.'
    ],
    image: '/src/assets/images/traditional_lulur_scrub_1797085729377.jpg',
    tags: ['Lulur Tradisional', 'Keraton Jawa', 'Body Care Alami', 'Kunyit']
  },
  {
    id: 'art-2',
    title: 'Hydration vs Moisture: Memahami Kebutuhan Esensial Kulit Wajah',
    slug: 'hydration-vs-moisture-kulit',
    category: 'Skincare Education',
    date: '2 Desember 2026',
    readTime: '5 min baca',
    author: 'Nabila Putri, Dipl. CIBTAC',
    excerpt: 'Seringkali disamakan, ketahui perbedaan mendasar antara dehidrasi air dan kekurangan minyak serta bagaimana memilih produk yang tepat.',
    content: [
      'Banyak orang mengira bahwa kulit berminyak tidak mungkin mengalami dehidrasi. Faktanya, dehidrasi merujuk pada kekurangan kadar air di dalam sel kulit, sementara kekeringan (dryness) adalah jenis kulit yang minim memproduksi minyak alami (sebum).',
      'Ketika kulit mengalami dehidrasi, kelenjar sebaceous justru memproduksi minyak lebih banyak sebagai mekanisme kompensasi darurat. Akibatnya timbul masalah pori tersumbat dan komedo meskipun permukaan kulit terasa kencang atau bersisik halus.',
      'Kunci hidrasi optimal adalah layering: aplikasikan humektan seperti Hyaluronic Acid atau Aloe Vera ke kulit yang lembap, kemudian kunci segera dengan emolien dan oklusif seperti Ceramide atau Squalane.',
      'LUNIA Hydrating Facial dirancang khusus untuk mengembalikan moisture reservoir kulit Anda melalui infus bertahap.'
    ],
    image: '/src/assets/images/facial_aesthetic_care_1797085728681.jpg',
    tags: ['Edukasi Kulit', 'Hydrating', 'Skin Barrier', 'Hyaluronic Acid']
  },
  {
    id: 'art-3',
    title: 'Mengapa Flower Bath Bukan Sekadar Relaksasi, Tapi Terapi Sensorik Alami',
    slug: 'keajaiban-flower-bath-terapi',
    category: 'Wellness & Self Care',
    date: '25 November 2026',
    readTime: '3 min baca',
    author: 'Bramantyo Wicaksono',
    excerpt: 'Studi neurobiologi aromaterapi bunga tropis mawar dan kenanga dalam menurunkan hormon kortisol serta menyeimbangkan ritme sirkadian.',
    content: [
      'Mandi bunga atau kembang tujuh rupa telah menjadi bagian integral dari tradisi penyembuhan Nusantara. Selain indah dipandang, kehangatan air yang diperkaya minyak atsiri murni melepaskan molekul aromatik yang terhirup langsung oleh saraf olfaktori di otak.',
      'Kawasan amigdala dan hipokampus otak merespons molekul geraniol pada kelopak mawar dan linalool pada kenanga dengan menurunkan denyut nadi serta meredakan ketegangan otot skeletal.',
      'Berendam selama 30 hingga 45 menit juga melunakkan lapisan keratin kulit, membuka pori secara lembut untuk menerima nutrisi herbal berikutnya.',
      'Di LUNIA, setiap sesi Flower Bath disajikan dengan air bersuhu 38°C yang ideal, bertabur ratusan kelopak bunga organik segar yang dipanen di pagi hari.'
    ],
    image: '/src/assets/images/luxury_flower_bath_1797085743431.jpg',
    tags: ['Flower Bath', 'Wellness', 'Aromaterapi', 'Self Care']
  },
  {
    id: 'art-4',
    title: 'Mengenal Etika & Keamanan Prosedur Medis Estetika',
    slug: 'etika-keamanan-prosedur-medis-estetika',
    category: 'Skincare Education',
    date: '18 November 2026',
    readTime: '6 min baca',
    author: 'dr. Savitri Wardhani, Sp.D.V.E',
    excerpt: 'Mengapa konsultasi fisik dan penilaian dokter berizin mutlak diperlukan sebelum tindakan estetika seperti Botox atau suntik filler.',
    content: [
      'Dalam dunia kecantikan modern, kepraktisan tidak boleh mengorbankan keselamatan pasien. Prosedur medis seperti neuromodulator (Botox) dan dermal filler adalah tindakan medis invasif mikro yang menuntut pemahaman mendalam tentang anatomi neurovaskular wajah.',
      'Di LUNIA, kami memegang prinsip "Safety First, Beauty In Harmony". Kami tidak pernah menyediakan sistem reservasi tindakan medis otomatis tanpa tahap konsultasi dan informed consent langsung dari dokter penanggung jawab.',
      'Setiap pasien memiliki pola kontraksi otot, ketebalan dermis, serta riwayat alergi yang unik. Penilaian dokter memastikan hasil yang proporsional, alami, dan bebas dari komplikasi.',
      'Selalu pastikan klinik kecantikan Anda memiliki izin operasional fasilitas pelayanan kesehatan resmi dan ditangani dokter ber-SIP aktif.'
    ],
    image: '/src/assets/images/hero_lunia_spa_1797085729704.jpg',
    tags: ['Medical Aesthetic', 'Botox Consultation', 'Keamanan Pasien', 'Edukasi Medis']
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'LN-202412-8921',
    createdAt: '2026-12-10T14:20:00Z',
    customerName: 'Anindya Larasati',
    customerEmail: 'anindya.larasati@gmail.com',
    customerPhone: '0812-9876-5432',
    treatmentId: 'pkg-heritage-ritual',
    treatmentName: 'LUNIA Heritage Ritual',
    treatmentCategory: 'Signature Package',
    therapist: 'Maya (Aroma & Body Spa Expert)',
    date: '2026-12-18',
    timeSlot: '13:30',
    notes: 'Mohon ruangan dengan aromaterapi melati dan suhu air mandi hangat stabil.',
    totalPrice: 820000,
    paymentMethod: 'QRIS (Pembayaran Instan)',
    status: 'Confirmed',
    isDemo: true
  },
  {
    id: 'LN-202412-8922',
    createdAt: '2026-12-11T09:15:00Z',
    customerName: 'Dewi Anggraini',
    customerEmail: 'dewi.anggraini@gmail.com',
    customerPhone: '0813-8877-6655',
    treatmentId: 'tr-face-hydrating',
    treatmentName: 'Hydrating Facial',
    treatmentCategory: 'Face Rituals',
    therapist: 'Rina (Senior Specialist - Facial & Acupressure)',
    date: '2026-12-22',
    timeSlot: '15:00',
    notes: 'Kulit sedang terasa kering setelah perjalanan dinas.',
    totalPrice: 350000,
    paymentMethod: 'DP Rp50.000 via QRIS (Demo)',
    downPaymentAmount: 50000,
    status: 'Pending',
    isDemo: true
  },
  {
    id: 'LN-202412-8890',
    createdAt: '2026-12-05T11:00:00Z',
    customerName: 'Siti Rahmawati',
    customerEmail: 'siti.rahma@example.com',
    customerPhone: '0813-8899-7711',
    treatmentId: 'tr-body-massage',
    treatmentName: 'Traditional Body Massage',
    treatmentCategory: 'Body Rituals',
    therapist: 'Sari (Herbal & Traditional Lulur Specialist)',
    date: '2026-12-08',
    timeSlot: '16:30',
    notes: 'Fokus pada bahu dan leher yang sering kaku.',
    totalPrice: 390000,
    status: 'Completed',
    isDemo: true
  },
  {
    id: 'LUNIA-BK-8874',
    createdAt: '2026-12-02T16:45:00Z',
    customerName: 'Dimas Anggara',
    customerEmail: 'dimas.a@example.com',
    customerPhone: '0857-1122-3344',
    treatmentId: 'tr-face-deep-clean',
    treatmentName: 'Deep Cleansing Facial',
    treatmentCategory: 'Face Rituals',
    date: '2026-12-04',
    timeSlot: '11:00',
    notes: 'Kulit sensitif di area dagu.',
    totalPrice: 380000,
    status: 'Completed',
    isDemo: true
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'LUNIA-ORD-5192',
    createdAt: '2026-12-09T10:30:00Z',
    customerName: 'Anindya Larasati',
    customerEmail: 'anindya.larasati@gmail.com',
    customerPhone: '0812-9876-5432',
    shippingAddress: {
      street: 'Jl. Senopati Raya No. 42, Kebayoran Baru',
      city: 'Jakarta Selatan',
      province: 'DKI Jakarta',
      postalCode: '12190'
    },
    items: [
      { product: INITIAL_PRODUCTS[1], quantity: 1 },
      { product: INITIAL_PRODUCTS[3], quantity: 1 }
    ],
    subtotal: 440000,
    discount: 44000,
    shippingFee: 15000,
    total: 411000,
    paymentMethod: 'BCA Virtual Account (Demo)',
    status: 'Shipped',
    trackingNumber: 'LUN-EXP-889012',
    isDemo: true
  },
  {
    id: 'LUNIA-ORD-5180',
    createdAt: '2026-12-03T18:10:00Z',
    customerName: 'Dewi Anggraini',
    customerEmail: 'dewi.anggraini@gmail.com',
    customerPhone: '0813-8877-6655',
    shippingAddress: {
      street: 'Jl. Senopati Raya No. 42, Kebayoran Baru',
      city: 'Jakarta Selatan',
      province: 'DKI Jakarta',
      postalCode: '12190'
    },
    items: [
      { product: INITIAL_PRODUCTS[6], quantity: 1 }
    ],
    subtotal: 520000,
    discount: 0,
    shippingFee: 0,
    total: 520000,
    paymentMethod: 'Mandiri Virtual Account (Demo)',
    status: 'Delivered',
    trackingNumber: 'LUN-EXP-774109',
    isDemo: true
  }
];

export const AVAILABLE_TIME_SLOTS = [
  '09:30',
  '11:00',
  '13:30',
  '15:00',
  '16:30',
  '18:00',
  '19:30'
];

export const AVAILABLE_VOUCHERS: Voucher[] = [
  {
    code: 'LUNIAWELCOME',
    discountPercent: 10,
    maxDiscount: 100000,
    minSpend: 150000,
    description: 'Diskon 10% khusus pelanggan setia baru LUNIA (Maks. Rp 100.000)'
  },
  {
    code: 'HERITAGE15',
    discountPercent: 15,
    maxDiscount: 150000,
    minSpend: 350000,
    description: 'Diskon istimewa 15% untuk paket ritual tradisional & produk Nusantara'
  }
];
