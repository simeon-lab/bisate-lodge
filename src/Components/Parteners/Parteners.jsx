import React from 'react';
import './Parteners.css';
import Adpr from '../../assets/Adpr-image.png';
import Nesa from '../../assets/Nesa-image.png';
import Mineduc from '../../assets/mineduc.jpg';
import seemore from '../../assets/seemore.png';
function Parteners() {
  return (
    <div className='parteners-container'>
      <h2 className='our-parteners'>StakeHolders and Partners</h2>

      <p className="partners-text">
        Our stakeholders and partners play a crucial role in our mission to drive
        innovation and deliver impactful solutions. We value their trust, 
        collaboration, <br /> and shared commitment to excellence.
      </p>

      <div className="partners-row">
        <img src={Adpr} alt="this is the Adpr image" className='adpr-img' />
        <img src={Nesa} alt="this is the nesa parteners" className='nesa-img' />
        <img src={Mineduc} alt="this is the mineduc rwanda" className='mineduc-img' />
      </div>
      <div className="seemore-btn">
        <img src={seemore} alt="see more what our customer says" className="seemore-icon" />
        <img src={seemore} alt="see more what our customer says" className="seemore-icon" />
        <img src={seemore} alt="see more what our customer says" className="seemore-icon" />
        <img src={seemore} alt="see more what our customer says" className="seemore-icon" />

      </div>
    </div>
  );
}

export default Parteners;
