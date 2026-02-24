
import { useEffect } from 'react';
import './App.css'
import { useRef } from 'react'
import { useState } from 'react';

function App() {
  const heading = useRef("");
  const inputref = useRef("")
  const [data, setData] = useState(0)

  useEffect(() => {
    if (heading) {
      heading.current.style.color = "red"
      heading.current.style.backgroundColor = "yellow"
    }

    if (inputref) {
      setData(inputref?.current?.value)
    }
  }, [heading, inputref])

  return (
    <>
      <h1 ref={heading}>hellow</h1>
      <input ref={inputref} type="text" value={"100"} />
      <h1>{data}</h1>
    </>
  )
}

export default App
