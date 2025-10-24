import React from 'react'
import '../../src/index.css'

import { NavLink, useNavigate } from 'react-router-dom'


function Navbar() {

    const navigate = useNavigate();

    function clickHandler(e){
        navigate('/about', {replace: true})
    }
    
  return (
    <div className='navbar'>
        <div className='logo'>
            <img src='/company.webp' alt="logo" />
        </div>
        
        <ul>
            <NavLink to={'/'}><li>Home</li></NavLink>
            <NavLink to={'/products'}><li>Products</li></NavLink>
            <NavLink to={'/about'}><li>About</li></NavLink>
            <NavLink to={'/contact'}> <li>Contact</li></NavLink>
            <NavLink to={'/jobs'}> <li>Jobs</li></NavLink>
        </ul>
        <button onClick={clickHandler}>Get Started</button>
    </div>
  )
}

export default Navbar