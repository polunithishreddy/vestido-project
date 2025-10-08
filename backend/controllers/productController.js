const Product = require('../models/Product');

// ... (keep all the other functions: getProducts, getProductById, createProduct, getMyProducts)

const getProducts = async (req, res) => {
  try {
    const products = await Product.find({}).populate('user', 'name');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const createProduct = async (req, res) => {
    const { name, price, description, category, imageUrl } = req.body;
    const product = new Product({
        name, price, description, category, imageUrl, user: req.user._id,
    });
    try {
        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        res.status(500).json({ message: 'Server Error while creating product' });
    }
};

const getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ user: req.user._id });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// THIS FUNCTION IS NOW UPDATED
const createProductReview = async (req, res) => {
    const { rating, comment } = req.body;

    try {
        // First, check if a user is logged in
        if (!req.user) {
            return res.status(401).json({ message: 'Not authorized, no user' });
        }

        const product = await Product.findById(req.params.id);

        if (product) {
            const alreadyReviewed = product.reviews.find(
                (r) => r.user.toString() === req.user._id.toString()
            );

            if (alreadyReviewed) {
                return res.status(400).json({ message: 'Product already reviewed' });
            }

            const review = {
                name: req.user.name, // This line will now be safe
                rating: Number(rating),
                comment,
                user: req.user._id,
            };

            product.reviews.push(review);
            product.numReviews = product.reviews.length;
            product.rating = product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;

            await product.save();
            res.status(201).json({ message: 'Review added' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        console.error('ERROR CREATING REVIEW:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  getMyProducts,
  createProductReview,
};