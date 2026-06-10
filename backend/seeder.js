import mongoose from 'mongoose';
import dotenv from 'dotenv';
import users from './data/users.js';
import products from './data/products.js';
import User from './models/User.js';
import Product from './models/Product.js';

dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/shopsmart');

const importData = async () => {
  try {
    await Product.deleteMany();
    await User.deleteMany();

    await User.insertMany(users);
    
    // Create admin if none via users data
    if (users.length === 0) {
       await User.create({
         name: 'Admin User',
         email: 'admin@example.com',
         password: 'password123',
         isAdmin: true
       });
    }

    await Product.insertMany(products);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
   // delete logic can be added here
} else {
  importData();
}
