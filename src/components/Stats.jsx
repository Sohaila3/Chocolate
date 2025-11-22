import React from 'react';

const StatItem = ({ num, text }) => (
  <div style={{ textAlign: 'center' }}>
    <h2 className="title-font text-pop" style={{ fontSize: '4rem', margin: 0 }}>{num}</h2>
    <p style={{ letterSpacing: '2px' }}>{text}</p>
  </div>
);

const Stats = () => (
  <section style={{ background: '#000', padding: '80px 5%', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
    <StatItem num="50+" text="VARIANTS" />
    <StatItem num="2005" text="SINCE" />
    <StatItem num="15k" text="HAPPY CLIENTS" />
  </section>
);
export default Stats;