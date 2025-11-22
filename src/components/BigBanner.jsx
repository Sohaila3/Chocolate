import React from 'react';
import handleClick from '../utils/handlers';


const BigBanner = () => (
  <section className="big-banner-video-container" style={{
    padding: '100px 5%',
    // 🚨 تم حذف الخلفية من هنا ووضعها كفيديو
    display: 'flex', 
    alignItems: 'center', 
    flexWrap: 'wrap',
    position: 'relative',
    overflow: 'hidden'
  }}>
    
    {/* 🚨 NEW: Video Background Element */}
    <video 
      autoPlay 
      loop 
      muted 
      playsInline 
      className="banner-video-background"
    >
      <source src="https://res.cloudinary.com/doahplxvl/video/upload/v1763846001/choclate-milk_f1q8tn.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>

    {/* 🚨 NEW: Overlay for better text readability */}
    <div className="banner-video-overlay"></div>

    {/* Left Content */}
    <div style={{ flex: 1, minWidth: '300px', zIndex: 3 }} data-aos="fade-right">
      <h2 className="title-font" style={{ fontSize: '4rem', marginBottom: '20px' }}>
        MELT INTO <br/> <span className="text-pop">THE MOMENT</span>
      </h2>
      <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: '#ccc' }}>
        Discover the true taste of chocolate with our secret recipes passed down through generations.
      </p>
      <button className="btn-pop" style={{ background: 'var(--text-white)', color: 'var(--bg-dark)' }} onClick={handleClick}>READ OUR STORY</button>
    </div>
    
  </section>
);
export default BigBanner;