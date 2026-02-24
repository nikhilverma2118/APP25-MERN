import react, { useEffect } from 'react'
import './App.css'
import Aos from 'aos'
import 'aos/dist/aos.css'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'

function App() {
   useEffect( ()=>{
    Aos.init();
   },[])
  return (
   <>
      <div className='box bg-danger' data-aos="zoom-in-right"></div>
      <div className='box bg-success' data-aos="zoom-in-left"></div>
      <div className='box bg-secondary' data-aos="zoom-in-right"></div>
      <div className='box bg-danger' data-aos="zoom-in-up"></div>
      <div className='box bg-warning' data-aos="zoom-in-right"></div>
      <div className='box bg-info' data-aos="zoom-in"></div>
      <div className='box bg-success' data-aos="zoom-in-right"></div>
   </>

  )
}

export default App
