import React from 'react'
import { Outlet } from 'react-router'
import Header from '../Header'

function simpleout() {
  return (
    <>
    <Header />
        <Outlet />  
    
    </>
  )
}

export default simpleout