import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import View from './components/View'
import Create from './components/Create'
import Update from './components/Update'

function App() {

  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<View />} />
          <Route path='/create' element={<Create />} />
          <Route path='/edit' element={<Update />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
