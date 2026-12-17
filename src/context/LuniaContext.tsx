import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Treatment,
  SignaturePackage,
  Product,
  Booking,
  Order,
  CartItem,
  JournalArticle,
  CustomerProfile,
  ConsultationSubmission,
  Voucher,
  BookingStatus,
  OrderStatus
} from '../types';
import {
  INITIAL_TREATMENTS,
  INITIAL_PACKAGES,
  INITIAL_PRODUCTS,
  INITIAL_ARTICLES,
  INITIAL_BOOKINGS,
  INITIAL_ORDERS,
  AVAILABLE_VOUCHERS
} from '../data/initialData';

interface LuniaContextType {
  activePage: string;
  setActivePage: (page: string) => void;
  navigateTo: (page: string, params?: { scrollTo?: string }) => void;
  
  // Data
  treatments: Treatment[];
  packages: SignaturePackage[];
  products: Product[];
  bookings: Booking[];
  orders: Order[];
  cart: CartItem[];
  articles: JournalArticle[];
  customerProfile: CustomerProfile;
  consultations: ConsultationSubmission[];
  appliedVoucher: Voucher | null;
  
  // App Modes & Modals
  isAdminMode: boolean;
  setIsAdminMode: (val: boolean) => void;
  toggleAdminMode: () => void;
  bookingModal: { isOpen: boolean; treatmentId?: string; packageId?: string };
  openBookingModal: (treatmentId?: string, packageId?: string) => void;
  closeBookingModal: () => void;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (val: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (prod: Product | null) => void;
  
  // Notification Toast
  toast: { message: string; type: 'success' | 'info' | 'error' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;

  // Booking Actions
  checkTimeSlotAvailability: (date: string, timeSlot: string) => boolean;
  createBooking: (data: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    treatmentId: string;
    treatmentName: string;
    treatmentCategory: string;
    therapist?: string;
    date: string;
    timeSlot: string;
    notes?: string;
    totalPrice: number;
    paymentMethod?: string;
    downPaymentAmount?: number;
  }) => { success: boolean; bookingId?: string; message: string };
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  cancelCustomerBooking: (bookingId: string) => void;

  // Cart & Checkout Actions
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartSubtotal: number;
  cartDiscount: number;
  cartShippingFee: number;
  cartTotal: number;
  applyVoucher: (code: string) => { success: boolean; message: string };
  removeVoucher: () => void;
  checkoutCart: (info: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    street: string;
    city: string;
    province: string;
    postalCode: string;
    paymentMethod: string;
  }) => { success: boolean; orderId?: string; message: string };

  // Admin Actions
  updateOrderStatus: (orderId: string, status: OrderStatus, trackingNumber?: string) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addTreatment: (treatment: Omit<Treatment, 'id'>) => void;
  updateTreatment: (id: string, updates: Partial<Treatment>) => void;

  // Profile & Wishlist & Consultation
  toggleWishlist: (productId: string) => void;
  updateProfile: (updates: Partial<CustomerProfile>) => void;
  submitConsultation: (submission: Omit<ConsultationSubmission, 'id' | 'date'>) => string;
}

const STORAGE_KEY = 'lunia_wellness_app_state_v2';

const DEFAULT_PROFILE: CustomerProfile = {
  name: '',
  email: '',
  phone: '',
  skinType: 'Kombinasi Cenderung Kering',
  address: '',
  loyaltyPoints: 0,
  membershipTier: 'Silver',
  wishlistProductIds: ['prod-serum', 'prod-lulur', 'prod-gift-set']
};

const LuniaContext = createContext<LuniaContextType | null>(null);

export const LuniaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [activePage, setActivePage] = useState<string>('home');

  // Core Data States
  const [treatments, setTreatments] = useState<Treatment[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_treatments`);
    return saved ? JSON.parse(saved) : INITIAL_TREATMENTS;
  });

  const [packages] = useState<SignaturePackage[]>(INITIAL_PACKAGES);

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_products`);
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_bookings`);
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_orders`);
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_cart`);
    return saved ? JSON.parse(saved) : [
      { product: INITIAL_PRODUCTS[1], quantity: 1 }
    ];
  });

  const [customerProfile, setCustomerProfile] = useState<CustomerProfile>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_profile`);
    return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
  });

  const [consultations, setConsultations] = useState<ConsultationSubmission[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_consultations`);
    return saved ? JSON.parse(saved) : [
      {
        id: 'LUN-CNS-104',
        date: '2026-12-07',
        name: 'Anindya Larasati',
        email: 'anindya.larasati@gmail.com',
        phone: '0812-9876-5432',
        concern: 'Dry Skin',
        skinType: 'Kombinasi Cenderung Kering',
        description: 'Kulit terasa kencang tertarik setelah mencuci muka dan kusam saat beraktivitas di ruang ber-AC.',
        preferredService: 'Hydrating Facial & Home Skincare Routine',
        recommendations: {
          treatments: ['Hydrating Facial', 'LUNIA Facial Glow'],
          products: ['LUNIA Gentle Facial Cleanser', 'LUNIA Hydrating Face Serum', 'LUNIA Daily Moisturizer'],
          summary: 'Kondisi skin barrier membutuhkan hidrasi bertingkat dengan humektan murni dan penguncian emolien alami.'
        }
      }
    ];
  });

  const [articles] = useState<JournalArticle[]>(INITIAL_ARTICLES);
  const [appliedVoucher, setAppliedVoucher] = useState<Voucher | null>(null);

  // App UI States
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);
  const [bookingModal, setBookingModal] = useState<{ isOpen: boolean; treatmentId?: string; packageId?: string }>({
    isOpen: false
  });
  const [cartDrawerOpen, setCartDrawerOpen] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_treatments`, JSON.stringify(treatments));
  }, [treatments]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_products`, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_bookings`, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_orders`, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_cart`, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_profile`, JSON.stringify(customerProfile));
  }, [customerProfile]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_consultations`, JSON.stringify(consultations));
  }, [consultations]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const navigateTo = (page: string, params?: { scrollTo?: string }) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (params?.scrollTo) {
      setTimeout(() => {
        const el = document.getElementById(params.scrollTo!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const toggleAdminMode = () => {
    setIsAdminMode(prev => {
      const next = !prev;
      if (next) {
        showToast('Beralih ke Mode Admin (DEMO)', 'info');
        setActivePage('admin');
      } else {
        showToast('Beralih ke Tampilan Pelanggan', 'info');
        setActivePage('home');
      }
      return next;
    });
  };

  const openBookingModal = (treatmentId?: string, packageId?: string) => {
    setBookingModal({ isOpen: true, treatmentId, packageId });
  };

  const closeBookingModal = () => {
    setBookingModal({ isOpen: false });
  };

  // Check schedule double booking (pencegahan pemesanan ganda pada jadwal yang sama)
  const checkTimeSlotAvailability = (date: string, timeSlot: string): boolean => {
    const conflict = bookings.find(
      b => b.date === date && b.timeSlot === timeSlot && b.status !== 'Cancelled'
    );
    return !conflict;
  };

  const createBooking = (data: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    treatmentId: string;
    treatmentName: string;
    treatmentCategory: string;
    therapist?: string;
    date: string;
    timeSlot: string;
    notes?: string;
    totalPrice: number;
    paymentMethod?: string;
    downPaymentAmount?: number;
  }) => {
    // Validate slot availability
    const isAvailable = checkTimeSlotAvailability(data.date, data.timeSlot);
    if (!isAvailable) {
      return {
        success: false,
        message: `Maaf, jam ${data.timeSlot} pada tanggal ${data.date} sudah terisi oleh pemesanan lain. Silakan pilih waktu lain.`
      };
    }

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newBookingId = `LN-202412-${randomNum}`;

    const newBooking: Booking = {
      id: newBookingId,
      createdAt: new Date().toISOString(),
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      customerPhone: data.customerPhone,
      treatmentId: data.treatmentId,
      treatmentName: data.treatmentName,
      treatmentCategory: data.treatmentCategory,
      therapist: data.therapist || 'Terapis Rekomendasi LUNIA',
      date: data.date,
      timeSlot: data.timeSlot,
      notes: data.notes,
      totalPrice: data.totalPrice,
      paymentMethod: data.paymentMethod || 'QRIS (Pembayaran Instan)',
      downPaymentAmount: data.downPaymentAmount,
      status: 'Confirmed', // Automatically confirmed with demo notice
      isDemo: true
    };

    setBookings(prev => [newBooking, ...prev]);

    // Award loyalty points: 1 point per Rp 10.000
    const earnedPoints = Math.floor(data.totalPrice / 10000);
    setCustomerProfile(prev => ({
      ...prev,
      loyaltyPoints: prev.loyaltyPoints + earnedPoints
    }));

    showToast(`Reservasi ${newBookingId} berhasil dibuat! Anda mendapatkan +${earnedPoints} Poin LUNIA.`, 'success');
    return { success: true, bookingId: newBookingId, message: 'Reservasi berhasil dikonfirmasi!' };
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setBookings(prev =>
      prev.map(b => (b.id === bookingId ? { ...b, status } : b))
    );
    showToast(`Status reservasi #${bookingId} diperbarui menjadi ${status}.`, 'info');
  };

  const cancelCustomerBooking = (bookingId: string) => {
    setBookings(prev =>
      prev.map(b => (b.id === bookingId ? { ...b, status: 'Cancelled' as BookingStatus } : b))
    );
    showToast(`Reservasi #${bookingId} berhasil dibatalkan.`, 'info');
  };

  // Cart operations
  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`${product.name} ditambahkan ke keranjang belanja.`);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
    showToast('Produk dihapus dari keranjang.');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Cart calculations
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  let cartDiscount = 0;
  if (appliedVoucher && cartSubtotal >= appliedVoucher.minSpend) {
    const calc = (cartSubtotal * appliedVoucher.discountPercent) / 100;
    cartDiscount = Math.min(calc, appliedVoucher.maxDiscount);
  }

  // Free shipping if subtotal >= 300000, else 15000
  const cartShippingFee = cartSubtotal === 0 || cartSubtotal >= 300000 ? 0 : 15000;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscount + cartShippingFee);

  const applyVoucher = (code: string) => {
    const clean = code.trim().toUpperCase();
    const found = AVAILABLE_VOUCHERS.find(v => v.code === clean);
    if (!found) {
      return { success: false, message: 'Kode voucher tidak valid atau sudah kedaluwarsa.' };
    }
    if (cartSubtotal < found.minSpend) {
      return {
        success: false,
        message: `Minimal pembelanjaan untuk voucher ini adalah Rp ${found.minSpend.toLocaleString('id-ID')}.`
      };
    }
    setAppliedVoucher(found);
    showToast(`Voucher ${found.code} berhasil diterapkan!`, 'success');
    return { success: true, message: `Voucher hemat diterapkan!` };
  };

  const removeVoucher = () => {
    setAppliedVoucher(null);
    showToast('Voucher diskon dihapus.', 'info');
  };

  const checkoutCart = (info: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    street: string;
    city: string;
    province: string;
    postalCode: string;
    paymentMethod: string;
  }) => {
    if (cart.length === 0) {
      return { success: false, message: 'Keranjang belanja Anda masih kosong.' };
    }

    const orderId = `LUNIA-ORD-${Math.floor(5000 + Math.random() * 5000)}`;
    const newOrder: Order = {
      id: orderId,
      createdAt: new Date().toISOString(),
      customerName: info.customerName,
      customerEmail: info.customerEmail,
      customerPhone: info.customerPhone,
      shippingAddress: {
        street: info.street,
        city: info.city,
        province: info.province,
        postalCode: info.postalCode
      },
      items: [...cart],
      subtotal: cartSubtotal,
      discount: cartDiscount,
      shippingFee: cartShippingFee,
      total: cartTotal,
      paymentMethod: info.paymentMethod,
      status: 'Processing',
      trackingNumber: `LUN-EXP-${Math.floor(100000 + Math.random() * 900000)}`,
      isDemo: true
    };

    // Reduce inventory stock
    setProducts(prev =>
      prev.map(p => {
        const inCart = cart.find(ci => ci.product.id === p.id);
        if (inCart) {
          return { ...p, stock: Math.max(0, p.stock - inCart.quantity) };
        }
        return p;
      })
    );

    // Save order
    setOrders(prev => [newOrder, ...prev]);

    // Clear cart and voucher
    clearCart();
    setAppliedVoucher(null);
    setCartDrawerOpen(false);

    // Add loyalty points
    const earnedPoints = Math.floor(cartTotal / 10000);
    setCustomerProfile(prev => ({
      ...prev,
      loyaltyPoints: prev.loyaltyPoints + earnedPoints
    }));

    showToast(`Pesanan #${orderId} berhasil diproses (DEMO)! +${earnedPoints} Poin LUNIA didapatkan.`, 'success');
    return { success: true, orderId, message: 'Pesanan berhasil dikonfirmasi!' };
  };

  // Admin order status update
  const updateOrderStatus = (orderId: string, status: OrderStatus, trackingNumber?: string) => {
    setOrders(prev =>
      prev.map(o => (o.id === orderId ? { ...o, status, ...(trackingNumber ? { trackingNumber } : {}) } : o))
    );
    showToast(`Status pesanan #${orderId} diperbarui menjadi ${status}.`, 'info');
  };

  // Admin Product operations
  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newId = `prod-${Date.now()}`;
    const newProd: Product = { ...productData, id: newId };
    setProducts(prev => [newProd, ...prev]);
    showToast(`Produk "${newProd.name}" berhasil ditambahkan ke katalog.`, 'success');
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updates } : p))
    );
    showToast('Data produk berhasil diperbarui.', 'success');
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast('Produk telah dihapus dari katalog.', 'info');
  };

  const addTreatment = (treatmentData: Omit<Treatment, 'id'>) => {
    const newId = `tr-${Date.now()}`;
    const newTr: Treatment = { ...treatmentData, id: newId };
    setTreatments(prev => [newTr, ...prev]);
    showToast(`Layanan "${newTr.name}" berhasil ditambahkan ke katalog.`, 'success');
  };

  const updateTreatment = (id: string, updates: Partial<Treatment>) => {
    setTreatments(prev =>
      prev.map(t => (t.id === id ? { ...t, ...updates } : t))
    );
    showToast('Data treatment berhasil diperbarui.', 'success');
  };

  // Wishlist toggle
  const toggleWishlist = (productId: string) => {
    setCustomerProfile(prev => {
      const exists = prev.wishlistProductIds.includes(productId);
      const nextWishlist = exists
        ? prev.wishlistProductIds.filter(id => id !== productId)
        : [...prev.wishlistProductIds, productId];
      showToast(exists ? 'Dihapus dari daftar favorit' : 'Ditambahkan ke daftar favorit ❤️');
      return { ...prev, wishlistProductIds: nextWishlist };
    });
  };

  const updateProfile = (updates: Partial<CustomerProfile>) => {
    setCustomerProfile(prev => ({ ...prev, ...updates }));
    showToast('Profil pelanggan berhasil diperbarui.', 'success');
  };

  const submitConsultation = (submission: Omit<ConsultationSubmission, 'id' | 'date'>) => {
    const newId = `LUN-CNS-${Math.floor(100 + Math.random() * 900)}`;
    const newConsultation: ConsultationSubmission = {
      ...submission,
      id: newId,
      date: new Date().toISOString().split('T')[0]
    };
    setConsultations(prev => [newConsultation, ...prev]);
    showToast('Analisis konsultasi Anda selesai! Rekomendasi siap ditinjau.', 'success');
    return newId;
  };

  return (
    <LuniaContext.Provider
      value={{
        activePage,
        setActivePage,
        navigateTo,
        treatments,
        packages,
        products,
        bookings,
        orders,
        cart,
        articles,
        customerProfile,
        consultations,
        appliedVoucher,
        isAdminMode,
        setIsAdminMode,
        toggleAdminMode,
        bookingModal,
        openBookingModal,
        closeBookingModal,
        cartDrawerOpen,
        setCartDrawerOpen,
        quickViewProduct,
        setQuickViewProduct,
        toast,
        showToast,
        checkTimeSlotAvailability,
        createBooking,
        updateBookingStatus,
        cancelCustomerBooking,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartSubtotal,
        cartDiscount,
        cartShippingFee,
        cartTotal,
        applyVoucher,
        removeVoucher,
        checkoutCart,
        updateOrderStatus,
        addProduct,
        updateProduct,
        deleteProduct,
        addTreatment,
        updateTreatment,
        toggleWishlist,
        updateProfile,
        submitConsultation
      }}
    >
      {children}
    </LuniaContext.Provider>
  );
};

export const useLunia = () => {
  const context = useContext(LuniaContext);
  if (!context) {
    throw new Error('useLunia must be used within a LuniaProvider');
  }
  return context;
};
