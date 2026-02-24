import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import WithAuth from '../HOC/WithAuth';

import Swal from 'sweetalert2';

const ViewTodo = () => {
    const [data, setData] = useState([]);
    const navigate = useNavigate()

    useEffect(() => {
        fetchData()
    }, [])
    const fetchData = async () => {
        const token = JSON.parse(localStorage.getItem('token'))
        const res = await axios.get('http://localhost:9000/api/get-todo', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
        if (res?.data?.success) {
            setData(res?.data?.data)
        }
    }

    const handleDelete = async (_id) => {
        const token = JSON.parse(localStorage.getItem('token'))
        const res = await axios.delete(`http://localhost:9000/api/del-todo/${_id}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })

        if (res?.data?.success) {
            Swal.fire({
                title: "Delete Todo",
                text: res?.data?.message,
                icon: "success"
            })
            fetchData()
        } else {
            Swal.fire({
                title: "Delete Todo",
                text: res?.data?.message,
                icon: "error"
            })
        }
    }

    const updateData = (items) => {
        navigate("/edit", { state: { items } })
    }

    return (
        <div className="row mt-3">
            <div className="col-sm-2"></div>
            <div className="col-sm-8">
                <table className='table'>
                    <thead className='table table-dark'>
                        <tr>
                            <th>Sr.No</th>
                            <th>Name</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data?.map((item, index) => {

                            return (<>
                                <tr>
                                    <td>{item?._id}</td>
                                    <td>{item?.name}</td>
                                    <td>{item?.status}</td>
                                    <td>
                                        <button onClick={() => handleDelete(item?._id)} className='btn btn-danger text-light me-2'>Del</button>
                                        <button onClick={() => updateData(item)} className='btn btn-warning text-light'>Edit</button>
                                    </td>
                                </tr>
                            </>)
                        })}
                        {data?.length == 0 && <p className='text-center'>No Records Found</p>}
                    </tbody>
                </table>
            </div>
            <div className="col-sm-2"></div>
        </div>
    )
}

export default WithAuth(ViewTodo)