import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../services/api';
import { CartContext } from '../context/CartContext';
import { NotificationContext } from '../context/NotificationContext';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const { showNotification } = useContext(NotificationContext);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const { data } = await fetchProducts();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, []);

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    addToCart(product);
    showNotification(`${product.name} was added to your cart!`);
  };

  if (loading) return <p>Loading products...</p>;

  return (
    <div>
      <h1 className="page-title">Featured Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <Link to={`/product/${product._id}`} key={product._id} className="product-card-link">
            <div className="product-card">
              <img src={product.imageUrl} alt={product.name} className="product-image" />
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">₹{product.price}</p>
                <button onClick={(e) => handleAddToCart(e, product)} className="btn-add-to-cart">
                  Add to Cart
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
export default HomePage;