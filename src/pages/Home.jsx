import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Import All Components
import Hero from '../components/Hero';
import Features from '../components/Features';
import BigBanner from '../components/BigBanner';
import MenuGrid from '../components/MenuGrid';
import ProcessVideo from '../components/ProcessVideo';
import Testimonials from '../components/Testimonials';
import Reservation from '../components/Reservation';
import Stats from '../components/Stats';
import Footer from '../components/Footer';

const Home = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Features (Icons) */}
      <Features />

      {/* 3. Big Story Banner */}
      <BigBanner />

      {/* 4. Menu Grid (Products) */}
      <MenuGrid />

      {/* 5. NEW: Video Process Section */}
      <ProcessVideo />

      {/* Floating Parallax Divider */}
      <div style={{ height: '300px', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
         <h1 className="title-font" style={{ fontSize: '8vw', color: '#1a1a1a', whiteSpace: 'nowrap' }}>
           CHOCOLATE LOVERS ONLY
         </h1>
      </div>

      {/* 6. NEW: Testimonials */}
      <Testimonials />

      {/* 7. Stats */}
      <Stats />
      
      {/* 8. NEW: Reservation Form */}
      <Reservation />

      {/* 9. Footer */}
      <Footer />
    </div>
  );
};

export default Home;
