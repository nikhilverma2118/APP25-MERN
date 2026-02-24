// url=useLocation
// dynamicUrl=useParams
// queryString =useSearchParams
// Navigate(program)=useNavigate


import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import Header from './components/Header'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Update from './components/Update'
import View from './components/View'
import EditData from './components/EditData'

function App() {

  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/form' element={<View />} />
          <Route path='/view' element={<Update />} />
          <Route path='/edit/:id' element={<EditData />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
