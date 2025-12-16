import React from 'react'
import './About.css'
import About_image from '../../assets/about-img.png'
function About() {
  return (
    <div className='about'>
      <div className="about-us">
        <img src={About_image} alt="This is About gs gacuba image" />
        <div className="about-text">
          <h1 className='h1'>About Us</h1>
          <h2>Welcome To G.S Gacuba 2A</h2>
            <p>Gacuba 2A is science secobsary school is a premier education institution <br />
               dedicated to fostering the practical skills and theoritical knwledge <br />
               tdedicated to fostering the practical skills and theoritical knwledge <br />
               dedicated to fostering the practical skills and theoritical  <br /><br />
               Welcome To Gs gacuba 2AS , ypou gateeway to bundles learning <br />
               Welcome To Gs gacuba 2AS , ypou gateeway to bundles learning opportinuties <br />
               Welcome To Gs gacuba 2AS , ypou gateeway to bundles learning opportinuties. <br />
                </p><br />
            <p className='mpc'>MATHEMATICS PHYISCIS COMPUTER  <span>(MPC)</span></p>
            <p className='hgl'>HISTORY GEOGRAPHY LITERATURE  <span>(HGL)</span></p>
        </div>
      </div>
    </div>
  )
}

export default About
