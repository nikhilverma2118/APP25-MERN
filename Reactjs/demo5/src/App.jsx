import react, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [nameErr, setNameErr] = useState(false)
  const [nameErrMsg, setNameErrMsg] = useState('')

  const [email, setEmail] = useState('')
  const [emailErr, setEmailErr] = useState(false)
  const [emailErrMsg, setEmailErrMsg] = useState('')


  const handleValidation = () => {
    let isValid = true;
    setNameErr(false)
    setEmailErr(false)

    if (name.trim().length === 0) {
      isValid = false
      setNameErr(true)
      setNameErrMsg("Name is Required")
    }
    else if (name.trim().length < 3) {
      isValid = false
      setNameErr(true)
      setNameErrMsg("name should be atleast 3 charecter")
    }

    if (email.trim().length === 0) {
      isValid = false
      setEmailErr(true)
      setEmailErrMsg("Email is Required")
    }
    else if (email.trim().length < 4) {
      isValid = false
      setEmailErr(true)
      setEmailErrMsg("email should be atleast 4 charecter")
    }

    return isValid;
  }

  const handleSubmit = () => {
    setNameErrMsg("")
    setEmailErrMsg("")
    if (handleValidation()) {
      console.log(name, email, "Errr");
      setEmail("")
      setName("")
       setNameErrMsg("")
    setEmailErrMsg("")
    }
  }

  return (
    <>
      <div className="container w-50">
        <div className="row mx-auto w-75 p-2 border rounded border-warning  my-5">
          <h2 className='text-center my-2'>Login Form</h2>
          <div>
            <input
              onChange={(e) => {
                setName(e.target.value);
                setNameErrMsg("")
              }}
              value={name}
              type="text"
              className='form-control my-3'
              placeholder='Enter Your Name'
            />
            {nameErrMsg && <p className='text-danger'>{nameErrMsg}</p>}

            <input onChange={(e) => {
              setEmail(e.target.value);
              setEmailErrMsg('')

            }} type="email" value={email} className='form-control my-3' placeholder='Enter Your Email' />
            {emailErrMsg && <p className='text-danger'>{emailErrMsg}</p>}
            
            <button onClick={handleSubmit} className='btn btn-warning form-control'> Submit</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
