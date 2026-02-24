import React from 'react'
import { Navigate } from 'react-router-dom'

const WithPublicAuth = (PublicComponents) => {

    return (props) => {
        const token = localStorage.getItem("token")
        if (token) return <Navigate to='/create' replace />
        return <PublicComponents {...props} />
    }
}

export default WithPublicAuth
