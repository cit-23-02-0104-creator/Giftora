export type Product = {
  id: number;
  name: string;
  price: number;
  currency: 'LKR' | 'USD';
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  category: string;
  occasion: string[];
  recipients: string[];
  interests: string[];
  market: 'Local' | 'International';
  shopName: string;
  shopLocation: string;
  deliveryEstimate: string;
  image: string;
  badge?: string;
  description: string;
  features: string[];
  inStock?: boolean;
};

export type OccasionItem = {
  id: string;
  name: string;
  nameSi: string;
  image: string;
  count: number;
};

export type FilterState = {
  market: 'All' | 'Local' | 'International';
  occasion: string;
  category: string;
  recipient?: 'All' | 'Him' | 'Her' | 'Everyone';
  query: string;
  priceRange: string;
  sortBy: 'popular' | 'price-low' | 'price-high' | 'rating';
};

export type User = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role?: 'admin' | 'customer';
};

export type Order = {
  id: string;
  productId: number;
  productName: string;
  productImage: string;
  shopName: string;
  price: number;
  currency: 'LKR' | 'USD';
  ribbonColor: string;
  giftNote: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  deliveryAddress?: string;
  userId?: string;
  createdAt: string;
  status: 'Pending' | 'Preparing' | 'Out for Delivery' | 'Delivered';
};

export type PartnerShop = {
  id: string;
  name: string;
  location: string;
  specialty: string;
  rating: number;
  contact: string;
  status: 'Verified' | 'Pending Verification';
};
