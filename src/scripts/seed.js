const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectMongo = require('../config/db.config');
const Product = require('../models/product.model');
const Cart = require('../models/cart.model');

dotenv.config();

const products = [
  {
    title: 'Remera basica',
    description: 'Remera de algodon para uso diario.',
    code: 'REM-001',
    price: 12500,
    status: true,
    stock: 24,
    category: 'indumentaria',
    thumbnails: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab']
  },
  {
    title: 'Taza ceramica',
    description: 'Taza blanca de ceramica para cafe o te.',
    code: 'TAZ-001',
    price: 5800,
    status: true,
    stock: 40,
    category: 'hogar',
    thumbnails: ['https://images.unsplash.com/photo-1514228742587-6b1558fcca3d']
  },
  {
    title: 'Cuaderno rayado',
    description: 'Cuaderno A5 con tapa dura y 120 hojas.',
    code: 'CUA-001',
    price: 7600,
    status: true,
    stock: 18,
    category: 'libreria',
    thumbnails: ['https://images.unsplash.com/photo-1531346680769-a1d79b57de5c']
  }
];

const seed = async () => {
  await connectMongo();
  await Product.deleteMany({});
  await Cart.deleteMany({});
  const createdProducts = await Product.insertMany(products);
  const cart = await Cart.create({
    products: [{ product: createdProducts[0]._id, quantity: 2 }]
  });

  console.log(`Productos creados: ${createdProducts.length}`);
  console.log(`Carrito de prueba: ${cart._id}`);
  await mongoose.disconnect();
};

seed().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
