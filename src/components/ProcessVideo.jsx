import React from 'react';
import { FaPlay } from 'react-icons/fa';

const ProcessVideo = () => {
  return (
    <section style={{
      height: '60vh',
      background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://cdn.pixabay.com/photo/2022/10/14/14/38/dough-7521444_1280.jpg")',
      backgroundAttachment: 'fixed', // Parallax effect
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center'
    }}>
      <div className="play-btn" data-aos="zoom-in">
        <FaPlay color="white" size={24} style={{ marginLeft: '5px' }} />
      </div>
      <h2 className="title-font" style={{ fontSize: '4rem', marginTop: '30px' }} data-aos="fade-up">
        THE MAKING OF <br /> <span className="text-pop">PERFECTION</span>
      </h2>
      <p style={{ maxWidth: '600px', color: '#ddd', marginTop: '20px' }} data-aos="fade-up">
        Watch how our master chocolatiers transform raw cocoa beans into edible art using traditional Belgian techniques.
      </p>
    </section>
  );
};

export default ProcessVideo;