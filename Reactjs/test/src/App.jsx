import React from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import Register from './components/Register'
import View from './components/View'
import Update from './components/Update'

import {BrowserRouter,Route,Routes} from 'react-router-dom'
import Navbar from './components/Navbar'
const App = () => {
  return (
    <>
    <BrowserRouter>
      <Navbar/>
      <Routes>
          <Route path='/' element={<View/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/edit' element={<Update/>}/>
      </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App
