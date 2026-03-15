import React from 'react';
import { Star } from 'lucide-react';

const RestaurantCard = ({ restaurant }) => {
  return (
    <div className="restaurant-card" style={{
      transition: 'transform 0.2s ease-in-out',
      borderRadius: 'var(--border-radius-md)',
      overflow: 'hidden'
    }}>
      <div className="card-image" style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '5/3',
        borderRadius: 'var(--border-radius-lg)',
        overflow: 'hidden',
        boxShadow: 'inset 0 0 40px rgba(0,0,0,0.1)'
      }}>
        <img src={restaurant.imageUrl} alt={restaurant.name} style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transition: 'transform 0.5s ease'
        }} />
        <div className="delivery-badge" style={{
          position: 'absolute',
          bottom: '0',
          left: '0',
          right: '0',
          padding: '40px 12px 10px',
          background: 'linear-gradient(rgba(27,30,36,0), rgba(27,30,36,0.95))',
          color: '#fff',
          fontWeight: '900',
          fontSize: '18px',
          textTransform: 'uppercase'
        }}>
          {restaurant.deliveryTime} mins
        </div>
      </div>
      <div className="card-info" style={{ padding: '12px 4px' }}>
        <h3 style={{ 
          fontSize: '18px', 
          fontWeight: '800', 
          color: 'var(--secondary-color)',
          marginBottom: '2px',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}>{restaurant.name}</h3>
        <div className="card-footer" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <div className={`rating-badge ${restaurant.rating >= 4 ? 'high' : 'medium'}`} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            backgroundColor: restaurant.rating >= 4 ? 'var(--accent-color)' : '#db7c38',
            color: '#fff',
            padding: '2px 6px',
            borderRadius: '4px',
            fontSize: '13px',
            fontWeight: '900'
          }}>
            <Star size={12} fill="currentColor" />
            <span>{restaurant.rating}</span>
          </div>
          <div className="dot" style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--text-muted)' }}></div>
          <div style={{ fontWeight: '700', fontSize: '14px', color: 'var(--text-main)' }}>{restaurant.deliveryTime} mins</div>
        </div>
        <div className="cuisine text-muted" style={{ 
          fontSize: '14px', 
          color: 'var(--text-muted)',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}>{restaurant.cuisine}</div>
        <div className="location text-muted" style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{restaurant.location}</div>
      </div>
    </div>
  );
};

export default RestaurantCard;
