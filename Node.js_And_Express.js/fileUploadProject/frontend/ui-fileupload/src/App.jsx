import React from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios'

function App() {

  const schema = yup
    .object()
    .shape({
      name: yup.string().required().max(18).min(3),
      email: yup.string().required().email(),
      password: yup.string().required().min(6).max(18),
      profile: yup.mixed().required()
    })

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const submitdata = async (data) => {
    // console.log(data);
    if (data?.profile?.length === 0) {
      alert("upload a file")
      return
    }
    const formData = new FormData()
    formData.append('name', data.name)
    formData.append('email', data.email)
    formData.append('password', data.password)
    formData.append('profile', data.profile[0])
    const res = await axios.post("http://localhost:8000/create", formData, {
      headers: {
        "Content-Type": 'multipart/form-data'
      }
    })
  }

  return (
    <div className="row">
      <div className="col-sm-4"></div>
      <div className="col-sm-4 p-2 my-5">
        <h3 className='text-center'>Register <span className='text-warning'>FORN</span></h3>
        <div className='my-4'>
          <form onSubmit={handleSubmit((e) => { submitdata(e) })}>
            <input {...register('name')} type="text" placeholder='Enter Your Name' className='form-control mt-3' />
            {errors?.name && <p className='text-danger'>{errors?.name?.message}</p>}
            <input {...register('email')} type="email" placeholder='Enter Your Email' className='form-control mt-3' />
            {errors?.email && <p className='text-danger'>{errors?.email?.message}</p>}
            <input {...register('password')} type="password" placeholder='Enter Your Password' className='form-control mt-3' />
            {errors?.password && <p className='text-danger'>{errors?.password?.message}</p>}
            <input {...register('profile')} type="file" className='form-control mt-3' />
            {errors?.profile && <p className='text-danger'>{errors?.profile?.message}</p>}
            <input type="submit" value="submit" className='form-control mt-3 btn btn-warning' />
          </form>
        </div>
      </div>
      <div className="col-sm-4"></div>
    </div>

    
  )
}

export default App
