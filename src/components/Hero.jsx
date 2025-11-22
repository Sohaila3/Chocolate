import React, { useEffect, useState } from 'react'; // Added useState
import AOS from 'aos';
import 'aos/dist/aos.css';
import handleClick from '../utils/handlers';
import cinnamonSticksImage from '../assets/cinnamon-stick.png'; // fixed: correct filename/path

const Hero = () => {
  // State to store the calculated scroll position for parallax
  const [scrollPosition, setScrollPosition] = useState(0); 

  // (image import used directly below)

  // Function to calculate image movement based on scroll
  const handleScroll = () => {
    // Read scroll Y and divide by a negative factor (e.g., -5) 
    // Negative factor ensures: Scroll Down (scrollY+) -> Image moves Left (translateX-)
    // Scroll Up (scrollY-) -> Image moves Right (translateX is closer to 0)
    setScrollPosition(window.scrollY / -5); 
  };

  useEffect(() => {
    AOS.init({ duration: 1000 });
    
    // Attach the scroll listener to the window
    window.addEventListener('scroll', handleScroll);
    
    // Cleanup function: Crucial to remove the listener when the component unmounts
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []); // Empty dependency array means this runs only on mount and unmount

  return (
    <header style={{
      height: '100vh',
      backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.2)), url("https://cdn.pixabay.com/photo/2014/10/23/16/50/cocoa-beans-499970_1280.jpg")',
      backgroundSize: '130%', 
      backgroundPosition: 'top 30% right 10%', 
      display: 'flex', 
      alignItems: 'center', 
      padding: '0 5%',
      position: 'relative',
      overflow: 'hidden' 
    }}>
      <div data-aos="fade-right" style={{ maxWidth: '700px', zIndex: 2 }}>
        <h3 className="text-pop title-font" style={{ fontSize: '30px', marginBottom: '10px' }}>Best in Town</h3>
        <h1 className="title-font" style={{ fontSize: '6rem', lineHeight: '1', marginBottom: '30px' }}>
          TASTE THE <br/> <span style={{ WebkitTextStroke: '2px white', color: 'transparent' }}>HAPPINESS</span>
        </h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '40px', color: '#ddd' }}>
          Chocolate is not just food, it’s an emotion. Experience the finest Belgian cocoa crafted to perfection. Get 20% off your first order.
        </p>
        <button className="btn-pop" onClick={handleClick}>ORDER NOW</button>
      </div>

      {/* Drip Decoration (Existing element) */}
      <img 
        src="https://cdn.pixabay.com/photo/2020/02/14/14/19/ice-cream-4848501_1280.jpg" 
        alt="Drip"
        style={{ position: 'absolute', bottom: '-5px', left: 0, width: '100%', zIndex: 1 }}
      />
      
      {/* NEW: Animated Cinnamon Image with Parallax */}
      <img 
        // 🚨 FIX 2: استخدمي متغير الـ import مباشرة هنا
        src={cinnamonSticksImage} 
        alt="Cinnamon Sticks for parallax effect"
        style={{
          position: 'absolute',
          // 🚨 FIX 3: نضعها في الأسفل تمامًا لتكون بين القسمين
          bottom: '-50px', 
          right: '50px', 
          width: '350px', 
          zIndex: 4, 
          opacity: 0.9,
          // APPLY PARALLAX TRANSFORM
          transform: `translateX(${scrollPosition}px)`, 
          transition: 'none', 
        }}
      />
    </header>
  );
};
export default Hero;