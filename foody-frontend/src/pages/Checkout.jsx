import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, ChevronRight, Plus, Minus, CreditCard } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';

const Checkout = () => {
  const { cartItems, cartTotal, addToCart, removeFromCart, clearCart } = useCart();
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) return;
    
    setIsOrdering(true);
    try {
      // Small delay to simulate network request
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In a real app, we would send the order to the backend here
      // const response = await api.post('/orders', { items: cartItems, total: cartTotal });
      
      setOrderPlaced(true);
      clearCart();
    } catch (error) {
      console.error("Order failed:", error);
    } finally {
      setIsOrdering(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center', backgroundColor: 'var(--bg-light)', minHeight: '100vh' }}>
        <div style={{ background: 'var(--bg-light)', padding: '60px', borderRadius: '16px', boxShadow: 'var(--shadow-md)', maxWidth: '600px', margin: '0 auto' }}>
          <div style={{ 
            width: '80px', 
            height: '80px', 
            borderRadius: '50%', 
            backgroundColor: 'var(--accent-color)', 
            color: '#fff', 
            fontSize: '40px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            margin: '0 auto 24px',
            animation: 'scaleIn 0.5s ease-out' 
          }}>✓</div>
          <h1 style={{ fontSize: '32px', fontWeight: '900', marginBottom: '16px', color: 'var(--secondary-color)' }}>Order Placed!</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '18px', marginBottom: '32px', lineHeight: '1.6' }}>
            Hooray! Your order from <span style={{ fontWeight: '800', color: 'var(--primary-color)' }}>Foody</span> is being prepared. It will reach you in 35 minutes.
          </p>
          <button 
            className="auth-submit-btn" 
            style={{ 
              maxWidth: '280px', 
              margin: '0 auto', 
              borderRadius: '8px', 
              fontSize: '18px',
              backgroundColor: 'var(--primary-color)',
              color: '#fff',
              padding: '16px'
            }}
            onClick={() => navigate('/')}
          >
            TRACK MY FOOD
          </button>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center', backgroundColor: 'var(--bg-light)', minHeight: '100vh' }}>
        <img 
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_448/empty_cart_ybi09u" 
          alt="empty cart" 
          style={{ width: '320px', marginBottom: '40px', opacity: 0.9 }}
        />
        <h2 style={{ fontSize: '24px', fontWeight: '900', color: 'var(--secondary-color)' }}>Your cart is empty</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '12px', marginBottom: '40px', fontSize: '16px' }}>
          Good food is always cooking! Go ahead, order some yummy items from the menu.
        </p>
        <Link 
          to="/" 
          style={{ 
            background: 'var(--primary-color)', 
            color: '#fff', 
            padding: '16px 40px', 
            fontWeight: '900',
            borderRadius: '8px',
            fontSize: '18px',
            boxShadow: '0 8px 24px rgba(252, 128, 25, 0.3)',
            display: 'inline-block'
          }}
        >
          SEE RESTAURANTS NEAR YOU
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout-page" style={{ backgroundColor: '#e9ede1', minHeight: '100vh', padding: '40px 0' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: '30px' }}>
        <div className="checkout-steps">
          <div className="checkout-card" style={{ background: '#fff', padding: '40px', marginBottom: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '15px', color: 'var(--secondary-color)' }}>
              <span style={{ background: 'var(--secondary-color)', color: '#fff', width: '28px', height: '28px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>1</span>
              DELIVERY ADDRESS
            </h2>
            <div style={{ marginTop: '30px', paddingLeft: '43px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <p style={{ fontWeight: '800', fontSize: '16px', color: 'var(--secondary-color)' }}>Home</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '4px', maxWidth: '300px' }}>Sainikpuri, Hyderabad, Telangana 500094</p>
                </div>
                <button style={{ color: 'var(--primary-color)', fontWeight: '800', fontSize: '14px', background: 'none' }}>CHANGE</button>
              </div>
              <div style={{ marginTop: '24px' }}>
                <button style={{ 
                  backgroundColor: 'var(--primary-color)', 
                  color: '#fff', 
                  padding: '14px 28px', 
                  fontWeight: '800', 
                  borderRadius: '4px',
                  boxShadow: '0 4px 12px rgba(252, 128, 25, 0.2)' 
                }}>DELIVER HERE</button>
              </div>
            </div>
          </div>

          <div className="checkout-card" style={{ background: '#fff', padding: '40px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '15px', color: 'var(--text-muted)' }}>
              <span style={{ background: '#7e808c', color: '#fff', width: '28px', height: '28px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>2</span>
              PAYMENT
            </h2>
          </div>
        </div>

        <div className="cart-summary-side" style={{ 
          background: '#fff', 
          padding: '30px', 
          height: 'fit-content', 
          boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
          position: 'sticky',
          top: '120px' 
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
             <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=100&q=80" alt="res" style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
             <div>
               <h2 style={{ fontSize: '17px', fontWeight: '800' }}>Burger King</h2>
               <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Indiranagar</p>
             </div>
          </div>
          
          <div className="cart-items-mini" style={{ maxHeight: '400px', overflowY: 'auto', paddingRight: '10px' }}>
            {cartItems.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: item.isVeg ? 'var(--accent-color)' : '#e43b4f' }}></div>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#3e4152' }}>{item.name}</p>
                </div>
                <div className="quantity-selector" style={{ 
                  width: '90px', 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  border: '1px solid #d4d5d9',
                  padding: '5px 10px',
                  borderRadius: '4px',
                  color: 'var(--accent-color)',
                  fontWeight: '800'
                }}>
                  <button onClick={() => removeFromCart(item)} style={{ background: 'none', color: 'inherit' }}><Minus size={14} strokeWidth={3} /></button>
                  <span style={{ fontSize: '14px' }}>{item.quantity}</span>
                  <button onClick={() => onAdd ? addToCart(item) : addToCart(item)} style={{ background: 'none', color: 'inherit' }}><Plus size={14} strokeWidth={3} /></button>
                </div>
                <div style={{ width: '70px', textAlign: 'right', fontSize: '14px', fontWeight: '500', color: '#686b78' }}>
                  ₹{item.price * item.quantity}
                </div>
              </div>
            ))}
          </div>

          <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px', margin: '20px 0' }}>
             <p style={{ fontSize: '13px', color: 'var(--secondary-color)', fontWeight: '700' }}>Apply Coupon</p>
          </div>

          <div style={{ borderTop: '1px solid #e9e9eb', paddingTop: '20px' }}>
            <p style={{ fontSize: '13px', fontWeight: '800', color: 'var(--secondary-color)', marginBottom: '15px' }}>Bill Details</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '13px', color: '#686b78' }}>
              <span>Item Total</span>
              <span>₹{cartTotal}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '13px', color: '#686b78' }}>
              <span>Delivery Fee | 3.5 kms</span>
              <span>₹40</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '13px', color: '#686b78' }}>
              <span>Delivery Tip</span>
              <span style={{ color: 'var(--primary-color)', fontWeight: '700' }}>Add tip</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '13px', color: '#686b78' }}>
              <span>Platform fee</span>
              <span>₹5</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid #3e4152', paddingTop: '15px', fontWeight: '900', fontSize: '16px', color: '#3e4152' }}>
              <span>TO PAY</span>
              <span>₹{cartTotal + 45}</span>
            </div>
            <button className="auth-submit-btn" onClick={handlePlaceOrder} disabled={isOrdering} style={{ marginTop: '24px', borderRadius: '8px', fontSize: '16px' }}>
               {isOrdering ? 'PLACING ORDER...' : `PAY ₹${cartTotal + 45}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
