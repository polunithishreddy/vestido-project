const express = require('express');
const router = express.Router();
const { addOrderItems, getMyOrders, getSellerOrders } = require('../controllers/orderController');

// THE FIX IS HERE: Add 'seller' to this import line
const { protect, seller } = require('../middleware/authMiddleware');

router.route('/').post(protect, addOrderItems);
router.route('/myorders').get(protect, getMyOrders);
router.route('/seller').get(protect, seller, getSellerOrders);

module.exports = router;