const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc    Create new order for COD
// @route   POST /api/orders
// @access  Private
const addOrderItems = async (req, res) => {
  const { orderItems, totalPrice } = req.body;
  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ message: 'No order items' });
  }
  const order = new Order({
    orderItems,
    user: req.user._id,
    totalPrice,
  });
  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
};

// @desc    Get orders for logged-in customer
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res) => {
    const orders = await Order.find({ user: req.user._id });
    res.json(orders);
};

// @desc    Get orders for logged-in seller
// @route   GET /api/orders/seller
// @access  Private/Seller
const getSellerOrders = async (req, res) => {
    try {
        const sellerProducts = await Product.find({ user: req.user._id });
        const productIds = sellerProducts.map(p => p._id);

        const orders = await Order.find({ 'orderItems.product': { $in: productIds } })
            .populate('user', 'name email');

        res.json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Make sure all functions are exported at the very end
module.exports = { 
    addOrderItems, 
    getMyOrders,
    getSellerOrders
};