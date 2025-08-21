import React from 'react'
import Container from './Container'
import Logo from "../assets/logo.png"
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className="">
        <Container>
                <div className="py-7 flex">
                        <div className="w-1/12">

                        <h6 className=' font-bold'>Menu</h6>
                        <div className=" opacity-30">
                        <p>Home</p>
                        <p>Home</p>
                        <p>Home</p>
                        <p>Home</p>
                        <p>Home</p>
                        </div>
                        </div>
                        
                        <div className="w-1/12"></div>

                        <div className="w-2/12">
                        <h6 className=' font-bold'>Shop</h6>
                        <div className=" opacity-30">
                        <p>Category 1</p>
                        <p>Category 2</p>
                        <p>Category 3</p>
                        <p>Category 4</p>
                        <p>Category 5</p>
                        </div>
                        </div>

                        <div className="w-2/12">
                        <h6 className=' font-bold'>Help</h6>
                        <div className=" opacity-30">
                        <p>Secure Payments</p>
                        <p>Shipping</p>
                        <p>Special E-shop</p>
                        <p>Shipping</p>
                        <p>Secure Payments</p>
                        </div>
                        </div>

                        <div className="w-1/12"></div>

                        <div className="w-4/12">
                        <div className=" font-bold">
                        <p>01303152832</p>
                        <p>mdraqiburrahman09@gmail.com</p>
                        </div>
                        </div>

                        <div className="w-1/12"></div>

                        <div className="w-4/12 text-center">
                        <img src={Logo} alt="" />
                        </div>
                </div>

                <div className="flex pb-5 justify-between items-center">
                  <div className="flex gap-5 ">
                    <FaFacebook />
                  <FaLinkedin />
                  <FaInstagram />
                  </div>
                  <div className=" text-[14px]">
                    <p>2020 Orebi Minimal eCommerce Figma Template by Adveits</p>
                  </div>
                </div>
        </Container>
    </div>
  )
}

export default Footer
