import react, { useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import './App.css'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup
  .object()
  .shape({
    name: yup.string().required().min(3).max(20),
    email: yup.string().required().email(),
  })

function App() {

  useEffect(()=>{  //ui khultey hi form mey default data bher key aaye iskey ley setvalue ko resolver sey likalker value set ker deyngey 
    setValue("name","test")
    setValue("email","test@gmail.com")
  },[])

  const { register, handleSubmit,setValue , reset, formState:{errors} } = useForm({
    resolver: yupResolver(schema),
  }); 1

  const formHandle=(data)=>{
    console.log(data);
    reset()
  }
  
  return (
    <>
      <div className="container w-50">
        <div className="row mx-auto w-75 p-2 border rounded border-warning  my-5">
          <form onSubmit={handleSubmit((d) => formHandle(d))}>
            <h2 className='text-center my-2'>Login Form</h2>
            <div>
              <input {...register('name')} type="text" className='form-control my-3' placeholder='Enter Your Name' />
              {errors.name && <p className='text-danger'>{errors.name.message}</p>}
              <input {...register('email')} type="email" className='form-control my-3' placeholder='Enter Your Email' />
              {errors.email && <p className='text-danger'>{errors.email.message}</p>}
              <button className='btn btn-warning form-control'> Submit</button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default App
