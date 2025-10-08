const express = require('express');
const router = express.Router();
// Import the new function
const { getUsers, getProducts, getOrders, updateUserStatus } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/users').get(protect, admin, getUsers);
// ADD THIS NEW ROUTE
router.route('/users/:id/status').put(protect, admin, updateUserStatus);

router.route('/products').get(protect, admin, getProducts);
router.route('/orders').get(protect, admin, getOrders);

module.exports = router;