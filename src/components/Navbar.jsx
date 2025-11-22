import React, { useState, useEffect } from 'react';
import { FaShoppingCart, FaPhoneAlt, FaMapMarkerAlt, FaBars } from 'react-icons/fa';
import handleClick from '../utils/handlers'; 

const Navbar = () => {
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const handleScroll = () => {
    if (window.scrollY < 120) { 
        setIsNavbarVisible(true);
    } 
    else if (window.scrollY < lastScrollY) { 
      setIsNavbarVisible(true);
    } 
    else if (window.scrollY > lastScrollY) { 
      setIsNavbarVisible(false);
    }
    
    setLastScrollY(window.scrollY);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return (
    <nav className="main-navbar" style={{ 
        height: '120px', 
        backgroundColor: 'transparent', 
        transition: 'transform 0.3s ease-in-out', 
        transform: isNavbarVisible ? 'translateY(0)' : 'translateY(-100%)',
    }}>
      
      {/* 1. Top Bar (Information) - مرئي مع حجم أصغر */}
      <div className="top-bar" style={{ 
        display: 'flex', 
        backgroundColor: 'rgba(18, 11, 6, 0.7)', 
        borderBottom: '1px solid rgba(62, 39, 35, 0.5)', 
        color: 'var(--text-gray)', 
        padding: '5px 50px', 
        fontSize: '12px', 
      }}>
        <div style={{ display: 'flex', gap: '15px' }}>
          <span><FaMapMarkerAlt className="text-pop" /> 123 Choco St, Cairo, Egypt</span>
          <span><FaPhoneAlt className="text-pop" /> +20 1007375912</span>
        </div>
        <div>
          <button onClick={handleClick} className="btn-pop" style={{ padding: '5px 15px', fontSize: '12px', margin: 0, clipPath: 'none' }}>
            RESERVATION
          </button>
        </div>
      </div>
      
      {/* 2. Main Nav Bar (Logo, Menu, Cart) - حجم أصغر */}
      <div style={{
        padding: '15px 50px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        background: 'transparent', 
        transition: 'none'
      }}>
        {/* Logo */}
        <a href="/" onClick={handleClick} className="title-font" style={{ fontSize: '28px', fontWeight: 'bold', color: 'var(--text-white)', textDecoration: 'none', transition: 'none' }}>
          CHOCO<span className="text-pop">LATE</span>
        </a>
        
        {/* Menu Items */}
        <ul style={{ display: 'flex', gap: '25px', listStyle: 'none', fontWeight: 'bold', alignItems: 'center' }} className="desktop-only">
          <li style={{ color: 'var(--primary-pop)', cursor: 'pointer' }} onClick={handleClick}>HOME</li>
          <li style={{ cursor: 'pointer' }} onClick={handleClick}>MENU</li>
          <li style={{ cursor: 'pointer' }} onClick={handleClick}>OFFERS</li>
          <li style={{ cursor: 'pointer' }} onClick={handleClick}>CONTACT</li>
          
          {/* تصغير أيقونة السلة */}
          <FaShoppingCart size={20} className="text-pop" style={{ cursor: 'pointer' }} onClick={handleClick} />
        </ul>
        
        {/* تصغير أيقونة القائمة الجانبية */}
        <FaBars size={22} color="var(--text-white)" style={{ cursor: 'pointer' }} onClick={handleClick} className="mobile-only" />
      </div>
    </nav>
  );
};
export default Navbar;