import React, { useEffect, useState } from 'react'
import './Navbar.css'
import Logo from '../../assets/Logo.png'
function Navbar() {

  const [Sticky,setSticky] = useState(false);
  useEffect(()=> {
    window.addEventListener('scroll', ()=>{
      window.scrollY > 50 ? setSticky(true) : setSticky(false)

    })
  },[])


  return (
    <nav className={`container ${Sticky ? 'dark-nav' : ''}`}>
        <img src={Logo} alt="" className='logo ' />
        <h1>Gacuba</h1>
        <ul>
            <li>Home</li>
            <li>Gallery</li>
            <li className='dropdown1'>
              <a href="">Education</a>
              <div className="dropdown-content1">
                <a href="">Trades</a>
                <a href="">Staff</a>
              </div>
              </li>
            <li className='dropdown'>
              <a href="">School-Life</a>
              <div className="dropdown-content">
                <a href="#">Entertainments</a>
                <a href="#">Sports</a>
                <a href="#">Student Review</a>
              </div>
              </li>
            <li>About</li>
            <li><button className='btn'>Contact</button></li>
        </ul>
    </nav>  
  )
}

export default Navbar
