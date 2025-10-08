import React, { useState, useEffect } from 'react';
import { createProduct, getMyProducts } from '../services/api';

const ProductsPage = () => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [myProducts, setMyProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Function to fetch products, we'll call this multiple times
    const fetchProducts = async () => {
        try {
            setLoading(true);
            const { data } = await getMyProducts();
            setMyProducts(data);
        } catch (err) {
            setError('Could not load your products.');
        } finally {
            setLoading(false);
        }
    };

    // Fetch products when the page first loads
    useEffect(() => {
        fetchProducts();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        try {
            const productData = { name, price: Number(price), description, category, imageUrl };
            await createProduct(productData);
            setMessage('Product created successfully!');

            // Clear form fields
            setName(''); setPrice(''); setDescription(''); setCategory(''); setImageUrl('');

            // **THE FIX IS HERE:** Re-fetch the product list after successful creation
            fetchProducts();

        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create product.');
        }
    };

    return (
        <div>
            <h1 className="page-title">Manage Products</h1>
            <div className="card">
                <h2>Add New Product</h2>
                {message && <p className="success-message">{message}</p>}
                {error && <p className="error-message">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group"><label>Product Name</label><input type="text" value={name} onChange={e => setName(e.target.value)} required /></div>
                    <div className="form-group"><label>Price (₹)</label><input type="number" value={price} onChange={e => setPrice(e.target.value)} required /></div>
                    <div className="form-group"><label>Description</label><textarea rows="4" value={description} onChange={e => setDescription(e.target.value)} required /></div>
                    <div className="form-group"><label>Category</label><input type="text" value={category} onChange={e => setCategory(e.target.value)} required /></div>
                    <div className="form-group"><label>Image URL</label><input type="text" value={imageUrl} onChange={e => setImageUrl(e.target.value)} /></div>
                    <button type="submit" className="btn">Add Product</button>
                </form>
            </div>

            <div className="card" style={{ marginTop: '2rem' }}>
                <h2>Your Current Products</h2>
                {loading ? <p>Loading products...</p> : (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            {myProducts.length > 0 ? (
                                myProducts.map(product => (
                                    <tr key={product._id}>
                                        <td>{product.name}</td>
                                        <td>{product.category}</td>
                                        <td>₹{product.price}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3">You have not created any products yet.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default ProductsPage;