
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import WithAuth from '../HOC/WithAuth';
const EditTodo = () => {
    const [loading, setLoading] = useState(false);
    const nav = useNavigate()
    const location = useLocation()
    const { _id, name, status } = location.state.items


    useEffect(() => {
        setValue("name", name)
        setValue("status", status)
    }, [])



    const registerValidation = yup
        .object()
        .shape({
            name: yup.string().required().min(2).max(30),
            status: yup.string().required(),
        })
    const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({
        resolver: yupResolver(registerValidation),
    });
    const handleUpdate = async (data) => {
        setLoading(true)
        const token = JSON.parse(localStorage.getItem("token"))
        const res = await axios.put(`http://localhost:9000/api/update-todo/${_id}`, data, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
        console.log(res);

        if (res?.data?.success == true) {
            Swal.fire({
                title: "update Todo",
                text: res?.data?.message,
                icon: "success"
            })
            nav('/view')
        } else {
            Swal.fire({
                title: "Not Update",
                text: res?.data?.message,
                icon: "error"
            })
        }
        setLoading(false)
    }
    return (
        <>
            {loading && <p>loading........</p>}
            <div className="container ">
                <div className="row">
                    <div className="col-sm-6">
                        <div className='img-logo'>
                            <img className="img-fluid" alt='404' src='data:image/jpeg;base64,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' />
                        </div></div>
                    <div className="col-sm-6 px-5">
                        <div>
                            <h1 className='text-primary text-center mt-5' >Update Todo</h1><br />
                            <form onSubmit={handleSubmit(handleUpdate)}>
                                <input {...register('name')} type="text" className='form-control mb-3' placeholder='Enter Your task name' />
                                {errors?.name && <p className='text-danger'>{errors?.name?.message}</p>}
                                <input {...register('status')} type="text" className='form-control mb-3' placeholder='Enter Your task status' />
                                {errors?.status && <p className='text-danger'>{errors?.status?.message}</p>}
                                <input type="submit" className='form-control btn btn-primary text-light' value="Updated" />
                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default WithAuth(EditTodo)