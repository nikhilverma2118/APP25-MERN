import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios'
import { useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'


const schema = yup
    .object()
    .shape({
        name: yup.string().required().min(3).max(18),
        email: yup.string().required().min(3).max(20).email(),
        branch: yup.string().required().min(3).max(20),
        profile: yup.mixed().required(),
    })

const Create = () => {

    const navigate = useNavigate()
    const location = useLocation()
    const { name, email, branch, _id } = location.state

    useEffect(() => {
        setValue('name', name)
        setValue('email', email)
        setValue('branch', branch)
    }, [])


    const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
    });

    const handleUpdate = async (data) => {

        const formdata = new FormData()

        formdata.append("name", data.name)
        formdata.append("email", data.email)
        formdata.append("branch", data.branch)

        // ⭐ profile optional banate hai update me
        if (data.profile.length > 0) {
            formdata.append("profile", data.profile[0])
        }

        try {
            const res = await axios.put(`http://localhost:9000/api/update-data/${_id}`, formdata,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            )


            if (res?.data?.success === true) {
                Swal.fire({
                    title: res?.data?.message,
                    icon: "success",
                    draggable: true
                });
                reset()
                navigate('/')
            } else {
                Swal.fire({
                    title: res?.data?.message,
                    icon: "error",
                    draggable: true
                });
            }

        } catch (err) {
            console.log("FRONTEND ERROR:", err);
            alert("Backend error aa raha hai — console check karo")
        }
    }



    return (
        <>
            <div className="row">
                <div className="col-sm-4"></div>
                <div className="col-sm-4 my-5 px-4 py-3 rounded shadow-lg">
                    <h3 className='text-center'><span className='text-info'>Update </span>User</h3>
                    <form onSubmit={handleSubmit((d) => handleUpdate(d))}>

                        <input {...register('name')} type="text" placeholder='Enter Your Name' className='form-control my-3' />
                        {errors.name && <p className='text-danger'>{errors.name.message}</p>}
                        <input {...register('email')} type="email" placeholder='Enter Your Email' className='form-control mb-3' />
                        {errors.email && <p className='text-danger'>{errors.email.message}</p>}
                        <input {...register('branch')} type="text" placeholder='Enter Your Branch' className='form-control mb-3' />
                        {errors.branch && <p className='text-danger'>{errors.branch.message}</p>}
                        <input {...register('profile')} type="file" className='form-control mb-3' />
                        {errors.profile && <p className='text-danger'>{errors.profile.message}</p>}
                        <input type="submit" className='form-control mb-3 bg-info' value='Create' />
                    </form>
                </div>
                <div className="col-sm-4"></div>
            </div>
        </>
    )
}

export default Create
