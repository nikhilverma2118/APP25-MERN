import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

function Task1() {

   const {setData}= useContext(AppContext)

    const handle=()=>{
        setData({name:"task",age:21})
    }

  return (
    <>
      <button onClick={handle} className='btn btn-danger mx-1'> Task1 </button>
    </>
  )
}

export default Task1
