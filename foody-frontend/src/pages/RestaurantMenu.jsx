import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Clock } from 'lucide-react';
import api from '../api/api';
import MenuItem from '../components/MenuItem';
import { useCart } from '../context/CartContext';

const MOCK_DATA = {
  "1": { id: 1, name: "Burger King", cuisine: "American, Fast Food", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80", rating: 4.3, deliveryTime: 25, location: "Indiranagar", categories: [
    { id: 1, name: "Recommended", items: [
      { id: 101, name: "Whopper Junior", description: "Flame grilled patty with fresh veggies", price: 169.0, imageUrl: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=500&q=60", isVeg: false },
      { id: 102, name: "Crispy Veg Burger", description: "The all-time favorite crispy veg patty", price: 129.0, imageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=60", isVeg: true }
    ]}
  ]},
  "2": { id: 2, name: "Pizza Hut", cuisine: "Pizzas", imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80", rating: 4.1, deliveryTime: 35, location: "Koramangala", categories: [
    { id: 2, name: "Pizzas", items: [
      { id: 201, name: "Margherita Pizza", description: "Classic cheese and tomato sauce", price: 249.0, imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=60", isVeg: true },
      { id: 202, name: "Pepperoni Pizza", description: "Italian pepperoni and cheese", price: 399.0, imageUrl: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=60", isVeg: false }
    ]}
  ]},
  "3": { id: 3, name: "Chinese Wok", cuisine: "Chinese, Asian", imageUrl: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80", rating: 4.0, deliveryTime: 30, location: "HSR Layout", categories: [
    { id: 3, name: "Noodles & Rice", items: [
      { id: 301, name: "Hakka Noodles", description: "Wok-tossed noodles with veggies", price: 180.0, imageUrl: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=500&q=60", isVeg: true },
      { id: 302, name: "Schezwan Fried Rice", description: "Spicy fried rice with secret sauce", price: 195.0, imageUrl: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=500&q=60", isVeg: true }
    ]}
  ]},
  "4": { id: 4, name: "Subway", cuisine: "Salads, Healthy Food", imageUrl: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=800", rating: 4.5, deliveryTime: 20, location: "Indiranagar", categories: [
    { id: 4, name: "Subs", items: [
      { id: 401, name: "Veggie Delite Sub", description: "A simple and delicious sub", price: 210.0, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2b/Submarine_sandwich_sub_subway.jpg", isVeg: true },
      { id: 402, name: "Paneer Tikka Sub", description: "Spiced paneer with fresh veggies", price: 240.0, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/6/66/Paneer_tikka_1.jpg", isVeg: true }
    ]}
  ]},
  "5": { id: 5, name: "KFC", cuisine: "Fried Chicken", imageUrl: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&q=80&w=800", rating: 4.2, deliveryTime: 25, location: "MG Road", categories: [
    { id: 5, name: "Buckets", items: [
      { id: 501, name: "Hot & Spicy Chicken", description: "4 pieces of hot and spicy chicken", price: 450.0, imageUrl: "https://images.unsplash.com/photo-1626082896492-766af4eb6501?auto=format&fit=crop&q=80&w=800", isVeg: false },
      { id: 502, name: "Zinger Burger", description: "The classic spicy chicken burger", price: 199.0, imageUrl: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&q=80&w=800", isVeg: false }
    ]}
  ]},
  "6": { id: 6, name: "Wow! Momo", cuisine: "Tibetan, Authentic", imageUrl: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=800&q=80", rating: 4.4, deliveryTime: 15, location: "Brigade Road", categories: [
    { id: 6, name: "Momos", items: [
      { id: 601, name: "Veg Steamed Momos", description: "Steamed momos with veggie filling", price: 150.0, imageUrl: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=500&q=60", isVeg: true },
      { id: 602, name: "Chicken Momos", description: "Traditional chicken steamed momos", price: 180.0, imageUrl: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=500&q=60", isVeg: false }
    ]}
  ]},
  "7": { id: 7, name: "McDonald's", cuisine: "Burgers, Beverages", imageUrl: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800", rating: 4.3, deliveryTime: 20, location: "Koramangala", categories: [
    { id: 7, name: "Value Meals", items: [
      { id: 701, name: "McAloo Tikki", description: "The classic potato patty burger", price: 89.0, imageUrl: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=500", isVeg: true },
      { id: 702, name: "McSpicy Chicken Burger", description: "Spicy chicken patty with lettuce", price: 175.0, imageUrl: "https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&q=80&w=500", isVeg: false }
    ]}
  ]}
};

const RestaurantMenu = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart, removeFromCart, cartItems } = useCart();

  const [vegOnly, setVegOnly] = useState(false);

  useEffect(() => {
    const fetchRestaurant = async () => {
      try {
        const response = await api.get(`/restaurants/${id}`);
        if (response.data && response.data.categories) {
          setRestaurant(response.data);
        } else {
          setRestaurant(MOCK_DATA[id] || MOCK_DATA[1]);
        }
      } catch (error) {
        console.error("Error fetching restaurant menu, using mock data:", error);
        setRestaurant(MOCK_DATA[id] || MOCK_DATA[1]);
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurant();
  }, [id]);

  const getItemQuantity = (itemId) => {
    const item = cartItems.find(i => i.id === itemId);
    return item ? item.quantity : 0;
  };

  if (loading) return <div className="container" style={{ padding: '40px', textAlign: 'center' }}>Loading menu...</div>;
  if (!restaurant) return <div className="container" style={{ padding: '40px', textAlign: 'center' }}>Restaurant not found.</div>;

  return (
    <div className="restaurant-menu-page" style={{ backgroundColor: 'var(--bg-light)', minHeight: '100vh', paddingTop: '40px' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="breadcrumb" style={{ fontSize: '10px', color: '#93959f', marginBottom: '40px', display: 'flex', gap: '8px', textTransform: 'uppercase' }}>
          <Link to="/" style={{ color: 'inherit' }}>Home</Link>
          <span>/</span>
          <span style={{ color: 'var(--secondary-color)' }}>{restaurant.name}</span>
        </div>

        <div className="restaurant-header" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          paddingBottom: '24px',
          borderBottom: '1px dashed #d3d3d3',
          marginBottom: '18px'
        }}>
          <div className="res-info-main">
            <h1 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '8px', color: 'var(--secondary-color)' }}>{restaurant.name}</h1>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '4px' }}>{restaurant.cuisine}</p>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{restaurant.location}, 3.5 km</p>
          </div>
          <div className="res-rating-card" style={{
            border: '1px solid var(--border-color)',
            padding: '8px',
            borderRadius: '6px',
            textAlign: 'center',
            boxShadow: '0 1px 5px rgba(0,0,0,0.05)',
            minWidth: '70px'
          }}>
            <div className="rating-top" style={{
              color: 'var(--accent-color)',
              fontWeight: '800',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              paddingBottom: '10px',
              borderBottom: '1px solid var(--border-color)',
              fontSize: '14px'
            }}>
              <Star size={16} fill="currentColor" />
              <span>{restaurant.rating}</span>
            </div>
            <div className="rating-bottom" style={{
              paddingTop: '8px',
              fontSize: '10px',
              color: '#8b8d97',
              fontWeight: '700'
            }}>
              10K+ ratings
            </div>
          </div>
        </div>

        <div className="delivery-info" style={{
          display: 'flex',
          gap: '24px',
          paddingBottom: '24px',
          fontWeight: '800',
          fontSize: '15px',
          color: 'var(--secondary-color)',
          borderBottom: '1px solid var(--border-color)'
        }}>
          <div className="info-item" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={18} />
            <span>{restaurant.deliveryTime} MINS</span>
          </div>
          <div className="info-item" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ padding: '2px 6px', border: '1px solid var(--secondary-color)', borderRadius: '50%', fontSize: '12px' }}>₹</div>
            <span>₹400 for two</span>
          </div>
        </div>

        <div className="veg-only-toggle" style={{ padding: '24px 0', borderBottom: '1px solid var(--border-color)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: '800' }}>
           <span>Veg Only</span>
           <div 
             onClick={() => setVegOnly(!vegOnly)}
             style={{ 
               width: '36px', 
               height: '18px', 
               backgroundColor: vegOnly ? 'var(--accent-color)' : '#d1d5db', 
               borderRadius: '10px', 
               position: 'relative', 
               cursor: 'pointer',
               transition: 'background-color 0.3s ease'
             }}
           >
             <div style={{ 
               width: '14px', 
               height: '14px', 
               backgroundColor: '#fff', 
               borderRadius: '50%', 
               position: 'absolute', 
               top: '2px', 
               left: vegOnly ? '20px' : '2px',
               transition: 'left 0.3s ease'
             }}></div>
           </div>
        </div>

        <div className="menu-sections">
          {restaurant.categories && restaurant.categories.map(category => {
            const filteredItems = vegOnly ? category.items.filter(item => item.isVeg) : category.items;
            if (filteredItems.length === 0) return null;
            
            return (
              <div key={category.id} className="menu-category" style={{ marginBottom: '40px' }}>
                <h2 className="category-title" style={{ 
                  fontSize: '18px', 
                  fontWeight: '800', 
                  padding: '20px 0',
                  borderBottom: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  color: 'var(--secondary-color)'
                }}>
                  {category.name} ({filteredItems.length})
                  <span>▼</span>
                </h2>
                <div className="items-list">
                  {filteredItems.map(item => (
                    <MenuItem 
                      key={item.id} 
                      item={item} 
                      onAdd={addToCart} 
                      onRemove={removeFromCart}
                      quantity={getItemQuantity(item.id)}
                    />
                  ))}
                </div>
                <div style={{ height: '16px', backgroundColor: 'var(--bg-gray)', width: 'calc(100% + 40px)', margin: '0 -20px' }}></div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RestaurantMenu;
