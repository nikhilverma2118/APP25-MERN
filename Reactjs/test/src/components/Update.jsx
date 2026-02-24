import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const myschema = yup
    .object()
    .shape({
        name: yup.string().required().trim().min(3).max(20),
        email: yup.string().required().min(3).email(),
        contact: yup.number(),
        password: yup.string().min(3).max(8),
    })

function Update() {
    const location = useLocation()
    const navigate = useNavigate()

    const { name, email, password, contact, id } = location.state

    useEffect(() => {
        setValue("name", name)
        setValue("email", email)
        setValue("password", password)
        setValue("contact", contact)
    })

    const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({
        resolver: yupResolver(myschema),
    });

    const formUpdate = async (data) => {
        const res = await fetch(`http://localhost:3000/test/${id}`, {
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
                    <h3 className='text-center mb-3'>Update Data</h3>
                    <div>
                        <form onSubmit={handleSubmit((d) => { formUpdate(d) })}>
                            <input   {...register('name')} type="text" placeholder='Enter Your Name' className='form-control mb-3' />
                            {errors.name && <p className='text-danger'>{errors.name.message}</p>}

                            <input  {...register('email')} type="email" placeholder='Enter Your Email' className='form-control mb-3' />
                            {errors.email && <p className='text-danger'>{errors.email.message}</p>}

                            <input  {...register('contact')} type="number" placeholder='Enter Your contact' className='form-control mb-3' />
                            {errors.contact && <p className='text-danger'>{errors.contact.message}</p>}

                            <input  {...register('password')} type="password" placeholder='Enter Your password' className='form-control mb-3' />
                            {errors.password && <p className='text-danger'>{errors.password.message}</p>}

                            <input type="submit" value="Update Data" className='form-control bg-info' />
                        </form>
                    </div>
                </div>
                <div className="col-sm-4"></div>
            </div>
        </>
    )
}

export default Update
