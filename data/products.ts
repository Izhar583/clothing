import { Product } from '@/types';

export const PAKISTANI_CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Bahawalpur',
  'Sargodha',
  'Abbottabad',
  'Sahiwal',
  'Sukkur',
  'Larkana',
  'Sheikhupura',
  'Jhelum',
  'Mardan'
];

export const PRODUCTS: Product[] = [
  {
    id: 'mustard-festive-set',
    name: 'Embroidered Mustard Festive Set',
    urduName: 'زعفرانی فیسٹیو سیٹ',
    category: 'women-festive',
    pieces: '3-Piece',
    fabric: 'Chiffon & Organza',
    price: 3499,
    originalPrice: 4999,
    rating: 4.9,
    reviewsCount: 128,
    isNewArrival: true,
    isBestSeller: true,
    color: 'Radiant Mustard Gold',
    featuredImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A luminous festive 3-piece unstitched ensemble featuring heavy resham thread and mirror-work neckline embroidery on fine organza lawn with crinkle gold-dusted chiffon dupatta.',
    specifications: {
      shirt: '3.0 Meters Heavy Embroidered Chiffon Lawn Front & Sleeves',
      dupatta: '2.5 Meters Four-side Laser Cut Organza Dupatta',
      trouser: '2.5 Meters Solid Dyed Cambric Silk Trouser',
      embroidery: 'Hand-crafted mirrorwork neckline + hem lace',
      fabricFeel: 'Lightweight, opulent drape with subtle sheen'
    },
    careInstructions: [
      'Dry clean recommended to protect delicate mirror work',
      'Steam iron on reverse side on low-medium setting',
      'Store in cotton bag away from direct sunlight'
    ],
    stock: 22
  },
  {
    id: 'floral-blush-lawn',
    name: 'Floral Meadow Chiffon Lawn 3-Piece',
    urduName: 'فلورل پنک شفون لان',
    category: 'women-lawn',
    pieces: '3-Piece',
    fabric: 'Premium Lawn',
    price: 2999,
    originalPrice: 4299,
    rating: 4.8,
    reviewsCount: 94,
    isNewArrival: true,
    color: 'Blush Rose & Pastel Coral',
    featuredImage: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Refreshing summer aesthetic with soft blooming florals printed on 80/80 luxury combed lawn paired with a feather-light printed chiffon dupatta.',
    specifications: {
      shirt: '3.0 Meters Digital Printed Combed Lawn',
      dupatta: '2.5 Meters High-twist Printed Chiffon Dupatta',
      trouser: '2.5 Meters Pure Dyed Cotton Cambric Trouser',
      fabricFeel: 'Ultra-soft, breathable, feather-light summer texture'
    },
    careInstructions: [
      'Soak 30 mins in salt water before giving to Darzi',
      'Wash colored garments separately',
      'Dry in shade'
    ],
    stock: 35
  },
  {
    id: 'designer-wine-chiffon',
    name: 'Imperial Plum Embroidered Chiffon',
    urduName: 'امپیریل پلم ایمبرائیڈرڈ شیفون',
    category: 'women-festive',
    pieces: '3-Piece',
    fabric: 'Chiffon & Organza',
    price: 4299,
    originalPrice: 6499,
    rating: 4.9,
    reviewsCount: 76,
    isBestSeller: true,
    color: 'Deep Royal Wine & Gold',
    featuredImage: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A stately formal 3-piece suit in deep plum tone with antique gold tilla and zardozi needlework. Paired with an intricately embroidered border chiffon dupatta.',
    specifications: {
      shirt: '3.25 Meters Crinkle Pure Chiffon Front, Back & Sleeves',
      dupatta: '2.5 Meters Ready Four-Sided Embroidered Border Chiffon',
      trouser: '2.5 Meters Dyed Raw Silk Fabric with Organza Patch',
      embroidery: 'Tilla, Sequins, and Thread Needlework on Neck & Borders',
      fabricFeel: 'Fluid festive drape, soft against skin'
    },
    careInstructions: [
      'Dry clean only',
      'Do not apply perfume directly on metallic tilla thread',
      'Iron on silk setting'
    ],
    stock: 14
  },
  {
    id: 'emerald-anarkali-suit',
    name: 'Emerald Noor Embroidered Kalidar Cut',
    urduName: 'زمرد نور ایمبرائیڈرڈ کلیدار',
    category: 'women-festive',
    pieces: '3-Piece',
    fabric: 'Chiffon & Organza',
    price: 4799,
    originalPrice: 6499,
    rating: 5.0,
    reviewsCount: 112,
    isNewArrival: true,
    isBestSeller: true,
    color: 'Forest Olive & Antique Gold',
    featuredImage: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An expansive 4.0m unstitched kalidar flared shirt fabric featuring intricate kora dabka inspired thread embroidery on fine jacquard organza with dyed cotton silk inner slip included.',
    specifications: {
      shirt: '4.0 Meters Extended Cut for Flared Kalidar Frock / Maxi Style',
      dupatta: '2.5 Meters Woven Zari Jacquard Border Dupatta',
      trouser: '2.5 Meters Dyed Silk Cambric Trouser with Embroidered Motif',
      embroidery: 'Heavy Neckline, Bodice & 12 Kali Flare Embroidery Patches',
      fabricFeel: 'Structured festive luxury with luminous sheen'
    },
    careInstructions: [
      'Dry clean only',
      'Steam iron only'
    ],
    stock: 19
  },
  {
    id: 'men-royal-boski-suit',
    name: 'Royal Boski Chinese Silk Finish (Men 4.5m)',
    urduName: 'شاہی بوسکی فنش مردانہ سوٹ',
    category: 'men-unstitched',
    pieces: '4.5m Men Unstitched',
    fabric: 'Egyptian Cotton & Boski',
    price: 3850,
    originalPrice: 4999,
    rating: 5.0,
    reviewsCount: 184,
    isBestSeller: true,
    color: 'Natural Cream (Classic Boski)',
    featuredImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Authentic 6-pound weight equivalent synthetic Chinese Boski. Exceptional liquid fall, wrinkle-free texture, and cool handfeel tailored for Pakistani men’s Shalwar Kameez.',
    specifications: {
      shirt: '4.5 Meters Continuous Cut for Full Shalwar Kameez',
      trouser: 'Ample fabric for up to 6ft 3in height with cuffs & collar',
      fabricFeel: 'Heavy liquid drape, silk-smooth touch, zero iron creasing'
    },
    careInstructions: [
      'Gentle machine or hand wash',
      'No starch (kalaf) needed for this fabric',
      'Low to medium heat iron'
    ],
    stock: 45
  },
  {
    id: 'men-giza-egyptian-latha',
    name: 'Super Fine Egyptian Giza Cotton Latha (Men 4.5m)',
    urduName: 'مصری گزہ کاٹن لٹھا',
    category: 'men-unstitched',
    pieces: '4.5m Men Unstitched',
    fabric: 'Egyptian Cotton & Boski',
    price: 4499,
    originalPrice: 5999,
    rating: 4.9,
    reviewsCount: 92,
    color: 'Snow White (Classic Latha)',
    featuredImage: 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?auto=format&fit=crop&w=800&q=80'
    ],
    description: '100% long-staple Egyptian Giza cotton with crisp natural finish that holds stiff traditional starch (Kalaf) for a sharp, authoritative gentleman look.',
    specifications: {
      shirt: '4.5 Meters Full Shalwar Kameez Cut (56-inch Arz)',
      fabricFeel: 'Crisp, structured, 100% natural breathable cotton'
    },
    careInstructions: [
      'Pre-soak in cold water for 4 hours before Darzi cutting',
      'Can be starched (kalaf) as desired',
      'High temperature steam press'
    ],
    stock: 28
  },
  {
    id: 'zafran-khaddar-winter',
    name: 'Zafran Shawl Pure Cotton Khaddar 3-Piece',
    urduName: 'زعفران شال پیور کھدر',
    category: 'women-winter',
    pieces: '3-Piece',
    fabric: 'Pure Khaddar',
    price: 3699,
    originalPrice: 4899,
    rating: 4.9,
    reviewsCount: 88,
    color: 'Ochre Amber & Rust',
    featuredImage: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Authentic textured handloom slub cotton khaddar paired with a warm acrylic jacquard shawl featuring Kashmiri needlework border designs.',
    specifications: {
      shirt: '3.0 Meters Heavy Count Pure Slub Khaddar Printed',
      dupatta: '2.5 Meters Cozy Acrylic Pashmina Jacquard Shawl',
      trouser: '2.5 Meters Solid Dyed Khaddar Trouser',
      fabricFeel: 'Dense, natural warmth, rich rustic Pakistani texture'
    },
    careInstructions: [
      'Gentle hand wash in cold water',
      'Do not wring; lay flat to dry in shade',
      'Steam iron for best finish'
    ],
    stock: 20
  },
  {
    id: 'rang-baagh-2pc',
    name: 'Rang Baagh Digital Lawn 2-Piece (Shirt + Dupatta)',
    urduName: 'رنگ باغ ڈیجیٹل لان ٹو پیس',
    category: 'women-daily',
    pieces: '2-Piece',
    fabric: 'Premium Lawn',
    price: 2499,
    originalPrice: 3299,
    rating: 4.7,
    reviewsCount: 65,
    color: 'Crimson & Navy Indigo',
    featuredImage: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Vibrant and versatile 2-piece unstitched printed lawn suit designed for daily wear, college, and casual outings.',
    specifications: {
      shirt: '3.0 Meters All-over Digital Printed Fine Lawn',
      dupatta: '2.5 Meters Matching Printed Lawn Voile Dupatta',
      trouser: 'Pairs effortlessly with black or white solid trousers',
      fabricFeel: '100% fine cotton lawn, lightweight and breezy'
    },
    careInstructions: [
      'Machine wash gentle cycle with mild detergent',
      'Medium hot iron'
    ],
    stock: 40
  }
];

export const CATEGORIES_LIST = [
  {
    id: 'women-festive',
    title: 'Festive Wear',
    subtitle: 'Celebrate in Style',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'women-lawn',
    title: 'Summer Lawn',
    subtitle: 'Grace in Every Thread',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'women-daily',
    title: 'Daily 2-Piece',
    subtitle: 'Chic & Comfortable',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'men-unstitched',
    title: "Men's Eastern",
    subtitle: 'Everyday to Regal',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80'
  }
];

export const TAILORING_GUIDE = [
  {
    title: 'Standard Pakistani Suit Yardage',
    details: 'Unstitched 3-piece suits come with 3.0m for Kameez/Shirt (ample for long straight shirts, A-line or kalidar kurti), 2.5m for Dupatta, and 2.5m for Trouser/Shalwar.'
  },
  {
    title: 'Pre-Stitching Shrinkage (Shrink / Terai)',
    details: 'Always soak 100% cotton lawn, latha, and khaddar in normal water for 30-45 minutes before giving it to your tailor (Darzi). This prevents suit fitting shrinkage after stitching.'
  },
  {
    title: 'Men’s 4.5 Meter Standard Cut',
    details: 'Our men’s unstitched fabric provides a full 4.5 meter cut in 54-56 inch big width (Arz), easily accommodating regular to tall sizes (up to 6ft 3in) with cuffs, sherwani collar, and broad ghair shalwar.'
  },
  {
    title: 'Organza & Lace Placement',
    details: 'Embroidery patches come with laser-cut borders. Your darzi can easily appliqué them onto daman, sleeves, and neckline using zigzag stitching.'
  }
];
