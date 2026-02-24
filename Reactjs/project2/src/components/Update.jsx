import React, { useEffect, useState } from 'react'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useNavigate } from 'react-router-dom';


function Update() {
  const navigate=useNavigate()
  const [randerData, setRanderData] = useState([])
  useEffect(() => {
    const loadData = JSON.parse(localStorage.getItem("userData"))
    setRanderData(loadData)
  }, [])

  const deleteData = (id) => {
    const data = JSON.parse(localStorage.getItem("userData"))
    // console.log(data);
    data.splice(id, 1)
    localStorage.setItem("userData", JSON.stringify(data))
    setRanderData(data)
  }

  const edithandle=(id,formData)=>{
    localStorage.setItem("editData",JSON.stringify(formData))
    navigate(`/edit/${id}`)
  }

  return (
    <>
      <div className="container-fluid">
        <div className="row w-75 mx-auto my-4">

          <table className="table">
            <thead>
              <tr>
                <th scope="col">S.N.</th>
                <th scope="col">NAME</th>
                <th scope="col">EMAIL</th>
                <th scope="col">PASSWORD</th>
                <th scope="col">MOBILE</th>
                <th scope="col">Action</th>
              </tr>
            </thead>

            <tbody>
              {randerData.map((items, index) => {
                return (
                  <>
                    <tr key={index}>
                      <th scope="row">{index + 1}</th>
                      <td>{items.name}</td>
                      <td>{items.email}</td>
                      <td>{items.password}</td>
                      <td>{items.mobile}</td>
                      <td>
                        <span className='mx-2 pointer text-danger' onClick={() => { deleteData(index) }}><MdDelete /></span>
                        <span className='mx-2 pointer text-success' onClick={()=>{edithandle(index,items)}}><FaEdit /></span>
                      </td>
                    </tr>
                  </>
                )
              })}
            </tbody>

          </table>

        </div>
      </div>
    </>
  )
}

export default Update
