import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from "react-router-dom"
import axios from 'axios';
import Swal from 'sweetalert2';
import WithPublicAuth from '../HOC/WithPublicAuth';
const Register = () => {
    const nav = useNavigate()
    const [loading, setLoading] = useState(false)
    const registerValidation = yup
        .object()
        .shape({
            name: yup.string().required().min(2).max(18),
            email: yup.string().required().min(2).max(30).email(),
            password: yup.string().required().min(2).max(18),
        })
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: yupResolver(registerValidation),
    });
    const handleRegister = async (data) => {
        setLoading(true)
        const res = await axios.post('http://localhost:9000/api/register', data)
        if (res?.data?.success == true) {
            Swal.fire({
                title: "Register",
                text: res?.data?.message,
                icon: "success"
            })
            reset()
            nav("/")
        } else {
            Swal.fire({
                title: "Register",
                text: res?.data?.message,
                icon: "error"
            })
        }
        setLoading(false)
    }
    return (
        <>
            {loading && <p>loading...............</p>}

            <div className="container ">
                <div className="row">
                    <div className="col-sm-6">
                        <div className='img-logo'>
                            <img className="img-fluid" src='data:image/png;base64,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' alt='nhi aa rha hai' />
                        </div>
                    </div>
                    <div className="col-sm-6 px-5">
                        <div>
                            <h1 className='text-primary text-center mt-5' >Register Form</h1><br />
                            <form onSubmit={handleSubmit(handleRegister)}>
                                <input {...register('name')} type="text" className='form-control mb-3 ' placeholder='Enter Your Name' />
                                {errors?.name && <p className='text-danger'>{errors?.name?.message}</p>}
                                <input {...register('email')} type="email" className='form-control mb-3' placeholder='Enter Your Email' />
                                {errors?.email && <p className='text-danger'>{errors?.email?.message}</p>}
                                <input {...register('password')} type="password" className='form-control mb-3' placeholder='Enter Your Password' />
                                {errors?.password && <p className='text-danger'>{errors?.password?.message}</p>}
                                <input type="submit" className='form-control btn btn-primary text-light' value="Register" />
                            </form>
                            Already Have an account <Link to="/">Login Here</Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default WithPublicAuth(Register)