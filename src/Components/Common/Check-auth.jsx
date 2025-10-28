import React, { useEffect } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'

export const CheckAuthComponent = () => {
    const location = useLocation()
    const navigate = useNavigate()
  useEffect(()=>{
    if(location.pathname !== '/'){
       navigate('/')
    }
    console.log('run')
  },[])
}
