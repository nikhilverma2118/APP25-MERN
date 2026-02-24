import React, { useEffect, useState } from 'react'
import {useNavigate} from 'react-router-dom'

function View() {
  
  const navigate=useNavigate()
  const [data, setData] = useState([])

  useEffect(() => {
    apidata()
  }, [])

  const apidata = async () => {
    const res = await fetch("http://localhost:3000/user")
    const result = await res.json()
    setData(result)
  }

  const deletedata=(id)=>{
      fetch(`http://localhost:3000/user/${id}`,{
        method:"DELETE"
      })
    const newdata=data.filter(item=>item.id !== id)
    setData(newdata)
  }

  const editdata=(id)=>{
    navigate(`/edit/${id}`)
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
                  <th>UserName</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>

                {
                  data.map((items, index) => {
                    return (
                      <>
                        <tr>
                          <td>{items.id}</td>
                          <td>{items.username}</td>
                          <td>{items.name}</td>
                          <td>{items.email}</td>
                          <td>
                            <span><button onClick={()=>deletedata(items.id)} className='btn btn-danger mx-2'>Del</button></span>
                            <span><button onClick={()=>editdata(items.id)} className='btn btn-warning mx-2'>Edit</button></span>
                          </td>
                        </tr>
                      </>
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
