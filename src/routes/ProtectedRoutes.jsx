import React from 'react'
import { Navigate ,Outlet} from 'react-router-dom'

const ProtectedRoutes = () => {
    const jwtToken=localStorage.getItem("jwtToken")

    if(jwtToken){
        return <Navigate to='/login' replace/>
    }

  return (
    <div><Outlet></Outlet></div>
  )
}

export default ProtectedRoutes