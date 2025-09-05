// backend/src/seed.js
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import Product from './models/Product.js';

dotenv.config();

const products = [
  // ---------- ELECTRONICS ----------
  { name: "Wireless Earbuds",            image: "https://source.unsplash.com/featured/800x800?wireless-earbuds,earbuds&sig=1",      category: "Electronics", description: "Bluetooth 5.3, noise isolation, 24h case battery.", price: 49.99, countInStock: 60 },
  { name: "Portable Bluetooth Speaker",  image: "https://source.unsplash.com/featured/800x800?bluetooth,speaker&sig=2",             category: "Electronics", description: "IPX7 waterproof, punchy bass, 12h playtime.",        price: 39.00, countInStock: 40 },
  { name: "USB-C 7-in-1 Hub",            image: "https://source.unsplash.com/featured/800x800?usb-c,hub,adapter&sig=3",             category: "Electronics", description: "HDMI 4K, SD/TF, 100W PD pass-through.",              price: 34.50, countInStock: 50 },
  { name: "Smart LED Light Strip (5m)",  image: "https://source.unsplash.com/featured/800x800?led,light,strip&sig=4",                category: "Electronics", description: "RGBIC, music sync, app + voice control.",             price: 29.99, countInStock: 70 },
  { name: "10,000 mAh Power Bank",       image: "https://source.unsplash.com/featured/800x800?power-bank,portable-charger&sig=5",   category: "Electronics", description: "Slim, USB-C in/out, fast charge.",                    price: 22.00, countInStock: 80 },

  // ---------- CLOTHING ----------
  { name: "Unisex Graphic Tee",          image: "https://source.unsplash.com/featured/800x800?graphic,t-shirt&sig=6",                category: "Clothing",    description: "100% cotton, relaxed fit, soft touch.",            price: 18.50, countInStock: 120 },
  { name: "Crewneck Sweatshirt",         image: "https://source.unsplash.com/featured/800x800?crewneck,sweatshirt&sig=7",            category: "Clothing",    description: "Fleece interior, mid-weight, classic cut.",        price: 34.00, countInStock: 60 },
  { name: "Running Shorts",              image: "https://source.unsplash.com/featured/800x800?running,shorts&sig=8",                 category: "Clothing",    description: "Lightweight, breathable, zip pocket.",            price: 24.00, countInStock: 75 },
  { name: "Baseball Cap",                image: "https://source.unsplash.com/featured/800x800?baseball,cap,hat&sig=9",               category: "Clothing",    description: "Adjustable strap, curved brim, low profile.",     price: 16.00, countInStock: 90 },
  { name: "Athleisure Joggers",          image: "https://source.unsplash.com/featured/800x800?joggers,pants&sig=10",                 category: "Clothing",    description: "Tapered fit, 4-way stretch, zip cuffs.",           price: 39.99, countInStock: 55 },

  // ---------- HOME ----------
  // keep the coffee image you liked (direct Unsplash ID)
  { name: "Ceramic Coffee Mug",          image: "https://images.unsplash.com/photo-1503481766315-7a586b20f66d?auto=format&fit=crop&w=1200&q=80", category: "Home", description: "Matte glaze, 14oz, microwave safe.", price: 12.00, countInStock: 150 },
  { name: "Insulated Water Bottle 24oz", image: "https://source.unsplash.com/featured/800x800?insulated,water-bottle&sig=11",        category: "Home",        description: "Double-wall stainless steel, keeps cold 24h.",     price: 21.00, countInStock: 100 },
  { name: "Soy Candle (Cedar & Amber)",  image: "https://source.unsplash.com/featured/800x800?soy,candle&sig=12",                    category: "Home",        description: "Hand-poured, cotton wick, 40h burn.",              price: 18.00, countInStock: 70 },
  // keep the throw blanket image that was showing for you
  { name: "Throw Blanket",               image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80", category: "Home", description: "Ultra-soft knit, 50×60 in, machine washable.", price: 32.00, countInStock: 45 },
  { name: "Minimal Plant Pot 6in",       image: "https://source.unsplash.com/featured/800x800?minimal,plant,planter&sig=13",        category: "Home",        description: "Stoneware, drainage hole + saucer.",              price: 19.00, countInStock: 65 },
  { name: "Chef’s Santoku Knife 7″",     image: "https://source.unsplash.com/featured/800x800?santoku,knife,kitchen&sig=14",         category: "Home",        description: "X50CrMoV15 steel, ergonomic handle.",             price: 44.00, countInStock: 35 }
];




(async () => {
  try {
    await connectDB();
    console.log('Connected. Inserting', products.length, 'products');

    await User.deleteMany();
    await Product.deleteMany();

    await User.create({
      name: 'Admin',
      email: 'admin@example.com',
      password: 'admin123',
      isAdmin: true
    });

    const inserted = await Product.insertMany(products);
    console.log('Inserted products:', inserted.length);

    console.log('Seed complete. Admin user: admin@example.com / admin123');
    process.exit(0);
  } catch (e) {
    console.error('Seeding error:', e);
    process.exit(1);
  }
})();
