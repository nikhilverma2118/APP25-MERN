import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'


function View() {

    const navigate = useNavigate()
    const [data, setData] = useState([])

    useEffect(() => {
        getdata()
    }, [])

    const getdata = async () => {
        const res = await fetch("http://localhost:3000/test")
        const result = await res.json()
        setData(result)
    }

    const deletedata = async (id) => {
        const res = await fetch(`http://localhost:3000/test/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            }
        })
        const delresult = await res.json()
        if (delresult) {
            getdata()
        }
    }

    const editdata = (items) => {
        navigate('/edit', { state: items })
    }



    return (
        <>
            <div className="row mt-5">
                <div className="col-sm-1"></div>
                <div className="col-sm-10">
                    <h1 className='text-center'>Table</h1>
                    <div>
                        <table className='table text-center'>
                            <thead className='table-dark'>
                                <tr>
                                    <th>Sr.No.</th>
                                    <th>name</th>
                                    <th>email</th>
                                    <th>contact</th>
                                    <th>password</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>

                                {
                                    data.map((items, index) => {
                                        return (
                                            <tr key={index}>
                                                <td>{items.id}</td>
                                                <td>{items.name}</td>
                                                <td>{items.email}</td>
                                                <td>{items.contact}</td>
                                                <td>{items.password}</td>
                                                <td>
                                                    <span><button onClick={() => deletedata(items.id)} className='btn btn-danger mx-2'>Del</button></span>
                                                    <span><button onClick={() => editdata(items)} className='btn btn-success mx-2'>Edit</button></span>
                                                </td>
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="col-sm-1"></div>
            </div>
        </>
    )
}

export default View
