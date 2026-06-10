import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';

import sequelize from './config/db.js';
import User from './models/User.js';
import Product from './models/Product.js';
import users from './data/users.js';
import products from './data/products.js';

// Routes
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js';
import chatRoutes from './routes/chatRoutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Serve uploaded product images from the backend images folder
// Use process.cwd() directly because the server is started from the backend folder
const imagesPath = path.join(process.cwd(), 'images');
app.use('/images', express.static(imagesPath));

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/chat', chatRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Authenticate and sync Sequelize models (SQL)
    await sequelize.authenticate();
    console.log('SQL Database Connected Successfully.');
    
    // force: true will recreate tables if they are changed OR for development seeding
    // In production we'd use migrations, but for this demo this is perfect to ensure seed works.
    await sequelize.sync({ force: true }); 
    
    console.log('Seeding SQL database...');
    // Seed users
    for (const userData of users) {
       await User.create({
         name: userData.name,
         email: userData.email,
         password: userData.password, // bcrypt will hash it due to model hooks
         isAdmin: userData.isAdmin
       });
    }

    // Seed products
    for (const productData of products) {
       await Product.create(productData);
    }
    
    console.log('SQL Database seeded successfully!');

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error(`Error connecting to SQL database: ${error.message}`);
    process.exit(1);
  }
};

startServer();

// Keep process alive for debugging why it exits cleanly
setInterval(() => {
  console.log('Heartbeat...');
}, 60000);
