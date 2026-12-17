import React from 'react'
import { Children } from 'react'
import { Navigate } from 'react-router-dom'

const PrivateRoutes = ({children}) => {
let token = sessionStorage.getItem("token")

  return token ? Children : <Navigate to = {"/login"} />
}

export default PrivateRoutes