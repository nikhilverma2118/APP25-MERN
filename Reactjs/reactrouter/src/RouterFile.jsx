import React from 'react'
import { Link } from 'react-router-dom'

function RouterFile() {
  return (
    <>
      {/* <Link to='/'>Home</Link>
      <Link to='/about'>about</Link>
      <Link to='/contact'>Contact</Link>
      <Link to='/contact/contactus'>Contact us</Link> */}



      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Navbar
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav gap-4 ">
              <Link className='text-dark' to='/'>Home</Link>
              <Link  className='text-dark'to='/about'>about</Link>
              <Link className='text-dark' to='/contact'>Contact</Link>
              <Link  className='text-dark'to='/contact/contactus'>Contact us</Link>

            </div>
          </div>
        </div>
      </nav>



    </>
  )
}

export default RouterFile
