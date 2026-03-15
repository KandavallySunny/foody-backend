import React, { useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleInputChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    onSearch(val);
  };

  return (
    <div className="search-bar-container" style={{
      width: '100%',
      maxWidth: '800px',
      margin: '0 auto',
      padding: '24px 0'
    }}>
      <div className="search-input-wrapper" style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: '12px',
        border: '1px solid var(--border-color)',
        boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
        transition: 'all 0.3s ease',
        padding: '2px 8px'
      }}>
        <input 
          type="text" 
          placeholder="Search for restaurants and food" 
          value={query}
          onChange={handleInputChange}
          className="search-input"
          style={{
            width: '100%',
            padding: '16px 20px',
            border: 'none',
            outline: 'none',
            fontSize: '16px',
            fontWeight: '500',
            color: 'var(--secondary-color)',
            background: 'transparent'
          }}
        />
        <div style={{ padding: '0 15px', color: 'var(--text-muted)' }}>
          <SearchIcon size={22} strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
