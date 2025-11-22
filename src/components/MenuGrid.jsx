import React from 'react';
import handleClick from '../utils/handlers';

const Product = ({ img, title, price }) => (
  <div style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer' }} className="menu-item" data-aos="zoom-in">
    <img src={img} alt={title} style={{ width: '100%', height: '400px', objectFit: 'cover', transition: '0.5s' }} />
    <div style={{
      position: 'absolute', bottom: 0, left: 0, width: '100%',
      background: 'linear-gradient(to top, black, transparent)',
      padding: '20px'
    }}>
      <h3 className="title-font" style={{ fontSize: '28px' }}>{title}</h3>
      <span className="text-pop title-font" style={{ fontSize: '24px' }}>${price}</span>
    </div>
  </div>
);

const MenuGrid = () => (
  <section className="section-padding">
    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
      <h4 className="text-pop title-font">Our Collection</h4>
      <h2 className="title-font" style={{ fontSize: '4rem' }}>SWEET TEMPTATIONS</h2>
    </div>
    
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
      <Product title="Dark Lava" price="12.99" img="https://cdn.pixabay.com/photo/2013/09/16/16/50/praline-182861_1280.jpg" />
      <Product title="Golden Hazelnut" price="15.50" img="https://cdn.pixabay.com/photo/2022/09/24/16/10/chocolate-7476669_1280.jpg" />
      <Product title="black Forest" price="16.00" img="https://cdn.pixabay.com/photo/2020/12/04/19/24/dessert-5804153_1280.jpg" />
      <Product title="Milky Way" price="10.00" img="https://cdn.pixabay.com/photo/2018/08/01/11/45/chocolates-3577055_1280.jpg" />
      <Product title="Berry Blast" price="18.00" img="https://media.istockphoto.com/id/1494766888/photo/chocolate-truffles.jpg?s=1024x1024&w=is&k=20&c=ky4msYqtXyquhcKcLeoTrplnucgTzbWbUubHUV4Cqu8=" />
      <Product title="Choco Truffle" price="22.00" img="https://cdn.pixabay.com/photo/2023/11/17/19/07/cookies-8394898_1280.jpg" />
      <Product title="Caramel Drip" price="14.00" img="https://cdn.pixabay.com/photo/2019/02/17/19/17/praline-4002952_1280.jpg" />
    </div>
    
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <button className="btn-pop" onClick={handleClick}>VIEW FULL MENU</button>
    </div>
  </section>
);
export default MenuGrid;