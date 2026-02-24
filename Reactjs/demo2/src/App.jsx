import react from 'react'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import { ToastContainer, toast } from 'react-toastify';
// import Swal from 'sweetalert2'
// import { CiSettings } from "react-icons/ci";
import './App.css'

function App() {
  const triger = () => {
    // Swal.fire({
    //   title: "Good job!",
    //   text: "You clicked the button!",
    //   icon: "success"
    // });

    toast.info('🦄 Wow so easy!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
  }

  return (
    <>
      {/* <div className='fs-1 text-danger'><CiSettings /></div> */}

      <button className='btn btn-danger mx-3 my-3' onClick={triger}> click me </button>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <div className='w-full bg-amber-400 h-[200px] flex '>
        <div className='w-1/4 bg-red-500 h-full'></div>
        <div className='w-1/4 bg-blue-500 h-full'></div>
        <div className='w-1/4 bg-green-500 h-full'></div>
        <div className='w-1/4 bg-orange-500 h-full'></div>
      </div>
    </>
  )
}

export default App
