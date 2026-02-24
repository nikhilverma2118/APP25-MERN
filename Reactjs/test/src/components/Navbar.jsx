import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <>
            <div className="row bg-black p-1 text-light d-flex align-items-center justify-conten-center ">
                <div className=' d-flex align-items-center justify-conten-center gap-4'>
                    <h2>Navbar</h2>
                    <span><Link className='text-light text-decoration-none' to='/'>View</Link></span>
                    <span><Link className='text-light text-decoration-none' to='/register'>Resister</Link></span>
                </div>
            </div>
        </>
    )
}

export default Navbar
