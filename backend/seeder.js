const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load models
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

// Load env vars
dotenv.config();

// Connect to DB
connectDB();

const importData = async () => {
  try {
    // 1. Clear existing data
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    // 2. Define sample user data
    const usersToCreate = [
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'adminpassword123',
        role: 'admin',
      },
      {
        name: 'Test Seller',
        email: 'seller@example.com',
        password: 'testseller123',
        role: 'seller',
      },
      {
        name: 'Test Customer',
        email: 'customer@example.com',
        password: 'testcustomer123',
        role: 'customer',
      },
    ];

    // 3. Create users one by one to ensure hashing middleware runs
    const createdUsers = await User.create(usersToCreate);

    const adminUser = createdUsers[0]._id;
    const sellerUser = createdUsers[1]._id;
    const customerUser = createdUsers[2]._id;

    console.log('Sample Users Created & Passwords Hashed!');

    // 4. Create sample products owned by the seller
    const sampleProducts = [
      { user: sellerUser, name: 'Elegant Green Dress', imageUrl: 'https://i.imgur.com/8L4a6fh.png', description: 'A beautiful silk dress for any formal occasion.', price: 2999, category: 'Dresses' },
      { user: sellerUser, name: 'Classic White Shirt', imageUrl: 'https://i.imgur.com/8L4a6fh.png', description: 'A versatile and timeless 100% cotton piece.', price: 1499, category: 'Tops' },
      { user: sellerUser, name: 'Modern Denim Jeans', imageUrl: 'https://i.imgur.com/8L4a6fh.png', description: 'Comfortable and stylish slim-fit denim.', price: 2200, category: 'Bottoms' },
    ];
    const createdProducts = await Product.insertMany(sampleProducts);

    console.log('Sample Products Created!');

    // 5. Create a sample order for the customer
    await Order.create({
        user: customerUser,
        orderItems: [
            { name: createdProducts[0].name, qty: 1, imageUrl: createdProducts[0].imageUrl, price: createdProducts[0].price, product: createdProducts[0]._id },
            { name: createdProducts[1].name, qty: 2, imageUrl: createdProducts[1].imageUrl, price: createdProducts[1].price, product: createdProducts[1]._id },
        ],
        totalPrice: createdProducts[0].price + (createdProducts[1].price * 2),
    });

    console.log('Sample Order Created!');
    console.log('Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  process.exit();
} else {
  importData();
}

