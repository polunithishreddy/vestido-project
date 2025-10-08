import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const CartPage = () => {
    const { cartItems, removeFromCart } = useContext(CartContext);
    const subtotal = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);

    return (
        <div>
            <h1 className="page-title">Your Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <p>Your cart is empty. <Link to="/">Go Shopping</Link></p>
            ) : (
                <div className="cart-layout">
                    <div className="cart-items">
                        {cartItems.map(item => (
                            <div key={item._id} className="cart-item">
                                <img src={item.imageUrl} alt={item.name} />
                                <div className="cart-item-info">
                                    <h4>{item.name}</h4>
                                    <p>Qty: {item.qty}</p>
                                    <p>Price: ₹{item.price}</p>
                                </div>
                                <button onClick={() => removeFromCart(item._id)} className="btn-remove">Remove</button>
                            </div>
                        ))}
                    </div>
                    <div className="cart-summary">
                        <h2>Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)} items)</h2>
                        <h3>₹{subtotal.toFixed(2)}</h3>
                        <Link to="/checkout" className="btn">Proceed to Checkout</Link>
                    </div>
                </div>
            )}
        </div>
    );
};
export default CartPage;