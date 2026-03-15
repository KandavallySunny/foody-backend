import React from 'react';
import { Plus, Minus } from 'lucide-react';

const MenuItem = ({ item, onAdd, onRemove, quantity }) => {
  return (
    <div className="menu-item-card" style={{
      display: 'flex',
      justifyContent: 'space-between',
      padding: '24px 0',
      borderBottom: '1px solid var(--border-color)',
      gap: '40px'
    }}>
      <div className="item-details" style={{ flex: 1 }}>
        <div style={{ marginBottom: '8px' }}>
          {item.isVeg ? (
            <div className="veg-icon" style={{ 
              width: '16px', 
              height: '16px', 
              border: '2px solid var(--accent-color)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              borderRadius: '2px'
            }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-color)' }}></div>
            </div>
          ) : (
            <div className="non-veg-icon" style={{ 
              width: '16px', 
              height: '16px', 
              border: '2px solid #e43b4f', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              borderRadius: '2px'
            }}>
              <div style={{ width: '0', height: '0', borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderBottom: '8px solid #e43b4f' }}></div>
            </div>
          )}
        </div>
        <h3 className="item-name" style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>{item.name}</h3>
        <div className="item-price" style={{ fontWeight: '600', fontSize: '15px', marginBottom: '12px' }}>₹{item.price}</div>
        <p className="item-description text-muted" style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.4' }}>{item.description}</p>
      </div>
      <div className="item-image-wrapper" style={{ position: 'relative', width: '156px', height: '144px', flexShrink: 0 }}>
        <img src={item.imageUrl} alt={item.name} className="item-image" style={{ 
          width: '100%', 
          height: '100%', 
          objectFit: 'cover', 
          borderRadius: 'var(--border-radius-md)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)' 
        }} />
        <div className="add-button-container" style={{
          position: 'absolute',
          bottom: '-12px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '120px'
        }}>
          {quantity > 0 ? (
            <div className="quantity-selector" style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: '#fff',
              color: 'var(--accent-color)',
              fontWeight: '800',
              border: '1px solid var(--border-muted)',
              borderRadius: '8px',
              padding: '8px 12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
              <button 
                onClick={() => onRemove(item)} 
                style={{ background: 'none', color: 'var(--accent-color)', display: 'flex', alignItems: 'center' }}
              >
                <Minus size={18} strokeWidth={3} />
              </button>
              <span style={{ fontSize: '16px' }}>{quantity}</span>
              <button 
                onClick={() => onAdd(item)} 
                style={{ background: 'none', color: 'var(--accent-color)', display: 'flex', alignItems: 'center' }}
              >
                <Plus size={18} strokeWidth={3} />
              </button>
            </div>
          ) : (
            <button className="add-btn" onClick={() => onAdd(item)} style={{
              width: '100%',
              backgroundColor: '#fff',
              color: 'var(--accent-color)',
              fontWeight: '800',
              border: '1px solid var(--border-muted)',
              borderRadius: '8px',
              padding: '10px 0',
              fontSize: '18px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              transition: 'all 0.2s ease'
            }}
            onMouseOver={e => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 16px rgba(0,0,0,0.15)';
            }}
            onMouseOut={e => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
            }}>
              ADD
            </button>
          )}
          <div style={{ textAlign: 'center', fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>Customisable</div>
        </div>
      </div>
    </div>
  );
};

export default MenuItem;
