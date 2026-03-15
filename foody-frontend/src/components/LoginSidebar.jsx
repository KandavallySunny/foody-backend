import React, { useState } from 'react';
import { X } from 'lucide-react';

const LoginSidebar = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="sidebar-overlay" onClick={onClose}>
      <div className="sidebar-content" onClick={(e) => e.stopPropagation()}>
        <div className="sidebar-header">
          <X className="close-icon" onClick={onClose} />
          <div className="auth-toggle">
            <h2>{isLogin ? 'Login' : 'Sign up'}</h2>
            <p>or <span className="auth-switch" onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'create an account' : 'login to your account'}
            </span></p>
          </div>
          <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_100,h_100,c_fill/Image-login_btpq7r" alt="auth" className="auth-image" />
        </div>
        
        <form className="auth-form" onSubmit={(e) => e.preventDefault()} style={{ marginTop: '40px' }}>
          <div className="form-group" style={{ position: 'relative', marginBottom: '10px' }}>
            <input type="text" placeholder="Phone number" className="auth-input" style={{
              width: '100%',
              padding: '25px 20px',
              border: '1px solid #d4d5d9',
              fontSize: '17px',
              fontWeight: '600',
              outline: 'none',
              transition: 'all 0.3s ease'
            }} />
          </div>
          {!isLogin && (
            <>
              <div className="form-group" style={{ marginBottom: '10px' }}>
                <input type="text" placeholder="Name" className="auth-input" style={{
                  width: '100%',
                  padding: '25px 20px',
                  border: '1px solid #d4d5d9',
                  fontSize: '17px',
                  fontWeight: '600',
                  outline: 'none'
                }} />
              </div>
              <div className="form-group" style={{ marginBottom: '10px' }}>
                <input type="email" placeholder="Email" className="auth-input" style={{
                  width: '100%',
                  padding: '25px 20px',
                  border: '1px solid #d4d5d9',
                  fontSize: '17px',
                  fontWeight: '600',
                  outline: 'none'
                }} />
              </div>
            </>
          )}
          <button className="auth-submit-btn" style={{
            width: '100%',
            backgroundColor: 'var(--primary-color)',
            color: '#fff',
            padding: '18px',
            fontSize: '16px',
            fontWeight: '900',
            marginTop: '20px',
            borderRadius: '4px',
            boxShadow: '0 2px 8px rgba(252, 128, 25, 0.3)'
          }}>
            {isLogin ? 'LOGIN' : 'CONTINUE'}
          </button>
          <p className="terms" style={{ fontSize: '12px', color: '#7e808c', marginTop: '12px', textAlign: 'left', lineHeight: '1.4' }}>
            By clicking on Login, I accept the <span style={{ fontWeight: '700', color: '#3d4152' }}>Terms & Conditions & Privacy Policy</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginSidebar;
