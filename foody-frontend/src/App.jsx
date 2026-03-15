import React, { useState, useEffect } from 'react';
import { Percent } from 'lucide-react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './index.css';
import Navbar from './components/Navbar';
import RestaurantCard from './components/RestaurantCard';
import SearchBar from './components/SearchBar';
import RestaurantMenu from './pages/RestaurantMenu';
import Checkout from './pages/Checkout';
import Footer from './components/Footer';
import LoginSidebar from './components/LoginSidebar';
import api from './api/api';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';

const MOCK_RESTAURANTS = [
  { id: 1, name: "Burger King", cuisine: "American, Fast Food", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80", rating: 4.3, deliveryTime: 25, location: "Sainikpuri" },
  { id: 2, name: "Pizza Hut", cuisine: "Pizzas", imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80", rating: 4.1, deliveryTime: 35, location: "Jubilee Hills" },
  { id: 3, name: "Chinese Wok", cuisine: "Chinese, Asian", imageUrl: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80", rating: 4.0, deliveryTime: 30, location: "Gachibowli" },
  { id: 4, name: "Subway", cuisine: "Salads, Healthy Food", imageUrl: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=800", rating: 4.5, deliveryTime: 20, location: "AS Rao Nagar" },
  { id: 5, name: "KFC", cuisine: "Fried Chicken", imageUrl: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&q=80&w=800", rating: 4.2, deliveryTime: 25, location: "Banjara Hills" },
  { id: 6, name: "Wow! Momo", cuisine: "Tibetan, Authentic", imageUrl: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=800&q=80", rating: 4.4, deliveryTime: 15, location: "Ameerpet" },
  { id: 7, name: "McDonald's", cuisine: "Burgers, Beverages", imageUrl: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800", rating: 4.3, deliveryTime: 20, location: "Miyapur" }
];

const CATEGORIES = [
  { name: "Pizzas", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80" },
  { name: "Burgers", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80" },
  { name: "Biryani", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=300&q=80" },
  { name: "North Indian", img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=300&q=80" },
  { name: "Chinese", img: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=300&q=80" },
  { name: "Cakes", img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=300&q=80" },
  { name: "Ice Cream", img: "https://images.unsplash.com/photo-1576506295286-5cda18df43e7?auto=format&fit=crop&w=300&q=80" },
  { name: "Dosa", img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=300&q=80" },
];

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showHighRated, setShowHighRated] = useState(false);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await api.get('/restaurants');
        if (response.data && Array.isArray(response.data) && response.data.length > 0) {
          setRestaurants(response.data);
          setFilteredRestaurants(response.data);
        } else {
          setRestaurants(MOCK_RESTAURANTS);
          setFilteredRestaurants(MOCK_RESTAURANTS);
        }
      } catch (error) {
        console.error("Error fetching restaurants, using mock data:", error);
        setRestaurants(MOCK_RESTAURANTS);
        setFilteredRestaurants(MOCK_RESTAURANTS);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  useEffect(() => {
    let result = restaurants;
    if (showHighRated) {
      result = result.filter(res => res.rating >= 4.0);
    }
    setFilteredRestaurants(result);
  }, [showHighRated, restaurants]);

  const handleSearch = (query) => {
    const filtered = restaurants.filter(res => 
      res.name.toLowerCase().includes(query.toLowerCase()) ||
      res.cuisine.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredRestaurants(filtered);
  };

  return (
    <main className="container" style={{ marginTop: '0', minHeight: '600px', backgroundColor: 'var(--bg-light)' }}>
      <div className="hero-section" style={{ padding: '60px 0 20px', borderBottom: '1px solid var(--border-color)' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--secondary-color)', marginBottom: '30px', transition: 'color 0.3s ease' }}>
          What's on your mind?
        </h2>
        <div className="categories-scroll" style={{ 
          display: 'flex', 
          gap: '20px', 
          overflowX: 'auto', 
          paddingBottom: '20px',
          msOverflowStyle: 'none',
          scrollbarWidth: 'none'
        }}>
          {CATEGORIES.map((cat, idx) => (
            <div key={idx} className="category-item" style={{ textAlign: 'center', cursor: 'pointer', flexShrink: 0 }}>
              <img src={cat.img} alt={cat.name} style={{ 
                width: '144px', 
                height: '144px', 
                objectFit: 'cover', 
                borderRadius: '50%',
                transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
              }} 
                   onMouseOver={e => e.target.style.transform = 'scale(1.08)'}
                   onMouseOut={e => e.target.style.transform = 'scale(1)'} />
              <p style={{ marginTop: '12px', fontWeight: '700', color: 'var(--text-main)', fontSize: '14px' }}>{cat.name}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div style={{ padding: '40px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h1 style={{ fontSize: '26px', fontWeight: '900', color: 'var(--secondary-color)', transition: 'color 0.3s ease' }}>
            Restaurants with online food delivery in Hyderabad
          </h1>
          <div className="filters" style={{ display: 'flex', gap: '15px' }}>
             <button className="filter-btn">Filter <Percent size={14} style={{ marginLeft: '4px' }} /></button>
             <button className="filter-btn">Sort By</button>
             <button className="filter-btn">Fast Delivery</button>
             <button 
                className="filter-btn" 
                onClick={() => setShowHighRated(!showHighRated)}
                style={{ 
                  backgroundColor: showHighRated ? 'var(--secondary-color)' : 'var(--bg-light)', 
                  color: showHighRated ? '#fff' : 'var(--text-main)' 
                }}
             >
                Ratings 4.0+ {showHighRated && '✓'}
             </button>
          </div>
        </div>
        
        {loading ? (
          <div style={{ padding: '80px', textAlign: 'center', fontSize: '18px', color: 'var(--text-muted)' }}>
            <div className="loader" style={{ marginBottom: '20px' }}>🍳</div>
            Finding the best food for you...
          </div>
        ) : (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(285px, 1fr))', 
            gap: '35px' 
          }}>
            {filteredRestaurants.map(restaurant => (
              <Link key={restaurant.id} to={`/restaurant/${restaurant.id}`} style={{ display: 'block' }}>
                <RestaurantCard restaurant={restaurant} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <ThemeProvider>
      <CartProvider>
        <Router>
          <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg-light)', transition: 'background-color 0.3s ease' }}>
            <Navbar onLoginClick={() => setIsLoginOpen(true)} />
            <div style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/restaurant/:id" element={<RestaurantMenu />} />
                <Route path="/checkout" element={<Checkout />} />
              </Routes>
            </div>
            <Footer />
            <LoginSidebar isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
          </div>
        </Router>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
