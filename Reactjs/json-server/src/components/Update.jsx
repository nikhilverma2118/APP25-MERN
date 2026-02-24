import React from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, useParams } from 'react-router-dom'
import { useEffect } from 'react';
import { useState } from 'react';

const schema = yup
  .object()
  .shape({
    username: yup.string().required().min(3).max(20),
    name: yup.string().required().min(3).max(20),
    email: yup.string().required().min(3).email(),
  })

function Update() {

   const navigate = useNavigate()
  const { id } = useParams()

  // const [data, setData] = useState([])
  // console.log(data);
  
  // useEffect(() => {
  //   loaddata() 
  //   setValue("username",data.username)
  //   setValue("name", "name")
  //   setValue("email", "email")
  // }, [])

 

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const loaddata = async () => {
    const res = await fetch(`http://localhost:3000/user`)
    const result = await res.json()
    setData(result)
  }

  const formSubmit = async (updatedata) => {
    await fetch(`http://localhost:3000/user/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedata)
    })
    reset()
    navigate('/')

  }

  return (
    <>
      <div className="row mt-5">
        <div className="col-sm-4"></div>
        <div className="col-sm-4 py-3 rounded border border-info px-3">
          <h3 className='text-center mb-3'>Update Form</h3>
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

export default Update

