import React, { useContext } from 'react'
import { AppContext } from '../Context/AppContext';


const Home = () => {
   const {user} =useContext(AppContext)
   console.log(user);
   
  return (
    <div>
      {user.name} {user.email}
      
    </div>
  )
}

export default Home
