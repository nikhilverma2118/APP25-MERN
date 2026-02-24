import './App.css'
import React from 'react'
import axios from "axios";

function App() {

  const getData = async () => {
    const response = await axios("http://localhost:3000/axois")
    console.log(response.data);
  }

  const postData = async () => {
    const data = {
      "name": "mohan",
      "age": 43
    }
    axios.post("http://localhost:3000/axois", data)

  }

  return (
    <>
      <button onClick={getData}>Get Data</button>
      <button onClick={postData}>Post Data</button>

    </>
  )
}

export default App
