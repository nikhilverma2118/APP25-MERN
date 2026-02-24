import React from 'react'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import View from './components/View'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<View/>} />
          <Route path='/create' element={<>create</>} />
          <Route path='/edit' element={<>edit</>} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
