import React, { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.css'

function App2() {

  const [data, setData] = useState([])
  useEffect(() => {
    renderData();
  }, [])

  const renderData = async () => {
    const res = await fetch(`https://fakestoreapi.com/users `)
    const result = await res.json();
    setData(result)
  }

 
  

  return (
    <>
      <div className="container-fluid">
        <div className="row w-75 mx-auto my-4">

          <table className="table text-center">
            <thead className='table'>
              <tr className='table-dark'>
                <th scope="col">S.N.</th>
                <th scope="col">Name</th>
                <th scope="col">phone</th>
                <th scope="col">username</th>
              </tr>
            </thead>
            <tbody>
              {
                data.map((items, index) => {
                  return (

                    <tr>
                      <th>{items.id}</th>
                      <td>{items.name.firstname}</td>
                      <td>{items.phone}</td>
                      <td>{items.username}</td>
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

export default App2
