import react from 'react'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import RouterFile from './RouterFile'


function App() {


  return (
    <>

      <BrowserRouter>
        <RouterFile /> <br />
        <Routes>
          <Route path='/' element={<>home</>} />
          <Route path='/about' element={<>about</>} />
          <Route path='/contact' element={<>contact</>} />
          <Route path='/contact/contactus' element={<>contact us</>} />
          <Route path='*' element={<> 404 Page Not Found</>} />

        </Routes>

        

      </BrowserRouter>

    </>
  )
}

export default App
