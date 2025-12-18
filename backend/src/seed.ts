import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/productModel';
import User from './models/userModel';

dotenv.config();

const products = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with active noise cancellation, 30-hour battery life, and premium sound quality. Perfect for music lovers and professionals.',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    inStock: true,
  },
  {
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracker with heart rate monitoring, GPS, sleep tracking, and 7-day battery life. Water-resistant up to 50 meters.',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    inStock: true,
  },
  {
    name: 'Portable Power Bank',
    description: 'High-capacity 20000mAh power bank with fast charging support. Charge multiple devices simultaneously with USB-C and USB-A ports.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500',
    inStock: true,
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB backlit mechanical keyboard with Cherry MX switches, programmable keys, and dedicated media controls. Built for gaming and productivity.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500',
    inStock: false,
  },
  {
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with adjustable DPI, silent clicks, and long battery life. Compatible with Windows, Mac, and Linux.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
    inStock: true,
  },
  {
    name: 'USB-C Hub Adapter',
    description: '7-in-1 USB-C hub with HDMI 4K output, USB 3.0 ports, SD card reader, and 100W power delivery. Essential for modern laptops.',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1625723044792-44de16ccb4e9?w=500',
    inStock: true,
  },
];

const users = [
  {
    email: 'admin@example.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
  },
  {
    email: 'customer@example.com',
    password: 'customer123',
    name: 'John Customer',
    role: 'customer',
  },
];

const seedDatabase = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';
    await mongoose.connect(mongoURI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert products
    await Product.insertMany(products);
    console.log('📦 Products seeded successfully');

    // Insert users (passwords will be hashed by the pre-save hook)
    for (const userData of users) {
      await User.create(userData);
    }
    console.log('👥 Users seeded successfully');

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📧 Test Credentials:');
    console.log('   Admin: admin@example.com / admin123');
    console.log('   Customer: customer@example.com / customer123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
