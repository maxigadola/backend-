const mongoose = require('mongoose');

const connectMongo = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecommerce';
  await mongoose.connect(uri, {
    dbName: 'ecommerce',
    serverSelectionTimeoutMS: 5000
  });
  console.log('MongoDB conectado a la base ecommerce');
};

module.exports = connectMongo;
