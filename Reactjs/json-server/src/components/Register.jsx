import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {useNavigate} from 'react-router-dom'

const schema = yup
  .object()
  .shape({
    username: yup.string().required().min(3).max(20),
    name: yup.string().required().min(3).max(20),
    email: yup.string().required().min(3).email(),
  })

function Register() {
   const navigate=useNavigate()

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const formSubmit = async (data) => {
    const res = await fetch("http://localhost:3000/user", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    })
    const result = await res.json()
    // console.log(result);
    if (result) {
      reset()
      navigate('/')
    }
  }

  return (
    <>
      <div className="row mt-5">
        <div className="col-sm-4"></div>
        <div className="col-sm-4 py-3 rounded border border-info px-3">
          <h3 className='text-center mb-3'>Register Form</h3>
          <div>
            <form onSubmit={handleSubmit((d) => { formSubmit(d) })}>
              <input {...register('username')} type="text" placeholder='Enter Your User Name' className='form-control mb-3' />
              {errors.username && <p className='text-danger'>{errors.username.message}</p>}
              <input   {...register('name')} type="text" placeholder='Enter Your Name' className='form-control mb-3' />
              {errors.name && <p className='text-danger'>{errors.name.message}</p>}
              <input  {...register('email')} type="email" placeholder='Enter Your Email' className='form-control mb-3' />
              {errors.email && <p className='text-danger'>{errors.email.message}</p>}
              <input type="submit" className='form-control bg-info' />
            </form>
          </div>
        </div>
        <div className="col-sm-4"></div>
      </div>
    </>
  )
}

export default Register
