import React, { useState, useEffect } from 'react';
import { FaShoppingCart, FaPhoneAlt, FaMapMarkerAlt, FaBars, FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import handleClick from '../utils/handlers'; 

const Navbar = () => {
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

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
        <Link to="/" className="title-font" style={{ fontSize: '28px', fontWeight: 'bold', color: 'var(--text-white)', textDecoration: 'none', transition: 'none' }}>
          CHOCO<span className="text-pop">LATE</span>
        </Link>
        
        {/* Menu Items */}
        <ul style={{ display: 'flex', gap: '25px', listStyle: 'none', fontWeight: 'bold', alignItems: 'center' }} className="desktop-only">
          <li style={{ color: 'var(--primary-pop)', cursor: 'pointer' }}><Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>HOME</Link></li>
          <li style={{ cursor: 'pointer' }}><Link to="/menu" style={{ color: 'inherit', textDecoration: 'none' }}>MENU</Link></li>
          <li style={{ cursor: 'pointer' }}><Link to="/offers" style={{ color: 'inherit', textDecoration: 'none' }}>OFFERS</Link></li>
          <li style={{ cursor: 'pointer' }}><Link to="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>CONTACT</Link></li>
          
          {/* تصغير أيقونة السلة */}
          <FaShoppingCart size={20} className="text-pop" style={{ cursor: 'pointer' }} onClick={handleClick} />
        </ul>
        
        {/* تصغير أيقونة القائمة الجانبية */}
        <FaBars size={22} color="var(--text-white)" style={{ cursor: 'pointer' }} onClick={() => setMobileOpen(true)} className="mobile-only" />
      </div>

      {/* Mobile menu overlay */}
      <div className={`mobile-menu-backdrop ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen(false)} />
      <aside className={`mobile-menu ${mobileOpen ? 'open' : ''}`} aria-hidden={!mobileOpen}>
        <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><FaTimes size={20} /></button>
        <nav style={{ padding: '30px 20px' }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '18px', padding: 0 }}>
            <li><Link to="/" onClick={() => setMobileOpen(false)} style={{ color: 'var(--text-white)', textDecoration: 'none', fontWeight: '700' }}>HOME</Link></li>
            <li><Link to="/menu" onClick={() => setMobileOpen(false)} style={{ color: 'var(--text-white)', textDecoration: 'none', fontWeight: '700' }}>MENU</Link></li>
            <li><Link to="/offers" onClick={() => setMobileOpen(false)} style={{ color: 'var(--text-white)', textDecoration: 'none', fontWeight: '700' }}>OFFERS</Link></li>
            <li><Link to="/contact" onClick={() => setMobileOpen(false)} style={{ color: 'var(--text-white)', textDecoration: 'none', fontWeight: '700' }}>CONTACT</Link></li>
          </ul>

          <div style={{ marginTop: 30 }}>
            <button onClick={handleClick} className="btn-pop" style={{ padding: '10px 18px', fontSize: 14 }}>RESERVATION</button>
          </div>
        </nav>
      </aside>
    </nav>
  );
};
export default Navbar;