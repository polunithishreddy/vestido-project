import React, { useState, useEffect, useContext } from 'react';
import { getMyOrders } from '../services/api';
import { AuthContext } from '../context/AuthContext';

const ProfilePage = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await getMyOrders();
        setOrders(data);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    };
    if (user) {
        fetchOrders();
    }
  }, [user]);

  return (
    <div>
      <h1 className="page-title">Welcome, {user?.name}</h1>
      <h2 style={{marginTop: '2rem'}}>Your Orders</h2>
      {loading ? <p>Loading orders...</p> : (
        <div className="order-list">
          {orders.length === 0 ? <p>You have no orders.</p> : (
            orders.map(order => (
              <div key={order._id} className="order-card">
                <h3>Order ID: {order._id}</h3>
                <p>Total: ₹{order.totalPrice}</p>
                {/* THIS LINE IS NOW CORRECTED */}
                <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
export default ProfilePage;