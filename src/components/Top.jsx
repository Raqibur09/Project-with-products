import React from 'react'
import Container from './Container'
import Logo from "../assets/Logo.png"

const Top = () => {
  return (
    <div className="py-5">
        <Container>
                <div className="flex">
                        <div className="">
                                <img src={Logo} alt="" />
                        </div>
                        <div className="mx-auto">
                                <ul className='flex gap-5 font-semibold'>
                                        <li><a href="#">Home</a></li>
                                        <li><a href="#">Shop</a></li>
                                        <li><a href="#">About</a></li>
                                        <li><a href="#">Blog</a></li>
                                        <li><a href="#">Contacts</a></li>
                                        <li><a href="#">Journal</a></li>
                                </ul>
                        </div>
                </div>
        </Container>
    </div>
  )
}

export default Top
