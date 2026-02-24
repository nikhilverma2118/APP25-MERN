import { useCallback, useState } from 'react'
import './App.css'
import Child from './Child'

function App() {
  const [count, setCount] = useState(0)

  const increment = useCallback(() => {
    setCount((pre)=>pre+1)
  }, [])

  return (
    <>
      <button onClick={increment} > increament</button>  {count}
      <br /> <br />
      <Child increment={increment} />
    </>
  )
}

export default App






