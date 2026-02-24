import React from 'react'
import { AppContext } from './Context/AppContext'
import { useContext } from 'react'
import Home from './components/Home'
const App = () => {
  const { setUser } = useContext(AppContext)
  const handleClick = () => {
    setUser({ name: "mangesh ", email: "m@gmail.com" })
  }

  return (
    <div>
      <button onClick={handleClick}><h1 className='btn btn-danger'>CLICK ME</h1></button>
      <Home />

    </div>
  )
}

export default App
