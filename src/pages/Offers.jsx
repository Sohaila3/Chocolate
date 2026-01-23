import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Footer from '../components/Footer';

const OfferCard = ({ title, subtitle, img }) => (
  <div data-aos="fade-up" style={{ background: '#1a0f0c', borderRadius: 8, overflow: 'hidden' }}>
    <img src={img} alt={title} style={{ width: '100%', height: 220, objectFit: 'cover' }} />
    <div style={{ padding: 20 }}>
      <h3 className="title-font" style={{ marginBottom: 6 }}>{title}</h3>
      <p style={{ color: '#cfc6c1' }}>{subtitle}</p>
    </div>
  </div>
);

const Offers = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div>
      <header style={{ padding: '100px 5%', textAlign: 'center', background: 'linear-gradient(180deg,#1a0f0c, #0b0706)', color: '#fff' }}>
        <h4 className="text-pop title-font" style={{ color: '#f1c0b9', marginBottom: '10px' }}>SPECIAL OFFERS</h4>
        <h1 className="title-font" style={{ fontSize: '3rem', marginBottom: '10px' }}>Treat Yourself — Today</h1>
        <p style={{ color: '#ddd', maxWidth: 900, margin: '0 auto' }}>Seasonal discounts and bundle deals on our bestselling chocolates and pastries. Limited time only.</p>
      </header>

      <section style={{ padding: '60px 5%', background: '#0b0b0b' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
          <OfferCard title="Summer Bundle - 30% Off" subtitle="Assorted truffles and pralines in a gift box." img="https://cdn.pixabay.com/photo/2016/11/18/22/17/chocolate-1835436_1280.jpg" />
          <OfferCard title="Buy 2 Get 1" subtitle="Choose any three pastries — pay for two." img="https://cdn.pixabay.com/photo/2016/11/29/05/13/chocolate-1869904_1280.jpg" />
          <OfferCard title="Free Delivery" subtitle="On orders over $50 within the city." img="https://cdn.pixabay.com/photo/2017/09/02/13/44/chocolate-2706623_1280.jpg" />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Offers;
