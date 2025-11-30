import React from 'react'
import { FaPills, FaHome, FaListUl, FaPlus, FaTrash } from 'react-icons/fa'
import { Link, useLocation } from 'react-router-dom'

function Header() {
  // for styling header link
  const location = useLocation(); // useLocation() is a hook lets you access information about the current URL (location)

  const linkStyle = (path) => ({
    color: location.pathname == path ? "white" : "black", //pathname is a predefined property - it tells you the current path.
  });

  return (
    <nav className='navbar navbar-expand-lg navbar-dark shadow-sm'
         style={{background: "linear-gradient(135deg, #543915, #efba75ff)"}}>
      <div className="container">
        <Link to={'/'} className='navbar-brand d-flex align-items-center'style={{fontWeight: 'bold', letterSpacing: '1px', textShadow: '1px 1px 2px rgba(0,0,0,0.3)', fontSize: '1.5rem'}}><FaPills className='me-2' style={{ color: 'white', fontSize: '1.6rem' }} />MedManager</Link>

        <button className="btn navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navbarNav"><span className="navbar-toggler-icon"></span></button>

        <div className='collapse navbar-collapse' id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li><Link className='nav-link fw-bold' to={'/'} style={linkStyle('/')} ><FaHome className="me-1" /> Home</Link></li>
            <li><Link className='nav-link fw-bold' to={'/medicines'} style={linkStyle('/medicines')} ><FaListUl className="me-1" /> Medicines</Link></li>
            <li><Link className='nav-link fw-bold' to={'/add'} style={linkStyle('/add')} ><FaPlus className="me-1" /> Add Medicines</Link></li>
            <li><Link className='nav-link fw-bold' to={'/history'} style={linkStyle('/history')} ><FaTrash className="me-1" /> Trash</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Header
