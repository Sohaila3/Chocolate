import React from 'react';

const ParallaxSection = () => {
  return (
    <section style={{
      height: '50vh',
      backgroundImage: 'url("https://images.unsplash.com/photo-1587268266377-f43334cb7245?q=80&w=1920&auto=format&fit=crop")',
      backgroundAttachment: 'fixed',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative'
    }}>
       <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.7)' }}></div>
       
       <div style={{ zIndex: 2, textAlign: 'center', border: '3px double var(--primary-gold)', padding: '40px 80px' }}>
         <h2 className="serif-font" style={{ fontSize: '3rem', color: 'white', margin: 0 }}>TASTE THE LEGEND</h2>
       </div>
    </section>
  );
};

export default ParallaxSection;