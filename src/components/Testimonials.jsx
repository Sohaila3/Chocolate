import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';
// استيراد الفيديو مباشرة هنا


const ReviewCard = ({ name, text }) => (
  <div style={{ background: '#1a1a1a', padding: '40px', borderLeft: '4px solid var(--primary-pop)' }} data-aos="fade-up">
    <FaQuoteLeft className="text-pop" size={30} />
    <p style={{ margin: '20px 0', lineHeight: '1.6', fontStyle: 'italic' }}>"{text}"</p>
    <h4 className="title-font" style={{ color: 'white' }}>- {name}</h4>
  </div>
);

// ***** الكومبوننت الجديد الذي يحتوي على الفيديو و الشهادات *****
const Testimonials = () => {
  return (
    <section className="section-padding" style={{ background: '#111' }}>
      
      <div className="center-text" style={{ marginBottom: '60px' }}>
        <p className="text-pop title-font">What They Say</p>
        <h2 className="title-font" style={{ fontSize: '3rem' }}>CUSTOMER LOVE</h2>
      </div>

      {/* حاوية الـ Grid التي تحتوي على الفيديو والشهادات */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '50px', alignItems: 'start' }}>
        
        {/* 1. قسم الفيديو (الريل) */}
        <div 
            className="reel-video-container" 
            data-aos="fade-right"
            style={{ 
                position: 'relative', // للحفاظ على تدفق المستند
                height: '600px', // ارتفاع ثابت للريل
                overflow: 'hidden',
                borderRadius: '10px', // لإعطائه شكل الريل الحديث
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
            }}
        >
            <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                src="https://res.cloudinary.com/doahplxvl/video/upload/v1763845203/chocolate-cookies_omsohe.mp4"
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover', // يغطي المساحة بالكامل
                    display: 'block',
                }}
            />
            {/* Overlay تظليل خفيف */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(0, 0, 0, 0.1)', 
                zIndex: 1, 
            }} />
        </div>

        {/* 2. قسم الشهادات */}
        <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '30px' 
        }}>
            <ReviewCard name="Sarah Jenkins" text="The Dark Lava cake is absolutely out of this world. The best chocolate experience I have ever had!" />
            <ReviewCard name="Michael Roe" text="Premium packaging, fast delivery, and the taste is just pure luxury. Highly recommended." />
            <ReviewCard name="Emily Blunt" text="I ordered the gift box for my anniversary, and it was perfect. Thank you ChocoKing!" />
        </div>

      </div> {/* نهاية حاوية الـ Grid */}
    </section>
  );
};

export default Testimonials;