export type TreatmentCategory = 'face' | 'body' | 'hand-foot' | 'aesthetic' | 'consultation';

export interface Treatment {
  id: string;
  name: string;
  category: TreatmentCategory;
  categoryLabel: string;
  shortDesc: string;
  description: string;
  durationMin: number;
  price: number;
  benefits: string[];
  recommendedFor: string;
  image: string;
  isMedical?: boolean;
  medicalNote?: string;
  isFeatured?: boolean;
}

export interface SignaturePackage {
  id: string;
  name: string;
  tagline: string;
  description: string;
  includedServices: string[];
  durationMin: number;
  price: number;
  originalPrice: number;
  image: string;
  badge: string;
}

export type ProductCategory = 
  | 'facial-skincare' 
  | 'body-care' 
  | 'traditional-lulur' 
  | 'herbal-body-scrub' 
  | 'body-moisturizer' 
  | 'gift-sets';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  stock: number;
  rating: number;
  reviewsCount: number;
  volume: string;
  description: string;
  howToUse: string;
  keyIngredients: string[];
  image: string;
  isFeatured?: boolean;
  isBestSeller?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type BookingStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface Booking {
  id: string;
  createdAt: string;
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
  status: BookingStatus;
  isDemo: boolean;
}

export type OrderStatus = 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
  };
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  paymentMethod: string;
  status: OrderStatus;
  trackingNumber?: string;
  isDemo: boolean;
}

export interface ConsultationSubmission {
  id: string;
  date: string;
  name: string;
  email: string;
  phone: string;
  concern: string;
  skinType: string;
  description: string;
  preferredService: string;
  recommendations: {
    treatments: string[];
    products: string[];
    summary: string;
  };
}

export interface JournalArticle {
  id: string;
  title: string;
  slug: string;
  category: 'Skincare Education' | 'Face Care' | 'Body Care' | 'Traditional Indonesian Beauty' | 'Wellness & Self Care' | 'Beauty Ingredients';
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  content: string[];
  image: string;
  tags: string[];
}

export interface CustomerProfile {
  name: string;
  email: string;
  phone: string;
  skinType: string;
  address: string;
  loyaltyPoints: number;
  membershipTier: 'Silver' | 'Gold' | 'Privé Jade';
  wishlistProductIds: string[];
}

export interface Voucher {
  code: string;
  discountPercent: number;
  maxDiscount: number;
  minSpend: number;
  description: string;
}
