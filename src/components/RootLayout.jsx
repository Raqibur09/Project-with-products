import React from 'react'
import Bottom from './Bottom'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Top from './Top'

const RootLayout = () => {
  return (
    <>
    <Top/>
    <Bottom/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default RootLayout
