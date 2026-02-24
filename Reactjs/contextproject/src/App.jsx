import React, { useContext } from 'react';
import { AppContext } from './context/AppContext';
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import Home from './components/Home';
import Task1 from './components/Task1';
import Task2 from './components/Task2';
import Task3 from './components/Task3';
import Task4 from './components/Task4';
const App = () => {
  
  const {data}=useContext(AppContext)
  
  

  return (
    <>
      <h1>{data.name} {data.age}</h1>
      <Home/>
      <Task1/>
      <Task2/>
      <Task3/>
      <Task4/>
    </>
  );
};

export default App;
