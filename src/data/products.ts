export type Category = 'Shoes' | 'Clothing' | 'Bags' | 'Accessories';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number; // KSh
  compareAt?: number;
  sizes: string[];
  condition: 'Brand new' | 'Like new' | 'Thrifted gem';
  image: string;
  blurb: string;
  detail: string;
  badge?: string;
  bestSeller?: boolean;
  isNew?: boolean;
}

export const CATEGORIES: ('All' | Category)[] = ['All', 'Shoes', 'Clothing', 'Bags', 'Accessories'];
export const BRANDS = ['All brands', 'SHEIN', 'Prada', 'Zara', 'Mango', 'Mixed labels'];

export const money = (n: number) => 'KSh ' + n.toLocaleString('en-KE');

export const PRODUCTS: Product[] = [
  {
    id: 'blush-ribbon-heels',
    name: 'Blush Ribbon Heels',
    brand: 'SHEIN',
    category: 'Shoes',
    price: 3200,
    compareAt: 4800,
    sizes: ['37', '38', '39', '40'],
    condition: 'Brand new',
    image: 'images/heels-pink.jpg',
    blurb: 'Soft blush straps, a ribbon bow, and a heel you can actually dance in.',
    detail: 'Satin-finish straps with a delicate bow detail, cushioned sole and a walkable 6.5cm heel. Photographed exactly as shipped — what you see is what arrives, cleaned and checked by Nimo.',
    badge: 'New in',
    isNew: true,
    bestSeller: true,
  },
  {
    id: 'cloud-white-sneakers',
    name: 'Cloud White Sneakers',
    brand: 'Zara',
    category: 'Shoes',
    price: 2800,
    compareAt: 4200,
    sizes: ['36', '37', '38', '39', '40', '41'],
    condition: 'Like new',
    image: 'images/sneakers.jpg',
    blurb: 'The goes-with-everything sneaker. Minimal, clean, endlessly wearable.',
    detail: 'Crisp white faux-leather upper, padded collar and grippy sole. Lightly worn once — soles inspected, uppers cleaned and sanitised before listing.',
    bestSeller: true,
  },
  {
    id: 'rouge-bow-mules',
    name: 'Rouge Bow Mules',
    brand: 'SHEIN',
    category: 'Shoes',
    price: 2600,
    sizes: ['38', '39'],
    condition: 'Brand new',
    image: 'images/heels-red.jpg',
    blurb: 'A little bow, a lot of main-character energy.',
    detail: 'Pointed-toe mules with an oversized bow — the pair that finishes an outfit in one step. True to size; between sizes, size up.',
    badge: 'Only 2 left',
    isNew: true,
  },
  {
    id: 'strawberry-midi-dress',
    name: 'Hot Pink Midi Dress',
    brand: 'Mixed labels',
    category: 'Clothing',
    price: 2400,
    compareAt: 3600,
    sizes: ['S', 'M'],
    condition: 'Thrifted gem',
    image: 'images/dress-pink.jpg',
    blurb: 'The turn-heads pink dress — evenings out, handled.',
    detail: 'Figure-skimming midi in a joyful hot pink, with an off-shoulder neckline and a flattering drape. Hand-checked for flaws, gently washed and steamed. One of one — when it\'s gone, it\'s gone.',
    badge: 'One of one',
    bestSeller: true,
  },
  {
    id: 'paris-knit-cardigan',
    name: 'Paris Knit Cardigan',
    brand: 'Prada',
    category: 'Clothing',
    price: 8500,
    compareAt: 12500,
    sizes: ['S', 'M'],
    condition: 'Like new',
    image: 'images/knit.jpg',
    blurb: 'The forever cardigan — soft knit, pearl buttons, endless outfits.',
    detail: 'Authenticated in person by Nimo; receipt photos available on WhatsApp request. Soft-touch knit with pearl-effect buttons, worn open or buttoned. Runs slightly large — our studio tip: size down.',
    badge: 'Authenticated',
    bestSeller: true,
  },
  {
    id: 'denim-trucker-jacket',
    name: 'Denim Trucker Jacket',
    brand: 'Mango',
    category: 'Clothing',
    price: 2200,
    sizes: ['M', 'L'],
    condition: 'Thrifted gem',
    image: 'images/denim.jpg',
    blurb: 'Vintage-wash denim that layers over literally everything.',
    detail: 'Classic trucker cut in a lived-in wash, sturdy stitching intact. Washed, steamed and quality-checked. A forever layering piece.',
  },
  {
    id: 'signature-tote',
    name: 'Signature Tote',
    brand: 'Prada',
    category: 'Bags',
    price: 18500,
    compareAt: 24000,
    sizes: ['One size'],
    condition: 'Like new',
    image: 'images/bag.jpg',
    blurb: 'Structured, spacious, and quietly luxurious — the everyday icon.',
    detail: 'Verified authentic with supporting photos on request. Structured body, detachable pouch, clean interior. Dust bag included. Serious bags, serious care — this one is the real deal.',
    badge: 'Authenticated',
    bestSeller: true,
    isNew: true,
  },
  {
    id: 'blush-mini-bag',
    name: 'Blush Mini Bag',
    brand: 'SHEIN',
    category: 'Bags',
    price: 1500,
    compareAt: 2300,
    sizes: ['One size'],
    condition: 'Brand new',
    image: 'images/bag-pink.jpg',
    blurb: 'Small bag, big mood. Fits phone, lip combo and main-character confidence.',
    detail: 'Soft blush finish with gold-tone clasp and detachable chain strap — wear it shoulder or crossbody. Roomier than she looks.',
    isNew: true,
  },
  {
    id: 'retro-sunnies',
    name: 'Retro Sunglasses',
    brand: 'Mixed labels',
    category: 'Accessories',
    price: 900,
    sizes: ['One size'],
    condition: 'Brand new',
    image: 'images/sunglasses.jpg',
    blurb: 'Instant incognito. Instant outfit upgrade.',
    detail: 'UV400 lenses in a timeless retro frame. Cleaned, scratch-checked and shipped with a soft pouch.',
  },
  {
    id: 'pleat-midi-skirt',
    name: 'Pleat Midi Skirt',
    brand: 'Zara',
    category: 'Clothing',
    price: 1800,
    sizes: ['XS', 'S', 'M'],
    condition: 'Like new',
    image: 'images/skirt.jpg',
    blurb: 'That swish. You know the one.',
    detail: 'Flowy pleated midi in a crisp white tone with an elastic-back waistband. Moves beautifully, photographs like a dream.',
    isNew: true,
  },
  {
    id: 'satin-strap-sandals',
    name: 'Hot Pink Platform Mules',
    brand: 'SHEIN',
    category: 'Shoes',
    price: 2100,
    sizes: ['37', '38', '39'],
    condition: 'Brand new',
    image: 'images/sandals.jpg',
    blurb: 'Chunky pink platforms with all the confidence.',
    detail: 'Glossy hot-pink platform mules with a sturdy block heel — instant height, instant mood. Slip on and go; they go with everything from denim to party dresses.',
  },
  {
    id: 'weekend-booties',
    name: 'Weekend Booties',
    brand: 'Mango',
    category: 'Shoes',
    price: 3400,
    compareAt: 4900,
    sizes: ['38', '39', '40'],
    condition: 'Thrifted gem',
    image: 'images/boots.jpg',
    blurb: 'Cosy, confident, and ready for every plan this weekend brings.',
    detail: 'Soft-finish ankle booties with a sturdy sole and easy zip. Inspected pair by pair — no scuffs without a photo, no surprises at your door.',
    bestSeller: true,
  },
];

export const HERO_IMAGE = 'images/hero.jpg';
export const STORY_IMAGE = 'images/story.jpg';
export const CATEGORY_IMAGES: Record<string, string> = {
  Shoes: 'images/heels-pink.jpg',
  Clothing: 'images/dress-pink.jpg',
  Bags: 'images/bag.jpg',
  Accessories: 'images/sunglasses.jpg',
};
