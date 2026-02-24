import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';

const myschema = yup
    .object()
    .shape({
        name: yup.string().required().min(3).max(20).trim(),
        email: yup.string().required().min(3).email(),
        contact: yup.number(),
        password: yup.string().min(3).max(8),
    })

function Register() {

    const navigate = useNavigate()

    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: yupResolver(myschema),
    });

    const formSubmit = async (data) => {
        const mydata = await fetch("http://localhost:3000/test", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        const finaldata = await mydata.json()
        if (finaldata) {
            alert("your data saved is successfully")
            reset()
            navigate("/")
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
                            <input   {...register('name')} type="text" placeholder='Enter Your Name' className='form-control mb-3' />
                            {errors.name && <p className='text-danger'>{errors.name.message}</p>}

                            <input  {...register('email')} type="email" placeholder='Enter Your Email' className='form-control mb-3' />
                            {errors.email && <p className='text-danger'>{errors.email.message}</p>}

                            <input  {...register('contact')} type="number" placeholder='Enter Your contact' className='form-control mb-3' />
                            {errors.contact && <p className='text-danger'>{errors.contact.message}</p>}

                            <input  {...register('password')} type="password" placeholder='Enter Your password' className='form-control mb-3' />
                            {errors.password && <p className='text-danger'>{errors.password.message}</p>}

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
