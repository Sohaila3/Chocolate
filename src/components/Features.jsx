import React from 'react';
import { FaShippingFast, FaStar, FaLeaf } from 'react-icons/fa';

const FeatureCard = ({ icon, title }) => (
  <div style={{ background: '#1f1f1f', padding: '40px', textAlign: 'center', borderBottom: '4px solid var(--primary-pop)' }} data-aos="fade-up">
    <div style={{ color: 'var(--primary-pop)', fontSize: '50px', marginBottom: '20px' }}>{icon}</div>
    <h3 className="title-font" style={{ fontSize: '24px' }}>{title}</h3>
    <p style={{ color: '#888', marginTop: '10px' }}>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
  </div>
);

const Features = () => (
  <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', padding: '50px 5%' }}>
    <FeatureCard icon={<FaShippingFast />} title="FAST DELIVERY" />
    <FeatureCard icon={<FaLeaf />} title="100% ORGANIC" />
    <FeatureCard icon={<FaStar />} title="PREMIUM TASTE" />
  </section>
);
export default Features;