import React from 'react';
import { Search, Percent, HelpCircle, User, ShoppingBag, Sun, Moon, Palette } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

const Navbar = ({ onLoginClick }) => {
  const { cartCount } = useCart();
  const { theme, toggleTheme } = useTheme();

  const getThemeIcon = () => {
    if (theme === 'dark') return <Moon size={20} />;
    if (theme === 'cool') return <Palette size={20} />;
    return <Sun size={20} />;
  };

  const getThemeText = () => {
    if (theme === 'dark') return 'Dark';
    if (theme === 'cool') return 'Cool';
    return 'Light';
  };

  return (
    <header className="navbar" style={{
      backdropFilter: 'blur(10px)',
      backgroundColor: 'var(--glass-bg)',
      borderBottom: '1px solid var(--border-color)'
    }}>
      <div className="container nav-content">
        <div className="logo-section">
          <Link to="/" className="logo" style={{ 
            color: 'var(--primary-color)',
            fontSize: '32px',
            fontWeight: '900',
            letterSpacing: '-1.5px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <ShoppingBag fill="currentColor" size={28} />
            Foody
          </Link>
          <div className="location" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '5px',
            padding: '5px 12px',
            borderRadius: 'var(--border-radius-sm)',
            cursor: 'pointer'
          }}>
            <span style={{ fontWeight: '700', color: 'var(--secondary-color)' }}>Sainikpuri</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Hyderabad, Telangana</span>
          </div>
        </div>
        <nav className="nav-links">
          <div className="nav-item" onClick={toggleTheme} title="Toggle Theme" style={{ padding: '8px', borderRadius: '50%', backgroundColor: 'var(--bg-gray)' }}>
             {getThemeIcon()}
          </div>
          <div className="nav-item">
            <Search size={22} strokeWidth={2.5} />
            <span>Search</span>
          </div>
          <div className="nav-item">
            <Percent size={22} strokeWidth={2.5} />
            <span>Offers</span>
          </div>
          <div className="nav-item">
            <HelpCircle size={22} strokeWidth={2.5} />
            <span>Help</span>
          </div>
          <div className="nav-item" onClick={onLoginClick}>
            <User size={22} strokeWidth={2.5} />
            <span>Sign In</span>
          </div>
          <Link to="/checkout" className="nav-item cart">
            <div className="cart-icon-wrapper">
              <ShoppingBag size={22} strokeWidth={2.5} />
              {cartCount > 0 && <span className="cart-count-badge">{cartCount}</span>}
            </div>
            <span>Cart</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
