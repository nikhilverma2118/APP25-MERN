import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

function Task4() {

   const {setData}= useContext(AppContext)

    const handle=()=>{
        setData({name:"task4",age:24})
    }

  return (
    <>
      <button onClick={handle} className='btn btn-info mx-1'> Task4 </button>
    </>
  )
}

export default Task4
