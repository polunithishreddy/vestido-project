import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { createOrder } from '../services/api';

const CheckoutPage = () => {
    const { user, loading: authLoading } = useContext(AuthContext);
    const { cartItems, clearCart } = useContext(CartContext);
    const navigate = useNavigate();
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (!authLoading && !user) {
            navigate('/login?redirect=/checkout');
        }
    }, [user, authLoading, navigate]);

    const totalPrice = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);

    const handlePlaceOrder = async () => {
        setMessage('');
        setError('');
        const orderItems = cartItems.map(item => ({
            name: item.name, qty: item.qty, imageUrl: item.imageUrl, price: item.price, product: item._id,
        }));
        try {
            const orderData = { orderItems, totalPrice };
            await createOrder(orderData);
            setMessage('Order placed successfully! You will be redirected.');
            clearCart();
            setTimeout(() => { navigate('/profile'); }, 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to place order.');
        }
    };

    if (authLoading) {
        return <p>Loading user details...</p>;
    }

    return (
        <div className="form-container">
            <h1 className="page-title">Confirm Your Order</h1>
            {cartItems.length === 0 && !message ? (
                <div><p>Your cart is empty.</p></div>
            ) : (
                <div style={{ textAlign: 'center' }}>
                    <p>Your order total is <strong>₹{totalPrice.toFixed(2)}</strong>.</p>
                    <p>Payment will be collected upon delivery.</p>
                    {error && <p className="error-message">{error}</p>}
                    {message && <p className="success-message">{message}</p>}
                    <button onClick={handlePlaceOrder} className="btn" disabled={!!message}>
                        Place Order (Cash on Delivery)
                    </button>
                </div>
            )}
        </div>
    );
};
export default CheckoutPage;