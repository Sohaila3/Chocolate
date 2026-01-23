import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import MenuGrid from '../components/MenuGrid';
import Footer from '../components/Footer';

const Menu = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div>
      <section style={{
        padding: '120px 5%',
        textAlign: 'center',
        color: '#fff',
        position: 'relative',
        backgroundImage: 'url(https://cdn.pixabay.com/photo/2022/09/24/16/10/chocolate-7476669_1280.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}>

        {/* Overlay for better text readability */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.55)', zIndex: 1 }} />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '1000px', margin: '0 auto' }}>
          <h4 className="text-pop title-font" style={{ color: '#f1c0b9', marginBottom: '10px' }}>OUR MENU</h4>
          <h1 className="title-font" style={{ fontSize: '3.6rem', color: '#fff', marginBottom: '20px' }}>Explore Our Delicious Selection</h1>
          <p style={{ color: '#ddd', maxWidth: '900px', margin: '0 auto' }}>Handmade chocolates, pastries and seasonal specialties crafted fresh daily. Click any item to learn more.</p>
        </div>
      </section>

      <div style={{ padding: '60px 5%', background: '#0b0b0b' }}>
        <MenuGrid />
      </div>

      <Footer />
    </div>
  );
};

export default Menu;
