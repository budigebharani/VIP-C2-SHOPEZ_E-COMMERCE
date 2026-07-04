import mongoose from 'mongoose';
import dotenv from 'dotenv';
import colors from 'colors';

// Import Models
import Category from './models/Category.js';
import Subcategory from './models/Subcategory.js';
import Product from './models/Product.js';

// Load Environment variables
dotenv.config();

// Seeder Data definition
const categoriesData = [
  { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=600&auto=format&fit=crop' },
  { name: 'Fashion', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=600&auto=format&fit=crop' },
  { name: 'Accessories', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop' },
  { name: 'Home Decor', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=600&auto=format&fit=crop' }
];

const subcategoriesData = [
  // Electronics
  { name: 'Laptops', categoryName: 'Electronics' },
  { name: 'Audio', categoryName: 'Electronics' },
  // Fashion
  { name: 'Apparel', categoryName: 'Fashion' },
  { name: 'Footwear', categoryName: 'Fashion' },
  // Accessories
  { name: 'Watches', categoryName: 'Accessories' },
  { name: 'Bags', categoryName: 'Accessories' },
  // Home Decor
  { name: 'Furniture', categoryName: 'Home Decor' },
  { name: 'Lighting', categoryName: 'Home Decor' }
];

const productsData = [
  // --- ELECTRONICS (10 items) ---
  {
    name: 'Vortex Pro 16" Laptop',
    description: 'Intel i9, 32GB RAM, 1TB SSD, RTX 4070. Optimized for software developers and creative editors.',
    price: 1899.99,
    discountPrice: 1699.99,
    brand: 'Vortex',
    stock: 12,
    ratings: 4.8,
    numReviews: 45,
    categoryName: 'Electronics',
    subcategoryName: 'Laptops',
    imageUrl: 'https://images.unsplash.com/photo-1496181130204-7552cc14ac1b?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'AeroBook Thin & Light',
    description: '14" Display, 16GB RAM, 512GB SSD, Intel Ultra 7. Sleek aluminum finish and all-day battery life.',
    price: 999.99,
    discountPrice: 899.99,
    brand: 'Vortex',
    stock: 20,
    ratings: 4.6,
    numReviews: 28,
    categoryName: 'Electronics',
    subcategoryName: 'Laptops',
    imageUrl: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'SonicWave Wireless Headphones',
    description: 'Active Noise Cancelling (ANC), 40h battery, high-fidelity sound, memory foam ear cups.',
    price: 299.99,
    discountPrice: 249.99,
    brand: 'SonicWave',
    stock: 35,
    ratings: 4.7,
    numReviews: 124,
    categoryName: 'Electronics',
    subcategoryName: 'Audio',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'PureAudio Earbuds Pro',
    description: 'True Wireless Stereo, IPX7 waterproof, deep bass, dynamic noise isolation.',
    price: 149.99,
    discountPrice: 119.99,
    brand: 'SonicWave',
    stock: 50,
    ratings: 4.5,
    numReviews: 86,
    categoryName: 'Electronics',
    subcategoryName: 'Audio',
    imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'OmniCast Bluetooth Speaker',
    description: '360 degree surround sound, waterproof, Bluetooth 5.2, custom LED light sync.',
    price: 89.99,
    discountPrice: 74.99,
    brand: 'SonicWave',
    stock: 40,
    ratings: 4.4,
    numReviews: 53,
    categoryName: 'Electronics',
    subcategoryName: 'Audio',
    imageUrl: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Infinity Gaming Keyboard',
    description: 'Mechanical switches, customizable RGB, anti-ghosting keys, magnetic wrist rest.',
    price: 129.99,
    discountPrice: null,
    brand: 'Vortex',
    stock: 15,
    ratings: 4.6,
    numReviews: 32,
    categoryName: 'Electronics',
    subcategoryName: 'Laptops',
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Precision Wireless Mouse',
    description: 'Ergonomic mouse, adjustable 16000 DPI, silent click keys, rechargeable battery.',
    price: 69.99,
    discountPrice: 59.99,
    brand: 'Vortex',
    stock: 60,
    ratings: 4.5,
    numReviews: 41,
    categoryName: 'Electronics',
    subcategoryName: 'Laptops',
    imageUrl: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'UltraWide 34" Curved Monitor',
    description: '144Hz refresh rate, 1ms response, WQHD display, HDR 400 support.',
    price: 499.99,
    discountPrice: 449.99,
    brand: 'Vortex',
    stock: 8,
    ratings: 4.8,
    numReviews: 19,
    categoryName: 'Electronics',
    subcategoryName: 'Laptops',
    imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'StreamStar USB Microphone',
    description: 'Cardioid studio condenser microphone, mute button, gain control. Perfect for streaming.',
    price: 119.99,
    discountPrice: null,
    brand: 'SonicWave',
    stock: 18,
    ratings: 4.4,
    numReviews: 23,
    categoryName: 'Electronics',
    subcategoryName: 'Audio',
    imageUrl: 'https://images.unsplash.com/photo-1590608897129-79da98d15969?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'AeroPad Pro 11" Tablet',
    description: 'Octa-core processor, 8GB RAM, 256GB storage, high-resolution screen with stylus support.',
    price: 349.99,
    discountPrice: 319.99,
    brand: 'Vortex',
    stock: 25,
    ratings: 4.5,
    numReviews: 30,
    categoryName: 'Electronics',
    subcategoryName: 'Laptops',
    imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=600&auto=format&fit=crop'
  },

  // --- FASHION (10 items) ---
  {
    name: 'UrbanStride Leather Sneakers',
    description: 'Handcrafted leather sneakers, comfortable memory foam insoles, rubber grip sole.',
    price: 120.00,
    discountPrice: 99.00,
    brand: 'UrbanStride',
    stock: 45,
    ratings: 4.7,
    numReviews: 87,
    categoryName: 'Fashion',
    subcategoryName: 'Footwear',
    imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'All-Weather Waterproof Boots',
    description: 'Tough leather boots, waterproof lining, rust-proof hardware, shock absorbing outsoles.',
    price: 175.00,
    discountPrice: 149.99,
    brand: 'UrbanStride',
    stock: 15,
    ratings: 4.6,
    numReviews: 33,
    categoryName: 'Fashion',
    subcategoryName: 'Footwear',
    imageUrl: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Organic Cotton Classic Tee',
    description: '100% organic cotton, breathable fit, durable double stitching, crewneck detail.',
    price: 25.00,
    discountPrice: 19.99,
    brand: 'Loom & Thread',
    stock: 120,
    ratings: 4.4,
    numReviews: 95,
    categoryName: 'Fashion',
    subcategoryName: 'Apparel',
    imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Premium Slim Fit Denim Jeans',
    description: 'Stretch cotton denim, standard 5-pocket design, slim silhouette, zip fly.',
    price: 65.00,
    discountPrice: 55.00,
    brand: 'Loom & Thread',
    stock: 80,
    ratings: 4.5,
    numReviews: 64,
    categoryName: 'Fashion',
    subcategoryName: 'Apparel',
    imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Windbreaker Hooded Jacket',
    description: 'Water resistant shell, mesh ventilation layers, adjustable cuffs, zip pockets.',
    price: 85.00,
    discountPrice: null,
    brand: 'Loom & Thread',
    stock: 30,
    ratings: 4.3,
    numReviews: 12,
    categoryName: 'Fashion',
    subcategoryName: 'Apparel',
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Summer Knit Wrap Dress',
    description: 'Lightweight flowy dress, custom side tie wrapping, midi length, stylish V-neck.',
    price: 75.00,
    discountPrice: 59.99,
    brand: 'Loom & Thread',
    stock: 25,
    ratings: 4.6,
    numReviews: 18,
    categoryName: 'Fashion',
    subcategoryName: 'Apparel',
    imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Athletic Lightweight Socks (5-Pack)',
    description: 'Moisture wicking fabric, cushioned heel protection, arch support compression.',
    price: 18.00,
    discountPrice: 14.99,
    brand: 'Loom & Thread',
    stock: 150,
    ratings: 4.5,
    numReviews: 40,
    categoryName: 'Fashion',
    subcategoryName: 'Apparel',
    imageUrl: 'https://images.unsplash.com/photo-1582966772680-860e372bb558?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Woolen Cozy Knit Sweater',
    description: 'Premium merino wool blend, warm insulating yarn, classic cable knit patterns.',
    price: 110.00,
    discountPrice: 89.99,
    brand: 'Loom & Thread',
    stock: 35,
    ratings: 4.8,
    numReviews: 27,
    categoryName: 'Fashion',
    subcategoryName: 'Apparel',
    imageUrl: 'https://images.unsplash.com/photo-1574164904299-3a102b110380?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Retro Running Shoes',
    description: 'Nylon and suede classic runners, vintage styling, dual density foam mid-soles.',
    price: 90.00,
    discountPrice: null,
    brand: 'UrbanStride',
    stock: 40,
    ratings: 4.4,
    numReviews: 19,
    categoryName: 'Fashion',
    subcategoryName: 'Footwear',
    imageUrl: 'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Fleece Pullover Hoodie',
    description: 'Brushed fleece backing, front kangaroo pockets, thick drawstrings, ribbed cuffs.',
    price: 45.00,
    discountPrice: 39.99,
    brand: 'Loom & Thread',
    stock: 90,
    ratings: 4.7,
    numReviews: 76,
    categoryName: 'Fashion',
    subcategoryName: 'Apparel',
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop'
  },

  // --- ACCESSORIES (10 items) ---
  {
    name: 'Chronos Classic Quartz Watch',
    description: 'Scratch-resistant sapphire glass, stainless steel casing, genuine leather strap, 50m water resistant.',
    price: 180.00,
    discountPrice: 139.99,
    brand: 'Chronos',
    stock: 15,
    ratings: 4.7,
    numReviews: 42,
    categoryName: 'Accessories',
    subcategoryName: 'Watches',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Voyager Rugged Smartwatch',
    description: 'Built-in GPS, heart rate monitor, multi-sport tracking, 14-day battery life, AMOLED screen.',
    price: 249.99,
    discountPrice: 199.99,
    brand: 'Chronos',
    stock: 22,
    ratings: 4.5,
    numReviews: 31,
    categoryName: 'Accessories',
    subcategoryName: 'Watches',
    imageUrl: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Traveler Canvas Backpack',
    description: 'Water resistant wax canvas backpack, 15.6" laptop padded compartment, heavy duty brass closures.',
    price: 95.00,
    discountPrice: 79.99,
    brand: 'Voyage Co',
    stock: 30,
    ratings: 4.6,
    numReviews: 61,
    categoryName: 'Accessories',
    subcategoryName: 'Bags',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Sleek Leather Wallet',
    description: 'Genuine full-grain leather bifold wallet, RFID blocking layers, 8 credit card slots.',
    price: 45.00,
    discountPrice: 34.99,
    brand: 'Voyage Co',
    stock: 75,
    ratings: 4.4,
    numReviews: 88,
    categoryName: 'Accessories',
    subcategoryName: 'Bags',
    imageUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Polarized Aviator Sunglasses',
    description: 'Metal alloy lightweight wire frames, polarized UV400 lenses, comfortable nose pads.',
    price: 60.00,
    discountPrice: null,
    brand: 'Chronos',
    stock: 50,
    ratings: 4.3,
    numReviews: 29,
    categoryName: 'Accessories',
    subcategoryName: 'Bags',
    imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Saffiano Leather Handbag',
    description: 'Double handle satchel bag, gold-toned hardware zipper, customized interior dividers.',
    price: 210.00,
    discountPrice: 179.99,
    brand: 'Voyage Co',
    stock: 12,
    ratings: 4.8,
    numReviews: 15,
    categoryName: 'Accessories',
    subcategoryName: 'Bags',
    imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Full Grain Leather Belt',
    description: 'Premium Italian leather belt, solid brushed silver buckle, double loop lock.',
    price: 35.00,
    discountPrice: 29.99,
    brand: 'Voyage Co',
    stock: 90,
    ratings: 4.5,
    numReviews: 50,
    categoryName: 'Accessories',
    subcategoryName: 'Bags',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Signature Cashmere Scarf',
    description: '100% fine cashmere wool, insulating fringe weave, super soft brushed texture.',
    price: 80.00,
    discountPrice: null,
    brand: 'Voyage Co',
    stock: 40,
    ratings: 4.6,
    numReviews: 14,
    categoryName: 'Accessories',
    subcategoryName: 'Bags',
    imageUrl: 'https://images.unsplash.com/photo-1520903928273-0f44b0a2fe93?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Waterproof Travel Duffle',
    description: 'Tarpaulin heavy duty water sealed gym/travel duffle bag, shoulder straps and hand grips.',
    price: 110.00,
    discountPrice: 89.99,
    brand: 'Voyage Co',
    stock: 25,
    ratings: 4.7,
    numReviews: 32,
    categoryName: 'Accessories',
    subcategoryName: 'Bags',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Minimalist Cuff Bracelet',
    description: 'Sterling silver open cuff design, polished mirror finish, adjustable layout fitting.',
    price: 55.00,
    discountPrice: 45.00,
    brand: 'Chronos',
    stock: 65,
    ratings: 4.5,
    numReviews: 22,
    categoryName: 'Accessories',
    subcategoryName: 'Watches',
    imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop'
  },

  // --- HOME DECOR (10 items) ---
  {
    name: 'ErgoComfort Office Chair',
    description: 'Fully adjustable lumbar support, 3D armrests, breathable mesh back, nylon base wheels.',
    price: 249.99,
    discountPrice: 219.99,
    brand: 'ErgoDesign',
    stock: 14,
    ratings: 4.6,
    numReviews: 48,
    categoryName: 'Home Decor',
    subcategoryName: 'Furniture',
    imageUrl: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Minimalist Metal Desk Lamp',
    description: 'Adjustable angle matte black finish desk lamp, includes energy-efficient smart LED bulb.',
    price: 49.99,
    discountPrice: 39.99,
    brand: 'ErgoDesign',
    stock: 40,
    ratings: 4.4,
    numReviews: 29,
    categoryName: 'Home Decor',
    subcategoryName: 'Lighting',
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Premium Soy Wax Candle Set',
    description: '3 scented soy candles (Lavender, Vanilla, Sandalwood) in amber glass jars, 40h burn time each.',
    price: 30.00,
    discountPrice: 24.99,
    brand: 'Scent & Co',
    stock: 100,
    ratings: 4.7,
    numReviews: 73,
    categoryName: 'Home Decor',
    subcategoryName: 'Lighting',
    imageUrl: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Ceramic Table Vase Set',
    description: 'Set of 3 minimalist ceramic flower vases, matte textured finishes, varied heights.',
    price: 45.00,
    discountPrice: null,
    brand: 'Scent & Co',
    stock: 25,
    ratings: 4.5,
    numReviews: 17,
    categoryName: 'Home Decor',
    subcategoryName: 'Furniture',
    imageUrl: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Comfort Velvet Cushion Covers (Set of 4)',
    description: 'Super soft velvet fabric covers, hidden zipper closure, solid elegant colors (18x18").',
    price: 28.00,
    discountPrice: 19.99,
    brand: 'Scent & Co',
    stock: 85,
    ratings: 4.6,
    numReviews: 55,
    categoryName: 'Home Decor',
    subcategoryName: 'Furniture',
    imageUrl: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Wooden Frame Wall Clock',
    description: 'Quiet non-ticking mechanism wall clock, natural ash wood frame, glass lens cover.',
    price: 39.99,
    discountPrice: 32.99,
    brand: 'ErgoDesign',
    stock: 30,
    ratings: 4.3,
    numReviews: 12,
    categoryName: 'Home Decor',
    subcategoryName: 'Furniture',
    imageUrl: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Handwoven Storage Baskets',
    description: 'Set of 2 nesting seagrass storage baskets with carrying handles, eco-friendly storage.',
    price: 34.99,
    discountPrice: null,
    brand: 'Scent & Co',
    stock: 45,
    ratings: 4.5,
    numReviews: 24,
    categoryName: 'Home Decor',
    subcategoryName: 'Furniture',
    imageUrl: 'https://images.unsplash.com/photo-1531835551805-16d864c8d311?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Industrial Floor Lamp',
    description: '70" tall standing tree floor lamp, 3 cage light sockets, vintage style Edison bulbs included.',
    price: 89.99,
    discountPrice: 79.99,
    brand: 'ErgoDesign',
    stock: 15,
    ratings: 4.6,
    numReviews: 38,
    categoryName: 'Home Decor',
    subcategoryName: 'Lighting',
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Geometric Wool Area Rug',
    description: '5x7 feet hand-woven cotton and wool blend area rug, low pile tribal patterns.',
    price: 150.00,
    discountPrice: 129.99,
    brand: 'Scent & Co',
    stock: 10,
    ratings: 4.7,
    numReviews: 14,
    categoryName: 'Home Decor',
    subcategoryName: 'Furniture',
    imageUrl: 'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Floating Wooden Shelves (Set of 3)',
    description: 'Rustic wood wall shelves, heavy duty metal brackets, wall anchors and hardware included.',
    price: 25.99,
    discountPrice: 21.99,
    brand: 'ErgoDesign',
    stock: 50,
    ratings: 4.4,
    numReviews: 18,
    categoryName: 'Home Decor',
    subcategoryName: 'Furniture',
    imageUrl: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?q=80&w=600&auto=format&fit=crop'
  }
];

// Connection & Seeding Action Execution
const seedDatabase = async () => {
  try {
    console.log('Connecting to database for seeding...'.yellow);
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB.'.green);

    // 1. Clear existing database contents
    console.log('Clearing old categories, subcategories, and products...'.red);
    await Product.deleteMany();
    await Subcategory.deleteMany();
    await Category.deleteMany();

    // 2. Insert Categories
    console.log('Seeding categories...'.cyan);
    const createdCategories = await Promise.all(
      categoriesData.map((cat) => Category.create(cat))
    );
    console.log(`Successfully seeded ${createdCategories.length} categories.`.green);

    // 3. Insert Subcategories
    console.log('Seeding subcategories...'.cyan);
    const subcategoryPromises = subcategoriesData.map(async (sub) => {
      const parentCat = createdCategories.find((cat) => cat.name === sub.categoryName);
      return await Subcategory.create({
        name: sub.name,
        category: parentCat._id
      });
    });
    const createdSubcategories = await Promise.all(subcategoryPromises);
    console.log(`Successfully seeded ${createdSubcategories.length} subcategories.`.green);

    // 4. Insert Products
    console.log('Seeding 40 catalog products...'.cyan);
    const productPromises = productsData.map(async (prod) => {
      const parentCat = createdCategories.find((cat) => cat.name === prod.categoryName);
      const parentSub = createdSubcategories.find(
        (sub) => sub.name === prod.subcategoryName && sub.category.toString() === parentCat._id.toString()
      );

      return await Product.create({
        name: prod.name,
        description: prod.description,
        price: prod.price,
        discountPrice: prod.discountPrice,
        brand: prod.brand,
        stock: prod.stock,
        ratings: prod.ratings,
        numReviews: prod.numReviews,
        category: parentCat._id,
        subcategory: parentSub ? parentSub._id : undefined,
        images: [{ url: prod.imageUrl, publicId: 'seeder_image' }]
      });
    });

    const createdProducts = await Promise.all(productPromises);
    console.log(`Successfully seeded ${createdProducts.length} products.`.green.bold);

    console.log('\n🌟 Database seeding completed successfully! 🌟'.green.bold);
    process.exit(0);
  } catch (error) {
    console.error(`Seeding critical failure:\n${error.stack}`.red.bold);
    process.exit(1);
  }
};

seedDatabase();
