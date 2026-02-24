import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

function Task2() {

   const {setData}= useContext(AppContext)

    const handle=()=>{
        setData({name:"task2",age:22})
    }

  return (
    <>
      <button onClick={handle} className='btn btn-success mx-1'> Task2 </button>
    </>
  )
}

export default Task2
