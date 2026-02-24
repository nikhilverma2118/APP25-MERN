import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'

const View = () => {
    const navigate = useNavigate()
    const [data, setData] = useState([])

    useEffect(() => {
        getData()
    }, [])

    const getData = async () => {
        const res = await axios.get('http://localhost:9000/api/get-data')
        setData(res?.data?.data)
    }

    const deleteData = async (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You want to delete this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {

            if (result.isConfirmed) {
                await axios.delete(`http://localhost:9000/api/delete-data/${id}`)
                Swal.fire({
                    title: "Deleted!",
                    text: "Your task has been deleted.",
                    icon: "success"
                });
                getData()
            }
        });

    }

    const updateData = (items) => {
        navigate(`/edit`, { state: items })
    }



    return (
        <>
            <div className="row">
                <div className="col-sm-2"></div>
                <div className="col-sm-10 mt-4">
                    <table className='table'>
                        <thead>
                            <tr>
                                <th>S.N.</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Branch</th>
                                <th>Profile</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>

                            {data.map((items, index) => {
                                return (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{items.name}</td>
                                        <td>{items.email}</td>
                                        <td>{items.branch}</td>
                                        <td>
                                            <img src={`http://localhost:9000/upload/${items.profile}`} width={70} alt="" />
                                        </td>
                                        <td>
                                            <span onClick={() => deleteData(items._id)} className='badge px-3 py-2 bg-danger mx-4'>del</span>
                                            <span onClick={() => updateData(items)} className='badge px-3 py-2 bg-success'>edit</span>
                                        </td>
                                    </tr>
                                )
                            })}

                            {/* <tr>
                                <td>1</td>
                                <td>1</td>
                                <td>1</td>
                                <td>1</td>
                                <td>
                                    <span className='badge px-3 py-2 bg-danger mx-4'>del</span>
                                    <span className='badge px-3 py-2 bg-success'>edit</span>
                                </td>
                            </tr> */}
                        </tbody>

                    </table>
                </div>
                <div className="col-sm-2"></div>
            </div>
        </>
    )
}

export default View
