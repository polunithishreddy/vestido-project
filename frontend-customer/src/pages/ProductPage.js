import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProductById, createProductReview } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { NotificationContext } from '../context/NotificationContext';

const ProductPage = () => {
    const { id: productId } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // State for the new review form
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [reviewError, setReviewError] = useState('');

    const { user } = useContext(AuthContext);
    const { addToCart } = useContext(CartContext);
    const { showNotification } = useContext(NotificationContext);

    const getProduct = async () => {
        try {
            setLoading(true);
            const { data } = await fetchProductById(productId);
            setProduct(data);
        } catch (err) {
            setError('Failed to fetch product details.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getProduct();
    }, [productId]);

    const handleAddToCart = () => {
        addToCart(product);
        showNotification(`${product.name} was added to your cart!`);
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        setReviewError('');
        try {
            await createProductReview(productId, { rating, comment });
            showNotification('Review submitted successfully!');
            setRating(0);
            setComment('');
            // Refresh the product data to show the new review
            getProduct();
        } catch (err) {
            setReviewError(err.response?.data?.message || 'Failed to submit review.');
        }
    };

    if (loading) return <p>Loading product...</p>;
    if (error) return <p className="error-message">{error}</p>;
    if (!product) return <p>Product not found.</p>;

    return (
        <div>
            <div className="product-page-layout">
                {/* ... Existing Product Details JSX ... */}
                <div className="product-image-gallery">
                    <img src={product.imageUrl} alt={product.name} className="main-product-image" />
                </div>
                <div className="product-details-panel">
                    <h1 className="product-title">{product.name}</h1>
                    <p className="product-price-detail">₹{product.price}</p>
                    <p className="product-description">{product.description}</p>
                    <div className="product-options">
                        <label htmlFor="size">Size:</label>
                        <select id="size" className="size-selector">
                            <option>S</option><option>M</option><option>L</option><option>XL</option>
                        </select>
                    </div>
                    <button onClick={handleAddToCart} className="btn btn-primary">Add to Cart</button>
                </div>
            </div>

            {/* --- NEW REVIEWS SECTION --- */}
            <div className="reviews-section">
                <h2>Reviews</h2>
                {product.reviews.length === 0 && <p>No reviews yet.</p>}
                <div className="review-list">
                    {product.reviews.map(review => (
                        <div key={review._id} className="review-card">
                            <strong>{review.name}</strong>
                            <p>Rating: {review.rating} / 5</p>
                            <p>{review.comment}</p>
                            <small>Reviewed on: {new Date(review.createdAt).toLocaleDateString()}</small>
                        </div>
                    ))}
                </div>

                <div className="review-form-container">
                    <h2>Write a Customer Review</h2>
                    {user ? (
                        <form onSubmit={handleReviewSubmit}>
                            {reviewError && <p className="error-message">{reviewError}</p>}
                            <div className="form-group">
                                <label>Rating</label>
                                <select value={rating} onChange={(e) => setRating(e.target.value)} required>
                                    <option value="">Select...</option>
                                    <option value="1">1 - Poor</option>
                                    <option value="2">2 - Fair</option>
                                    <option value="3">3 - Good</option>
                                    <option value="4">4 - Very Good</option>
                                    <option value="5">5 - Excellent</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Comment</label>
                                <textarea rows="4" value={comment} onChange={(e) => setComment(e.target.value)} required></textarea>
                            </div>
                            <button type="submit" className="btn">Submit Review</button>
                        </form>
                    ) : (
                        <p>Please <a href="/login">log in</a> to write a review.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductPage;