import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'phone-3',
    name: 'Phone (3)',
    price: 699,
    category: 'Phone',
    description: 'The definitive transparent smartphone experience. featuring a dual-sensor camera system and the unique Glyph Interface.',
    features: ['Qualcomm Snapdragon 8+ Gen 1', '50MP Dual Camera', 'OLED Display (120Hz)', 'Glyph Interface'],
    image: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=800&auto=format&fit=crop',
    color: 'White'
  },
  {
    id: 'ear-a',
    name: 'Ear (a)',
    price: 99,
    category: 'Audio',
    description: 'Everything you need, nothing you don\'t. High-resolution audio in a compact, transparent design.',
    features: ['Active Noise Cancellation', '29 Hours Playback', 'Clear Voice Technology', 'Powerful 11.6mm Drivers'],
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800&auto=format&fit=crop',
    color: 'White'
  },
  {
    id: 'watch-pro',
    name: 'Watch Pro',
    price: 199,
    category: 'Wearables',
    description: 'A minimalist masterpiece. tracking your health and notifications with a stunning dot-matrix display.',
    features: ['1.96" AMOLED Display', 'GPS Support', '13 Days Battery', 'Heart Rate & SPO2 Tracking'],
    image: 'https://images.unsplash.com/photo-1544117518-2b462fef5ebf?q=80&w=800&auto=format&fit=crop',
    color: 'Black'
  },
  {
    id: 'cable-1',
    name: 'CABLE (1)',
    price: 25,
    category: 'Accessories',
    description: 'The fastest path to power, designed with transparency in mind.',
    features: ['100W PD Support', 'Transparent Connectors', '1m Length', 'Braided Durability'],
    image: 'https://images.unsplash.com/photo-1589939705384-5185138a04b9?q=80&w=800&auto=format&fit=crop',
    color: 'White'
  },
  {
    id: 'm-tee-01',
    name: 'OVAL TEE (01)',
    price: 45,
    category: 'Clothing',
    description: 'Heavyweight organic cotton. Oversized fit with dot-matrix logo detail. Minimalist essential for everyday use.',
    features: ['300 GSM Organic Cotton', 'Screen Printed Graphics', 'Reinforced Neckline', 'Dropped Shoulders'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop',
    color: 'White'
  },
  {
    id: 'm-hoodie-01',
    name: 'OVAL HOODIE (01)',
    price: 85,
    category: 'Clothing',
    description: 'Premium fleece hoodie. Thermal regulation meets high-tech minimalist design lines.',
    features: ['Brushed Interior', 'Hidden Pockets', 'Tonal Embroidery', 'Precision Stitching'],
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop',
    color: 'Black'
  },
  {
    id: 'leather-j-01',
    name: 'LT (01) JACKET',
    price: 299,
    category: 'Leather',
    description: 'Handcrafted sheepskin leather jacket. A fusion of traditional craftsmanship and technical silhouettes.',
    features: ['Premium Sheepskin', 'YKK Metal Zippers', 'Treated Matte Finish', 'Custom Satin Lining'],
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop',
    color: 'Black'
  },
  {
    id: 'leather-b-01',
    name: 'LT (01) TOTE',
    price: 145,
    category: 'Leather',
    description: 'Structural leather tote bag. Designed for the modern professional with dedicated tech compartments.',
    features: ['Full Grain Leather', '16" Laptop Sleeve', 'Modular Internal Pockets', 'Stain Resistant Coating'],
    image: 'https://images.unsplash.com/photo-1544816153-12ad5d714401?q=80&w=800&auto=format&fit=crop',
    color: 'Black'
  },
  {
    id: 'leather-j-02',
    name: 'LT (02) BIKER',
    price: 345,
    category: 'Leather',
    description: 'A modern take on the classic leather biker jacket. Featuring asymmetric technical zippers and reinforced protective paneling.',
    features: ['Vegetable Tanned Leather', 'Silver Hardware', 'Quilted Shoulder Detail', 'Adjustable Waist Tabs'],
    image: 'https://images.unsplash.com/photo-1520975954732-35dd22299614?q=80&w=800&auto=format&fit=crop',
    color: 'Black'
  },
  {
    id: 'leather-c-01',
    name: 'BANO TECH TRENCH',
    price: 399,
    category: 'Leather',
    description: 'Long-form structural coat designed for maximum coverage without sacrificing silhouette. A signature Bano-inspired piece.',
    features: ['Hand-dyed Lambskin', 'Epaulette Detail', 'Removable Belt', 'Water-resistant Treatment'],
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800&auto=format&fit=crop',
    color: 'Black'
  },
  {
    id: 'vest-01',
    name: 'UTILITY VEST (01)',
    price: 125,
    category: 'Clothing',
    description: 'Modular utility vest with multiple tech-pockets. Designed for the urban explorer needing quick access to devices.',
    features: ['Ripstop Nylon Panels', 'D-Ring Attachments', 'Breathable Mesh Lining', 'Reinforced Pockets'],
    image: 'https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?q=80&w=800&auto=format&fit=crop',
    color: 'White'
  },
  {
    id: 'knit-01',
    name: 'ESSENTIAL KNIT (01)',
    price: 89,
    category: 'Clothing',
    description: 'Sustainable wool blend sweater with a unique dot-knit pattern reflecting our digital product language.',
    features: ['Merino Wool Blend', 'Antimicrobial Finish', 'Seamless Construction', 'Relaxed Fit'],
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop',
    color: 'White'
  },
  {
    id: 'f-dress-01',
    name: 'FESTIVAL SILK (01)',
    price: 185,
    category: 'Dresses',
    description: 'Ethereal silk dress designed for the modern festival experience. Lightweight, breathable, and unmistakably bold.',
    features: ['100% Raw Silk', 'Asymmetric Hem', 'Hand-dyed Details', 'Minimalist Silhouette'],
    image: 'https://images.unsplash.com/photo-1515377666659-dc1fedf2662c?q=80&w=800&auto=format&fit=crop',
    color: 'White'
  },
  {
    id: 'f-dress-02',
    name: 'DARK RITUAL DRESS',
    price: 210,
    category: 'Dresses',
    description: 'A structural midnight black dress featuring technical pleats and hidden utility elements.',
    features: ['Technical Crepe Fabric', 'Laser-cut Edges', 'Modular Length', 'Moisture Wicking'],
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop',
    color: 'Black'
  },
  {
    id: 'f-dress-03',
    name: 'GOSSAMER MAXI',
    price: 155,
    category: 'Dresses',
    description: 'Semi-transparent maxi dress reflecting our core design philosophy of structural honesty.',
    features: ['Sheer Mesh Panels', 'Reinforced Seams', 'Adjustable Straps', 'Featherweight'],
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800&auto=format&fit=crop',
    color: 'White'
  },
  {
    id: 'jewelry-01',
    name: 'DOT MATRIX RING',
    price: 120,
    category: 'Jewelry',
    description: 'Precision milled titanium ring featuring a signature dot-matrix pattern. Industrial elegance at its peak.',
    features: ['Grade 5 Titanium', 'Anodized Finish', 'Lightweight', 'Signature Engraving'],
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop',
    color: 'Black'
  },
  {
    id: 'jewelry-02',
    name: 'ORBIT PENDANT',
    price: 145,
    category: 'Jewelry',
    description: 'A minimalist circular pendant inspired by celestial mechanics and technical blueprints.',
    features: ['Sterling Silver', 'Adjustable Chain', 'Satin Finish', 'Hand-polished'],
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb0ce33e?q=80&w=800&auto=format&fit=crop',
    color: 'White'
  },
  {
    id: 'jewelry-03',
    name: 'TITANIUM LINK (01)',
    price: 320,
    category: 'Jewelry',
    description: 'A heavyweight modular bracelet crafted from aerospace-grade titanium. Features a unique industrial clasp mechanism.',
    features: ['Aerospace Titanium', 'Modular Links', 'Hypoallergenic', 'Hand-finished'],
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop',
    color: 'White'
  },
  {
    id: 'jewelry-04',
    name: 'CORE STUDS',
    price: 85,
    category: 'Jewelry',
    description: 'Minimalist circular ear studs featuring a deep matte black finish. The essential finishing touch for any technical look.',
    features: ['316L Stainless Steel', 'Matte Finish', 'Secure Screw Back', '3mm Diameter'],
    image: 'https://images.unsplash.com/photo-1535633302704-5043dd58576e?q=80&w=800&auto=format&fit=crop',
    color: 'Black'
  },
  {
    id: 'acc-fest-01',
    name: 'FESTIVAL TECH-PACK',
    price: 65,
    category: 'Accessories',
    description: 'Compact chest rig designed for high-density festival environments. Keeps your tech safe and accessible.',
    features: ['3M Reflective Detail', 'Water-resistant', 'Internal Organizer', 'Quick-release Buckles'],
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop',
    color: 'Black'
  }
];
