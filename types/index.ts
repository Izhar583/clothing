export type FabricType = 
  | 'Premium Lawn'
  | 'Chiffon & Organza'
  | 'Pure Khaddar'
  | 'Karandi & Wool'
  | 'Linen'
  | 'Egyptian Cotton & Boski';

export type PieceCount = '1-Piece' | '2-Piece' | '3-Piece' | '4.5m Men Unstitched';

export type Category = 'women-lawn' | 'women-festive' | 'women-winter' | 'women-daily' | 'men-unstitched';

export interface Product {
  id: string;
  name: string;
  urduName?: string;
  category: Category;
  pieces: PieceCount;
  fabric: FabricType;
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  featuredImage: string;
  images: string[];
  description: string;
  color: string;
  specifications: {
    shirt: string;
    dupatta?: string;
    trouser?: string;
    embroidery?: string;
    fabricFeel: string;
  };
  careInstructions: string[];
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  province: string;
  postalCode?: string;
  paymentMethod: 'cod' | 'jazzcash' | 'easypaisa' | 'bank_transfer';
  orderNotes?: string;
}
