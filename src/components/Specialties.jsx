import React from 'react';

const Card = ({ title, img, price }) => (
  <div style={{ background: '#1a1a1a', padding: '30px', textAlign: 'center', border: '1px solid #333', transition: 'transform 0.3s' }} className="card-hover">
    <img src={img} alt={title} style={{ height: '150px', objectFit: 'contain', marginBottom: '20px' }} />
    <h3 className="serif-font" style={{ color: 'white', fontSize: '1.5rem' }}>{title}</h3>
    <p style={{ color: '#888', margin: '15px 0' }}>Dark chocolate ganache with sea salt.</p>
    <span className="text-gold" style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{price}</span>
  </div>
);

const Specialties = () => {
  return (
    <section className="section-padding" style={{ backgroundColor: '#111' }}>
      <div className="center-text" style={{ marginBottom: '60px' }} data-aos="fade-up">
        <p className="text-gold uppercase">Masterpieces</p>
        <h2 className="serif-font" style={{ fontSize: '3rem' }}>SIGNATURE SELECTION</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', maxWidth: '1200px', margin: '0 auto' }}>
        <Card 
          title="The Noir Truffle" 
          price="$24.00"
          img="https://www.vecteezy.com/png/35654578-ai-generated-pile-of-chocolate-isolated-on-transparent-background"
        />
        <Card 
          title="Caramel Drift" 
          price="$28.00"
          img="https://www.vecteezy.com/png/27182191-melted-chocolate-dripping-isolated-on-a-transparent-background"
        />
        <Card 
          title="Hazelnut Rocher" 
          price="$32.00"
          img="https://www.vecteezy.com/png/10833992-chocolate-bars-with-splash-isolated-on-white-background-with-clipping-path"
        />
      </div>
    </section>
  );
};

export default Specialties;