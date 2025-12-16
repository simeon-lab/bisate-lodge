import React from "react";
import './Testimony.css';
import student2 from '../../assets/student1.png'; 
import student1 from '../../assets/student2.png';
import parent2 from '../../assets/parent2.png';
import seemore from '../../assets/seemore.png';
const Testimony = () => {
  return (
    <>
    <h2 className="testomony-title">What Our Students & Parents Say</h2>
    <p className="testimony-para">Hear from our amazing community about their experiences</p>
    <div className="testimony-card">
      <div className="testimony-header">
        <img src={student2} alt="Simeon programmer" className="student-photo" />
        <div className="student-info">
          <h3 className="student-name">Simeon programmer</h3>
          <p className="student-role">STUDENT</p>
        </div>
      </div>
      <div className="stars">★★★★★</div>
      <p className="quote">
        The Teachers here are amazing! they really care about helping us understand and grow. I’ve improved so much this year.
      </p>
    </div>
    <div className="testimony-card2">
      
      <div className="testimony-header">
        <img src={student1} alt="Simeon programmer" className="student-photo" />
        <div className="student-info">
          <h3 className="student-name">Simeon programmer</h3>
          <p className="student-role">STUDENT</p>
        </div>
      </div>
      <div className="stars">★★★★★</div>
      <p className="quote">
        The Teachers here are amazing! they really care about helping us understand and grow. I’ve improved so much this year.
      </p>
    </div>
    <div className="testimony-card3">
      
      <div className="testimony-header">
        <img src={parent2} alt="Simeon programmer" className="student-photo" />
        <div className="student-info">
          <h3 className="student-name">Simeon programmer</h3>
          <p className="student-role">STUDENT</p>
        </div>
      </div>
      <div className="stars">★★★★★</div>
      <p className="quote">
        The Teachers here are amazing! they really care about helping us understand and grow. I’ve improved so much this year.
      </p>
    </div>
    <div className="seemore-container">
    <img src={seemore} alt="see more what our customer says" className="seemore-icon" />
    <img src={seemore} alt="see more what our customer says" className="seemore-icon" />
    <img src={seemore} alt="see more what our customer says" className="seemore-icon" />
    <img src={seemore} alt="see more what our customer says" className="seemore-icon" />
    <img src={seemore} alt="see more what our customer says" className="seemore-icon" />
    <img src={seemore} alt="see more what our customer says" className="seemore-icon" />
    </div>
    </>
  );
};

export default Testimony;