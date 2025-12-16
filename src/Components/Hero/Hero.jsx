import React from 'react'
import './Hero.css'
import arrow_image from '../../assets/arrow.png'
const Hero = () => {
  return (
    <div className='hero container'>
      <div className="hero-text">
        <h1>Conenect with Learining Science Skills and More</h1>
        <p>Join Group scoloire Gacuba 2A To Gain Knowledge,Join Gacuba today and unlock your potential with our comprehensive learning resources, expert guidance, and vibrant community. Your journey to success starts here!</p>
        <button className='btn'>Get Started <img src={arrow_image} alt="" /></button>          
      </div>
    </div>
  )
}

export default Hero
