import { Product } from './types';

// ==============================================================================
// 🛠️ ডাটা এন্ট্রি গাইডলাইন (Data Entry Guidelines)
// 
// আপনি যখন এই কোডটিকে HTML এ কনভার্ট করবেন, তখন নিচের প্রতিটি {...} ব্লক 
// হবে একটি করে HTML কার্ড।
//
// নতুন প্রোডাক্ট এড করার নিয়ম:
// ১. নিচের লিস্টে একটি নতুন অবজেক্ট {...} কপি করে পেস্ট করুন।
// ২. id: অনন্য হতে হবে (যেমন '10', '11', '12')।
// ৩. image: ছবির লিংক (Unsplash বা আপনার ফোল্ডারের লিংক)।
// ৪. category: অবশ্যই 'Winter', 'Summer', 'Boys', 'T-Shirts' বা 'Pants' হতে হবে।
// ==============================================================================

export const HERO_SLIDES = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop',
    title: 'Winter Collection 2025',
    subtitle: 'Stay warm, look cool.',
    cta: 'Shop Winter'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070&auto=format&fit=crop',
    title: 'New Trendy T-Shirts',
    subtitle: 'Daily casual wear for everyone.',
    cta: 'Shop Tees'
  }
];

export const PRODUCTS: Product[] = [
  // ==================== WINTER COLLECTION ====================
  {
    id: '1',
    title: 'Premium Denim Jacket',
    slug: 'premium-denim-jacket',
    price: 2500,
    originalPrice: 3200,
    category: 'Winter',
    image: 'https://images.unsplash.com/photo-1551028919-ac7fa7ea47da?q=80&w=800&auto=format&fit=crop',
    description: 'High-quality denim jacket perfect for winter evenings.',
    sizes: ['M', 'L', 'XL'],
    rating: 4.5,
    reviews: 120,
    isNew: true
  },
  {
    id: '7',
    title: 'Winter Puffer Jacket',
    slug: 'winter-puffer-jacket',
    price: 3500,
    originalPrice: 4200,
    category: 'Winter',
    image: 'https://images.unsplash.com/photo-1545593169-529716e427a9?q=80&w=800&auto=format&fit=crop',
    description: 'Heavy duty puffer jacket to keep you warm in extreme cold.',
    sizes: ['M', 'L', 'XL', 'XXL'],
    rating: 4.9,
    reviews: 65,
    isNew: true
  },
  {
    id: '8',
    title: 'Knitted Wool Sweater',
    slug: 'knitted-wool-sweater',
    price: 1800,
    category: 'Winter',
    image: 'https://images.unsplash.com/photo-1621072156002-e2982c77b6ae?q=80&w=800&auto=format&fit=crop',
    description: 'Hand-knitted style wool sweater for a classic winter look.',
    sizes: ['S', 'M', 'L'],
    rating: 4.2,
    reviews: 34
  },
  {
    id: '9',
    title: 'Stylish Windbreaker',
    slug: 'stylish-windbreaker',
    price: 2200,
    originalPrice: 2500,
    category: 'Winter',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop',
    description: 'Lightweight but warm windbreaker jacket for breezy days.',
    sizes: ['M', 'L', 'XL'],
    rating: 4.6,
    reviews: 88
  },

  // ==================== T-SHIRTS COLLECTION ====================
  {
    id: '2',
    title: 'Classic White Tee',
    slug: 'classic-white-tee',
    price: 450,
    category: 'T-Shirt',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop',
    description: '100% Cotton breathable fabric. A staple for every wardrobe.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.8,
    reviews: 85
  },
  {
    id: '6',
    title: 'Cotton Polo Shirt',
    slug: 'cotton-polo-shirt',
    price: 850,
    originalPrice: 1000,
    category: 'T-Shirt',
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=800&auto=format&fit=crop',
    description: 'Smart casual polo shirt available in multiple colors.',
    sizes: ['M', 'L', 'XL'],
    rating: 4.4,
    reviews: 90
  },
  {
    id: '10',
    title: 'Oversized Streetwear Tee',
    slug: 'oversized-streetwear-tee',
    price: 750,
    category: 'T-Shirt',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop',
    description: 'Trendy oversized black t-shirt for a modern street look.',
    sizes: ['M', 'L', 'XL'],
    rating: 4.7,
    reviews: 45
  },
  {
    id: '11',
    title: 'Striped Henly Shirt',
    slug: 'striped-henly-shirt',
    price: 650,
    originalPrice: 800,
    category: 'T-Shirt',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop',
    description: 'Comfortable henley shirt with stripes. Perfect for casual outings.',
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.3,
    reviews: 22
  },

  // ==================== BOYS COLLECTION ====================
  {
    id: '3',
    title: 'Boys Graphic Hoodie',
    slug: 'boys-graphic-hoodie',
    price: 1200,
    originalPrice: 1500,
    category: 'Boys',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
    description: 'Fun and vibrant hoodie for boys. Soft fleece lining for extra comfort.',
    sizes: ['4Y', '6Y', '8Y', '10Y'],
    rating: 4.7,
    reviews: 42
  },
  {
    id: '12',
    title: 'Kids Denim Jeans',
    slug: 'kids-denim-jeans',
    price: 950,
    category: 'Boys',
    image: 'https://images.unsplash.com/photo-1519238809107-748f5433e42e?q=80&w=800&auto=format&fit=crop',
    description: 'Durable and stylish denim jeans for active boys.',
    sizes: ['4Y', '6Y', '8Y', '10Y', '12Y'],
    rating: 4.5,
    reviews: 15
  },
  {
    id: '13',
    title: 'Boys Polo Set',
    slug: 'boys-polo-set',
    price: 1050,
    originalPrice: 1300,
    category: 'Boys',
    image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=800&auto=format&fit=crop',
    description: 'Smart polo shirt and shorts set for summer days.',
    sizes: ['2Y', '4Y', '6Y'],
    rating: 4.8,
    reviews: 30,
    isNew: true
  },

  // ==================== SUMMER COLLECTION ====================
  {
    id: '4',
    title: 'Summer Floral Dress',
    slug: 'summer-floral-dress',
    price: 1800,
    category: 'Summer',
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800&auto=format&fit=crop',
    description: 'Lightweight summer dress with elegant floral patterns.',
    sizes: ['S', 'M', 'L'],
    rating: 4.6,
    reviews: 200,
    isNew: true
  },
  {
    id: '14',
    title: 'Premium Linen Shirt',
    slug: 'premium-linen-shirt',
    price: 1450,
    category: 'Summer',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=800&auto=format&fit=crop',
    description: '100% Organic Linen shirt. Breathable and cool for hot weather.',
    sizes: ['M', 'L', 'XL'],
    rating: 4.8,
    reviews: 55
  },
  {
    id: '15',
    title: 'Beach Printed Shirt',
    slug: 'beach-printed-shirt',
    price: 990,
    originalPrice: 1200,
    category: 'Summer',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop',
    description: 'Fun printed half-sleeve shirt for vacations and beach trips.',
    sizes: ['M', 'L', 'XL'],
    rating: 4.4,
    reviews: 40
  },

  // ==================== PANTS COLLECTION ====================
  {
    id: '5',
    title: 'Urban Cargo Pants',
    slug: 'urban-cargo-pants',
    price: 1650,
    category: 'Pants',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop',
    description: 'Functional and stylish cargo pants with multiple pockets.',
    sizes: ['30', '32', '34', '36'],
    rating: 4.3,
    reviews: 56
  },
  {
    id: '16',
    title: 'Slim Fit Chinos',
    slug: 'slim-fit-chinos',
    price: 1350,
    category: 'Pants',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=800&auto=format&fit=crop',
    description: 'Classic olive green chinos. Versatile for office or casual wear.',
    sizes: ['30', '32', '34', '36', '38'],
    rating: 4.6,
    reviews: 80
  },
  {
    id: '17',
    title: 'Formal Grey Trousers',
    slug: 'formal-grey-trousers',
    price: 1800,
    originalPrice: 2200,
    category: 'Pants',
    image: 'https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?q=80&w=800&auto=format&fit=crop',
    description: 'Premium fabric formal trousers for professional look.',
    sizes: ['30', '32', '34', '36'],
    rating: 4.7,
    reviews: 25,
    isNew: true
  }
];

export const CATEGORIES = [
  { name: 'Winter', slug: 'winter' },
  { name: 'Summer', slug: 'summer' },
  { name: 'Boys', slug: 'boys' },
  { name: 'T-Shirts', slug: 't-shirts' },
  { name: 'Pants', slug: 'pants' },
];