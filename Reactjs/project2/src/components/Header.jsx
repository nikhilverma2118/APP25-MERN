import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <>
            <div className="container-fluid p-0">
                <nav className="navbar navbar-expand-lg bg-dark text-light">
                    <div className="container-fluid">
                        <a className="navbar-brand text-light" href='#'>
                            Navbar
                        </a>
                        <button
                            className="navbar-toggler"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#navbarNav"
                            aria-controls="navbarNav"
                            aria-expanded="false"
                            aria-label="Toggle navigation"
                        >
                            <span className="navbar-toggler-icon" />
                        </button>
                        <div className="collapse navbar-collapse" id="navbarNav">
                            <ul className="navbar-nav">

                                <li className="nav-item">
                                    <Link className="nav-link text-light" to="/form">
                                        Form
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link text-light" to="/view">
                                        Show Data
                                    </Link>
                                </li>

                            </ul>
                        </div>
                    </div>
                </nav>

            </div>

        </>
    )
}

export default Header
