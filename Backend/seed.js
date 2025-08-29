import mongoose from 'mongoose';
import dotenv from 'dotenv';
import assets from './assets/assets.js';
import { addProduct } from './controllers/productController.js'; // adjust path if needed
import productModel from './models/productModel.js';    // adjust path if needed

dotenv.config();

const MONGO_URI = process.env.MONGODB_URI;

async function seedDatabase() {
  try {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB ✅');

    await productModel.deleteMany();
    console.log('Old products removed 🧹');

    for (const product of assets.products) {
      const result = await addProduct(product);
      if (result.success) {
        console.log(`Added product: ${product.name}`);
      } else {
        console.error(`Failed to add product: ${product.name}`, result.message);
      }
    }

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB 🔌');
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seedDatabase();
