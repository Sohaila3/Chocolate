import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Footer from '../components/Footer';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    // simple simulated submit
    alert('شكراً! تم استلام رسالتك.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div>
      <header style={{ padding: '100px 5%', textAlign: 'center', background: 'linear-gradient(180deg,#120806, #090505)', color: '#fff' }}>
        <h4 className="text-pop title-font" style={{ color: '#f1c0b9', marginBottom: '10px' }}>GET IN TOUCH</h4>
        <h1 className="title-font" style={{ fontSize: '3rem', marginBottom: '10px' }}>Contact Us</h1>
        <p style={{ color: '#ddd', maxWidth: 900, margin: '0 auto' }}>Questions, custom orders or catering requests — drop us a message and we’ll get back to you.</p>
      </header>

      <section style={{ padding: '60px 5%', background: '#0b0b0b' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 40, alignItems: 'start' }}>
          <form onSubmit={handleSubmit} data-aos="fade-right">
            <input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required />
            <input name="email" placeholder="Email Address" value={form.email} onChange={handleChange} type="email" required />
            <textarea name="message" placeholder="Your Message" rows={6} value={form.message} onChange={handleChange} required />
            <button className="btn-pop">SEND MESSAGE</button>
          </form>

          <div style={{ color: '#ddd' }} data-aos="fade-left">
            <h3 className="title-font">Visit Us</h3>
            <p>123 Choco St, Cairo, Egypt</p>
            <p>Phone: +20 1007375912</p>
            <p>Email: info@chocolate.example</p>

            <div style={{ marginTop: 30 }}>
              <h4 className="title-font">Opening Hours</h4>
              <p>Mon - Fri: 9:00 AM - 9:00 PM</p>
              <p>Sat - Sun: 10:00 AM - 11:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
