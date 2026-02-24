import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

function Task3() {

   const {setData}= useContext(AppContext)

    const handle=()=>{
        setData({name:"task3",age:23})
    }

  return (
    <>
      <button onClick={handle} className='btn btn-secondary mx-1'> Task3 </button>
    </>
  )
}

export default Task3
