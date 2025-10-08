const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  try {
    const users = await User.find({});
    res.json(users);
} catch (error) {
    console.error('ERROR FETCHING USERS:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get all products
// @route   GET /api/admin/products
// @access  Private/Admin
const getProducts = async (req, res) => {
    try {
        const products = await Product.find({}).populate('user', 'name');
        res.json(products);
    } catch (error) {
        console.error('ERROR FETCHING PRODUCTS:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get all orders
// @route   GET /api/admin/orders
// @access  Private/Admin
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({}).populate('user', 'name');
        res.json(orders);
    } catch (error) {
        console.error('ERROR FETCHING ORDERS:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update a user's status by ID
// @route   PUT /api/admin/users/:id/status
// @access  Private/Admin
const updateUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (user) {
      // Get the new status from the request body, or keep the existing one
      user.status = req.body.status || user.status;
      const updatedUser = await user.save();
      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        status: updatedUser.status,
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error('ERROR UPDATING USER STATUS:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { 
  getUsers, 
  getProducts, 
  getOrders,
  updateUserStatus
};