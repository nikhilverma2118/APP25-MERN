import React from 'react'

function AccountForm() {
    return (
        <>
            <div className="container-fluid">
                <div className="row mx-auto mt-5">
                    <div className="col-sm-4"></div>
                    <div className="col-sm-4 border border-info rounded p-3">
                        <h3 className='text-center my-2 text-uppercase'>Registrantion</h3>
                        <form>
                            <input type="text" className='form-control my-3' placeholder='Enter Your Name' />
                            <input type="email" className='form-control my-3' placeholder='Enter Your Email' />
                            <input type="password" className='form-control my-3' placeholder='Enter Your Password' />
                            <input type="submit" className='form-control bg-info' />
                        </form>
                    </div>
                    <div className="col-sm-4"></div>
                </div>
            </div>
        </>
    )
}

export default AccountForm
