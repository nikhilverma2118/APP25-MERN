import React, { useState } from 'react'

function BasicIdentityForm() {

    const [name, setName] = useState('')
    const [nameErr, setNameErr] = useState(false)
    const [nameErrMsg, setNameErrMsg] = useState('')

    const [email, setEmail] = useState('')
    const [emailErr, setEmailErr] = useState(false)
    const [emailErrMsg, setEmailErrMsg] = useState('')

    const [userName, setUserName] = useState('')
    const [userNameErr, setuserNameErr] = useState(false)
    const [userNameErrMsg, setuserNameErrMsg] = useState('')

    const [age, setAge] = useState('')
    const [ageErr, setAgeNameErr] = useState(false)
    const [ageErrMsg, setAgeNameErrMsg] = useState('')

    const [mobile, setMobile] = useState('')
    const [mobileErr, setMobileNameErr] = useState(false)
    const [mobileErrMsg, setMobileNameErrMsg] = useState('')

    const [mydata, setMydata] = useState([])

    const formValidation = () => {
        let isValid = true;
        setNameErr(false)
        setEmailErr(false)
        setuserNameErr(false)
        setAgeNameErr(false)
        setMobileNameErr(false)

        if (name.trim().length === 0) {
            isValid = false;
            setNameErr(true)
            setNameErrMsg("name is Required..")
        }
        else if (name.trim().length < 3) {
            isValid = false;
            setNameErr(true)
            setNameErrMsg("name required atleast 3 charecter")
        }

        if (email.trim().length === 0) {
            isValid = false;
            setEmailErr(true)
            setEmailErrMsg("email is Required..")
        }
        else if (email.trim().length < 3) {
            isValid = false;
            setEmailErr(true)
            setEmailErrMsg("name required atleast 3 charecter")
        }

        if (userName.trim().length === 0) {
            isValid = false;
            setuserNameErr(true)
            setuserNameErrMsg("Username is Required..")
        }

        const ageNumber = Number(age.trim())
        if (ageNumber.length === 0) {
            isValid = false;
            setAgeNameErr(true)
            setAgeNameErrMsg("age is Required..")
        }
        else if (ageNumber < 18) {
            isValid = false;
            setAgeNameErr(true)
            setAgeNameErrMsg("age should be above 18")
        }
        else if (ageNumber > 60) {
            isValid = false;
            setAgeNameErr(true)
            setAgeNameErrMsg("age should be below 60")
        }

        if (mobile.trim().length === 0) {
            isValid = false;
            setMobileNameErr(true)
            setMobileNameErrMsg("Mobile Number is Required..")
        }
        else if (mobile.trim().length <10) {
            isValid = false;
            setMobileNameErr(true)
            setMobileNameErrMsg("number should be only 10")
        }
        else if (mobile.trim().length > 10) {
            isValid = false;
            setMobileNameErr(true)
            setMobileNameErrMsg("number should be only 10")
        }

        return isValid;
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (formValidation()) {
            const dataObj = { name, email, userName, age, mobile }
            setMydata([...mydata, dataObj])
            localStorage.setItem("identityFormData", JSON.stringify(mydata))
        }
    }

    return (
        <>
            <div className="container-fluid">
                <div className="row mx-auto mt-5">
                    <div className="col-sm-4"></div>
                    <div className="col-sm-4 border border-info rounded p-3">
                        <h3 className='text-center my-2 text-uppercase'>Identity Form</h3>
                        <form>
                            <input onChange={(e) => { setName(e.target.value), setNameErrMsg('') }} type="text" className='form-control my-3' placeholder='Enter Your Full Name' />
                            {nameErr && <p className='text-danger'>{nameErrMsg}</p>}
                            <input onChange={(e) => { setEmail(e.target.value), setEmailErrMsg('') }} type="email" className='form-control my-3' placeholder='Enter Your Email' />
                            {emailErr && <p className='text-danger'>{emailErrMsg}</p>}
                            <input onChange={(e) => { setUserName(e.target.value) }} type="text" className='form-control my-3' placeholder='Enter Your User Name' />
                            {userNameErr && <p className='text-danger'>{userNameErrMsg}</p>}
                            <input onChange={(e) => { setAge(e.target.value) }} type="number" className='form-control my-3' placeholder='Enter Your Age' />
                            {ageErr && <p className='text-danger'>{ageErrMsg}</p>}
                            <input onChange={(e) => { setMobile(e.target.value) }} type="number" className='form-control my-3' placeholder='Enter Your Mobile' />
                            {mobileErr && <p className='text-danger'>{mobileErrMsg}</p>}
                            <input type="submit" onClick={handleSubmit} className='form-control bg-info' />
                        </form>
                    </div>
                    <div className="col-sm-4"></div>
                </div>

                <div className='row my-4 w-75 mx-auto rounded'>
                    <table className='table'>
                        <tr className='text-center bg-dark rounded text-light'>
                            <th className='py-2'>Name</th>
                            <th className='py-2'>Email</th>
                            <th className='py-2'>UserName</th>
                            <th className='py-2'>Age</th>
                            <th className='py-2'>Mobile</th>
                        </tr>

                        {
                            mydata.map((items, index) => {
                                return (
                                    <>
                                        <tr key={index} className='text-center'>
                                            <td className='pt-3'>{items.name}</td>
                                            <td className='pt-3'>{items.email}</td>
                                            <td className='pt-3'>{items.userName}</td>
                                            <td className='pt-3'>{items.age}</td>
                                            <td className='pt-3'>{items.mobile}</td>
                                        </tr>
                                    </>
                                )
                            })
                        }
                    </table>
                </div>
            </div>
        </>
    )
}

export default BasicIdentityForm
