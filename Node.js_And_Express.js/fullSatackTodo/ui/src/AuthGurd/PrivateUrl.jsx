import React from 'react'
import { Navigate } from 'react-router-dom'

function PrivateUrl({ children }) {

    const token = JSON.parse(localStorage.getItem("token"))
    if (!token) return <Navigate to='/' replace />
    console.log(token);
    

    return children
}

export default PrivateUrl
