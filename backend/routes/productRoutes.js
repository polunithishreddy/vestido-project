const express = require('express');
const router = express.Router();

// THE FIX IS HERE: Add 'createProductReview' to this import line
const { 
    getProducts, 
    getProductById, 
    createProduct, 
    getMyProducts, 
    createProductReview 
} = require('../controllers/productController');

const { protect, seller } = require('../middleware/authMiddleware');

router.route('/').get(getProducts).post(protect, seller, createProduct);
router.route('/myproducts').get(protect, seller, getMyProducts);

// This route lets a logged-in user create a review
router.route('/:id/reviews').post(protect, createProductReview);

// This route for getting a single product by ID must be last
router.route('/:id').get(getProductById);

module.exports = router;