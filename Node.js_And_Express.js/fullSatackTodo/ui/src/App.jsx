
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar';
import Register from './components/Register';
import Login from './components/Login';
import CreateTodo from './components/CreateTodo';
import ViewTodo from './components/ViewTodo';
import EditTodo from './components/EditTodo';
function App() {
  return (<>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/create' element={<CreateTodo />} />
        <Route path='/view' element={<ViewTodo />} />
        <Route path='/edit' element={<EditTodo />} />
        <Route path='*' element={<h1>Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  </>)
}

export default App
