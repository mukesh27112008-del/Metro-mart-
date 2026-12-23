export type GarmentSize = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export const ALL_SIZES: GarmentSize[] = ['S', 'M', 'L', 'XL', 'XXL'];

export type ProductCategory =
  | "Men's T-Shirts"
  | 'Formal Shirts'
  | 'Casual Shirts'
  | 'Jeans & Denim'
  | 'Formal Pants'
  | 'Cargo Pants'
  | 'Hoodies'
  | 'Jackets'
  | 'Tracksuits'
  | "Men's Shorts"
  | 'Ethnic Wear'
  | 'Wholesale Garment Bundles';

export const ALL_CATEGORIES: ProductCategory[] = [
  "Men's T-Shirts",
  'Formal Shirts',
  'Casual Shirts',
  'Jeans & Denim',
  'Formal Pants',
  'Cargo Pants',
  'Hoodies',
  'Jackets',
  'Tracksuits',
  "Men's Shorts",
  'Ethnic Wear',
  'Wholesale Garment Bundles',
];

export type CollectionTag =
  | 'New Arrival'
  | 'Trending'
  | 'Best Seller'
  | 'Premium'
  | 'Wholesale Deal';

export type PriceMode = 'retail' | 'wholesale';

export type PaymentMethod = 'UPI' | 'Cash on Delivery';

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Dispatched'
  | 'Delivered'
  | 'Cancelled';

export type EnquiryStatus = 'New' | 'Quoted' | 'Closed';

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  description: string;
  fabric: string;
  fit: string;
  retailPrice: number;
  wholesalePrice: number;
  wholesaleMoq: number;
  sizes: GarmentSize[];
  colors: ColorOption[];
  image: string;
  imagePosition?: string;
  tags: CollectionTag[];
  stock: number;
  featuredLabel?: string;
  bundleSummary?: string;
  createdAt: string;
}

export interface CartItem {
  id: string;
  productId: string;
  sku: string;
  name: string;
  category: ProductCategory;
  image: string;
  size: GarmentSize;
  color: ColorOption;
  quantity: number;
  unitPrice: number;
  priceMode: PriceMode;
  retailUnitPrice: number;
  wholesaleMoq: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstin?: string;
  orderType: PriceMode;
  paymentMethod: PaymentMethod;
  upiReference?: string;
  items: {
    sku: string;
    name: string;
    size: GarmentSize;
    color: string;
    quantity: number;
    unitPrice: number;
    priceMode: PriceMode;
  }[];
  subtotal: number;
  shippingFee: number;
  totalAmount: number;
  status: OrderStatus;
}

export interface BulkEnquiry {
  id: string;
  createdAt: string;
  businessName: string;
  contactName: string;
  phone: string;
  email: string;
  city: string;
  category: ProductCategory;
  estimatedQuantity: number;
  preferredSizes: string;
  notes: string;
  status: EnquiryStatus;
}
