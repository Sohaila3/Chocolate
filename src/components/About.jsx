import React from 'react';

const About = () => {
  return (
    <section className="section-padding" style={{ backgroundColor: '#111', position: 'relative' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Text Column */}
        <div style={{ flex: 1, paddingRight: '50px', minWidth: '300px' }} data-aos="fade-right">
          <h4 className="text-gold uppercase">Our Philosophy</h4>
          <h2 className="serif-font" style={{ fontSize: '3rem', margin: '20px 0', color: 'white' }}>
            PURE PASSION, <br/> RAW EMOTION
          </h2>
          <p style={{ color: '#999', lineHeight: '1.8', marginBottom: '30px' }}>
            Just as a steakhouse respects the cut, we respect the bean. Our chocolatiers hand-select every pod from sustainable farms in Ecuador and Ghana.
            <br /><br />
            The result is a symphony of flavors—intense, aromatic, and unforgettably smooth.
          </p>
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Signature_sample.svg" 
            alt="signature" 
            style={{ height: '50px', filter: 'invert(1)' }}
          />
        </div>

        {/* Image Column with Overlap */}
        <div style={{ flex: 1, position: 'relative', minWidth: '300px', marginTop: '50px' }} data-aos="fade-left">
          {/* Main Image in a box */}
          <div style={{ border: '2px solid var(--primary-gold)', padding: '15px' }}>
            <img 
              src="https://images.unsplash.com/photo-1582176604840-35ebba247692?q=80&w=800&auto=format&fit=crop" 
              alt="Chef" 
              style={{ width: '100%', display: 'block' }}
            />
          </div>
          
          {/* Floating Splash PNG */}
          <img 
            src="https://static.vecteezy.com/system/resources/previews/027/291/668/original/milk-splash-isolated-on-transparent-background-png.png" 
            alt="Splash"
            style={{ 
              position: 'absolute', 
              bottom: '-40px', 
              left: '-60px', 
              width: '200px', 
              zIndex: 2,
              filter: 'drop-shadow(0 5px 15px rgba(0,0,0,0.5))'
            }}
          />
        </div>

      </div>
    </section>
  );
};

export default About;