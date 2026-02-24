import React from 'react'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { setUser } from './redux/slices/userSlice'

const App = () => {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.user)
  console.log(user);


  const handleSubmit = () => {
    const data = { name: "nikhil" }
    dispatch(setUser(data))
  }

  return (
    <>
      <h1> {user.name}{user.email}</h1>
      <button onClick={handleSubmit}>Click</button>
    </>
  )
}

export default App
