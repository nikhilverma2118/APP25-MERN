import React from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'
// narrow /brode filtering
const App = () => {

  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [sort, setSort] = useState('name')
  const [sortBy, setSortBy] = useState('DESC')
  const [search, setSearch] = useState('')
  const [item, setItem] = useState([])
  const [totalPage, setTotalPage] = useState(1)

  useEffect(() => {
    fetchData()
  }, [page, search])

  const fetchData = async () => {
    const res = await axios.get(`http://localhost:9000/api/data?page=${page}&limit=${limit}&sort=${sort}&sortBy=${sortBy}&name=${search} `)
    setItem(res?.data?.data?.result)
    setTotalPage(res?.data?.data?.totalPage)
  }

  return (
    <>
      <div className="row mt-4">
        <div className="col-sm-1"></div>
        <div className="col-sm-10">
          <div className="row">
            <div className="col-sm-4"></div>
            <div className="col-sm-4"></div>
            <div className="col-sm-4">
              <input type="search" onChange={(e) => { setSearch(e.target.value) }} className='form-control border border-black my-3' placeholder='Search..... ' />
            </div>
          </div>
          <table className='table'>
            <thead className='text-center'>
              <tr className='table-dark'>
                <th>S.N.</th>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
              </tr>
            </thead>
            <tbody>
              {item.map((items, index) => {
                return (
                  <tr key={index} className='text-center'>
                    <td>{items._id}</td>
                    <td>{items.name}</td>
                    <td>{items.email}</td>
                    <td>{items.age}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          {item.length === 0 && <p className='text-center'>No Record Found</p>}

          {item.length !== 0 && <div className='d-flex justify-content-end'>
            <button className={`btn btn-dark ${page <= 1 ? `disabled` : ''} `} onClick={() => { setPage(page - 1) }}>Pre</button>
            <span className='mx-3'>{page}</span>
            <button className={`btn btn-dark ${page == totalPage ? `disabled` : " "}`} onClick={() => { setPage(page + 1) }}>Next</button>
          </div>}

        </div>
        <div className="col-sm-1"></div>
      </div>
    </>
  )
}

export default App
