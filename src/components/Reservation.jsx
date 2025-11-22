import React from 'react';

const Reservation = () => {
  return (
    <section className="section-padding" style={{ 
      background: 'url("https://cdn.pixabay.com/photo/2015/05/21/20/47/chocolate-777881_1280.jpg")',
      backgroundSize: 'cover',
      position: 'relative'
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.8)' }}></div>
      
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '800px', margin: '0 auto', textAlign: 'center' }} data-aos="zoom-in">
        <h2 className="title-font" style={{ fontSize: '3.5rem', marginBottom: '10px' }}>
          BOOK A <span className="text-pop">BOX</span>
        </h2>
        <p style={{ marginBottom: '40px', color: '#ccc' }}>Pre-order your special gift box for upcoming occasions.</p>
        
        <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Email Address" />
          <input type="text" placeholder="Phone Number" />
          <select style={{ color: '#aaa' }}>
             <option>Select Box Type</option>
             <option>Luxury Mix (24pcs)</option>
             <option>Dark Noir (12pcs)</option>
             <option>White Fantasy (12pcs)</option>
          </select>
          <textarea placeholder="Special Request" style={{ gridColumn: 'span 2', height: '100px' }}></textarea>
          <button type="button" className="btn-pop" style={{ gridColumn: 'span 2', width: '100%' }}>CONFIRM BOOKING</button>
        </form>
      </div>
    </section>
  );
};

export default Reservation;