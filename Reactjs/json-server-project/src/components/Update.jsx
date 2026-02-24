import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useLocation, useNavigate } from 'react-router-dom'

const schema = yup
  .object()
  .shape({
    name: yup.string().required().min(3).max(20),
    email: yup.string().required().min(3).email(),
    mobile: yup.number(),
    gender: yup.string().min(3),
    password: yup.string().min(3).max(8),
    cpassword: yup.string().min(3).max(8)
  })

function Update() {
  const navigate = useNavigate()
  const location = useLocation()

  const { cpassword, email, gender, id, mobile, name, password } = location.state

  useEffect(() => {
    setValue("cpassword", cpassword)
    setValue("email", email)
    setValue("gender", gender)
    setValue("id", id)
    setValue("mobile", mobile)
    setValue("name", name)
    setValue("password", password)
  }, [])

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const formUpdate = async (data) => {
    const res = await fetch(`http://localhost:3000/task1/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    })
    const result = res.json()
    if (result) {
      reset(),
        navigate("/")
    }
  }

  return (
    <>
      <div className="row mt-5">
        <div className="col-sm-4"></div>
        <div className="col-sm-4 py-3 rounded border border-info px-3">
          <h3 className='text-center mb-3'>Update Form</h3>
          <div>
            <form onSubmit={handleSubmit((d) => { formUpdate(d) })}>
              <input   {...register('name')} type="text" placeholder='Enter Your Name' className='form-control mb-3' />
              {errors.name && <p className='text-danger'>{errors.name.message}</p>}

              <input  {...register('email')} type="email" placeholder='Enter Your Email' className='form-control mb-3' />
              {errors.email && <p className='text-danger'>{errors.email.message}</p>}

              <input  {...register('mobile')} type="number" placeholder='Enter Your mobile' className='form-control mb-3' />
              {errors.mobile && <p className='text-danger'>{errors.mobile.message}</p>}

              <input  {...register('gender')} type="text" placeholder='Enter Your gender' className='form-control mb-3' />
              {errors.gender && <p className='text-danger'>{errors.gender.message}</p>}

              <input  {...register('password')} type="password" placeholder='Enter Your password' className='form-control mb-3' />
              {errors.password && <p className='text-danger'>{errors.password.message}</p>}

              <input  {...register('cpassword')} type="password" placeholder='Enter Your confirm password' className='form-control mb-3' />
              {errors.cpassword && <p className='text-danger'>{errors.cpassword.message}</p>}
              <input type="submit" className='form-control bg-info' />
            </form>
          </div>
        </div>
        <div className="col-sm-4"></div>
      </div>
    </>
  )
}

export default Update
