import { Product } from '@/types';

export interface MensCollectionItem {
  id: string;
  name: string;
  urduName?: string;
  category: 'wash-wear' | 'cotton-latha' | 'boski' | 'karandi' | 'shawls' | 'waistcoats' | 'caps' | 'fragrances';
  fabric: string;
  cut: string;
  price: number;
  originalPrice: number;
  colors: string[]; // hex or color names
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  inStock: boolean;
}

export const MENS_FABRICS: MensCollectionItem[] = [
  {
    id: 'regal-executive-latha',
    name: 'Executive Super Fine Egyptian Latha',
    urduName: 'ایگزیکٹو مصری کاٹن لٹھا',
    category: 'cotton-latha',
    fabric: '100% Giza Egyptian Long-Staple Cotton',
    cut: '4.5 Meters (Arz: 56 inch Barnaaz)',
    price: 4400,
    originalPrice: 5600,
    colors: ['#FFFFFF', '#FDFBF7', '#F5F2EB'],
    rating: 4.9,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?auto=format&fit=crop&w=800&q=80',
    description: 'Supreme 100% combed Egyptian Giza cotton with crisp natural finish that holds stiff traditional starch (Kalaf) for a sharp, authoritative gentleman look.',
    inStock: true
  },
  {
    id: 'platinum-chinese-boski',
    name: 'Imperial 6-Pound Chinese Boski Finish',
    urduName: 'امپیریل ۶ پاؤنڈ چینی بوسکی',
    category: 'boski',
    fabric: 'Silk-Touch Spun Synthetic Boski',
    cut: '4.5 Meters Continuous Cut',
    price: 3950,
    originalPrice: 5200,
    colors: ['#FAF6ED', '#F0EAD6', '#E8DFD0'],
    rating: 5.0,
    reviewsCount: 210,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
    description: 'Pakistan’s gold standard eastern fabric: heavy liquid fall, completely wrinkle-free after sitting, and graceful silk handfeel for Juma prayers and celebrations.',
    inStock: true
  },
  {
    id: 'heritage-chocolate-wash-wear',
    name: 'Signature Mocha Wash & Wear Suiting',
    urduName: 'موکا واش اینڈ ویئر سوٹنگ',
    category: 'wash-wear',
    fabric: 'Poly-Viscose Microfiber Blend',
    cut: '4.5 Meters (Arz: 54 inch)',
    price: 3200,
    originalPrice: 4200,
    colors: ['#3E2723', '#212121', '#37474F', '#4E342E'],
    rating: 4.8,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
    description: 'Rich dark mocha shade with micro-textured diagonal weave. Easy iron, zero color fading, perfect for formal daily wear.',
    inStock: true
  },
  {
    id: 'charcoal-textured-karandi',
    name: 'Raw Handloom Slub Karandi Fabric',
    urduName: 'ہینڈلوم سلب کرنڈی فیبرک',
    category: 'karandi',
    fabric: 'Pure Cotton Slub Karandi',
    cut: '4.5 Meters Heavy Density',
    price: 4800,
    originalPrice: 6200,
    colors: ['#263238', '#37474F', '#455A64', '#5D4037'],
    rating: 4.9,
    reviewsCount: 65,
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80',
    description: 'Traditional Pakistani cross-stitch textured Karandi providing refined winter warmth with an understated rustic drape.',
    inStock: true
  }
];

export const MENS_SHAWLS = [
  {
    id: 'royal-kashmiri-white-shawl',
    name: 'Pure Pashmina Wool White Shawl',
    price: 6800,
    originalPrice: 8500,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
    desc: 'Handcrafted woven pashmina wool with embroidered four-side border'
  },
  {
    id: 'charcoal-jacquard-shawl',
    name: 'Charcoal Jacquard Border Shawl',
    price: 5400,
    originalPrice: 6900,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
    desc: 'Dense warm wool blend with subtle Kashmiri paisley edge'
  }
];

export const MENS_WAISTCOATS = [
  {
    id: 'golden-fawn-waistcoat',
    name: 'Raw Silk Golden Fawn Waistcoat',
    price: 5500,
    originalPrice: 7000,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
    desc: 'Tailored mandarin collar with brass metallic crest buttons'
  },
  {
    id: 'charcoal-wool-waistcoat',
    name: 'Textured Tweed Charcoal Waistcoat',
    price: 4900,
    originalPrice: 6400,
    image: 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?auto=format&fit=crop&w=800&q=80',
    desc: 'Structured formal cut over Shalwar Kameez for winter occasions'
  }
];

export const MENS_CAPS = [
  {
    id: 'karakuli-classic-brown',
    name: 'Astrakhan Karakuli Cap (Chocolate Brown)',
    price: 3200,
    color: 'Brown'
  },
  {
    id: 'karakuli-slate-grey',
    name: 'Executive Karakul Cap (Slate Grey)',
    price: 3200,
    color: 'Grey'
  },
  {
    id: 'karakuli-jet-black',
    name: 'Classic Jinnah Cap (Midnight Black)',
    price: 3400,
    color: 'Black'
  },
  {
    id: 'karakuli-snow-white',
    name: 'Woolen Prayer Cap (Ivory Cream)',
    price: 2600,
    color: 'Ivory'
  }
];

export const MENS_FRAGRANCES = [
  {
    id: 'oud-al-malik',
    name: 'Oud Al Malik (Royal Dehn Al Oud)',
    notes: 'Cambodian Agarwood, Amber, Taif Rose',
    price: 4200,
    size: '50ml EDP'
  },
  {
    id: 'white-musk-kastoori',
    name: 'Kastoori White Musk',
    notes: 'Powdery White Musk, Sandalwood, Jasmine',
    price: 3600,
    size: '50ml EDP'
  },
  {
    id: 'amber-sultan',
    name: 'Sultan Warm Amber & Saffron',
    notes: 'Smoky Amber, Persian Saffron, Cedar',
    price: 4500,
    size: '50ml EDP'
  },
  {
    id: 'vetiver-pakistan',
    name: 'Pure Khus & Vetiver',
    notes: 'Earthy Vetiver, Bergamot, Patchouli',
    price: 3400,
    size: '50ml EDP'
  }
];
