import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, useParams } from 'react-router-dom';

const schema = yup
  .object()
  .shape({
    name: yup.string().required().min(3).max(18),
    email: yup.string().required().email(),
    password: yup.string().required().min(6).max(8),
    mobile: yup.number().required(),
  })

function EditData() {
  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    const editData = JSON.parse(localStorage.getItem("editData"))
    setValue("name", editData.name)
    setValue("email", editData.email)
    setValue("password", editData.password)
    setValue("mobile", editData.mobile)
  }, [])

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const formHandle = (formdata) => {
    const data = JSON.parse(localStorage.getItem("userData"))
    data[id] = formdata;
    localStorage.setItem("userData", JSON.stringify(data))
    reset()
    navigate("/view")
  }

  return (
    <>
      <div className="container-fluid">
        <div className="row mt-5">
          <div className="col-sm-4"></div>
          <div className="col-sm-4 bg-light  shadow p-3 rounded">
            <h3 className='text-center'>Update Form</h3>
            <form onSubmit={handleSubmit((d) => formHandle(d))}>
              <input  {...register('name')} type="text" className='form-control my-3' placeholder='Enter Your Name' />
              {errors.name && <p className='text-danger'>{errors.name.message}</p>}
              <input {...register('email')} type="email" className='form-control my-3' placeholder='Enter Your Email' />
              {errors.email && <p className='text-danger'>{errors.email.message}</p>}
              <input {...register('password')} type="password" className='form-control my-3' placeholder='Enter Your Password' />
              {errors.password && <p className='text-danger'>{errors.password.message}</p>}
              <input {...register('mobile')} type="mobile" className='form-control my-3' placeholder='Enter Your Mobile Number' />
              {errors.mobile && <p className='text-danger'>{errors.mobile.message}</p>}
              <input type="submit" className='form-control my-3 bg-info' value="Upadet Form" />
            </form>
          </div>
          <div className="col-sm-4"></div>
        </div>
      </div>
    </>
  )
}

export default EditData
