import React from 'react'
import { Navigate } from 'react-router-dom'

function WithAuth(WrappedComponents) {
    return (props) => {
        const token = JSON.parse(localStorage.getItem("token"))
        if (!token) return <Navigate to='/' replace />
        return <WrappedComponents {...props} />
    }
}

export default WithAuth









//yesa compents wo change honey per hi render ho 
