import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

function Home() {

  const {setData}=useContext(AppContext)

  const handle=()=>{
    setData({name:"change",age:34})
  }

  return (
    <>
      <button className='btn btn-warning' onClick={handle}>change data</button>
    </>
  )
}

export default Home
