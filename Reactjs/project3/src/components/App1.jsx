import React, { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.css'

function App1() {

  const [data, setData] = useState([])
  useEffect(() => {
    renderData();
  }, [])

  const renderData = async () => {
    const res = await fetch(`https://fakestoreapi.com/carts `)
    const result = await res.json();
    setData(result)
  }

  console.log(data);
  

  return (
    <>
      <div className="container-fluid">
        <div className="row w-75 mx-auto my-4">

          <table className="table text-center">
            <thead className='table'>
              <tr className='table-dark'>
                <th scope="col">S.N.</th>
                <th scope="col">issu date</th>
                <th scope="col">quantity</th>
                
              </tr>
            </thead>
            <tbody>
              {
                data.map((items, index) => {
                  return (

                    <tr>
                      <th>{items.id}</th>
                      <td>{items.date}</td>
                      <td>{items.products[0].quantity}</td>
                    </tr>

                  )
                })
              }
            </tbody>

          </table>

        </div>
      </div>
    </>
  )
}

export default App1
