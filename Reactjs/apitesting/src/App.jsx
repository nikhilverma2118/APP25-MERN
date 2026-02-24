import React, { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.css'

function App() {

  const [data, setData] = useState([])
  useEffect(() => {
    renderData();
  }, [])

  const renderData = async () => {
    const res = await fetch(`https://dummyjson.com/products`)
    const result = await res.json();
    setData(result?.products)
  }

  console.log(data);


  return (
    <>
      <div className="container-fluid">
        <div className="row w-75 mx-auto my-4">

          <table className="table">
            <thead className='table'>
              <tr className='table-dark'>
                <th scope="col">S.N.</th>
                <th scope="col">title</th>
                <th scope="col">price</th>
                <th scope="col">categroy</th>
                <th scope="col">image</th>
              </tr>
            </thead>
            <tbody>
              {
                data.map((items, index) => {
                  return (

                    <tr>
                      <th>{items.id}</th>
                      <td>{items.title}</td>
                      <td>{items.price}</td>
                      <td>{items.category}</td>
                      <td>
                        <img src={items.images
                        [0]} alt="" width={80} height={80} />
                      </td>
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

export default App
