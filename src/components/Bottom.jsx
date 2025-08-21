import React, { useEffect, useRef, useState } from 'react'
import Container from './Container'
import { HiOutlineBars3BottomLeft } from 'react-icons/hi2'
import { CgSearchLoading } from 'react-icons/cg'
import { FaBuildingUser, FaCartPlus } from 'react-icons/fa6'
import { FaArrowCircleDown } from 'react-icons/fa'
import Img from "../assets/image.png"
import { RxCross2 } from 'react-icons/rx'

const Bottom = () => {
        let [category, setCategory] = useState()
        let [accShow, setaccShow] = useState()
        let [catShow, setcatShow] = useState()
        let cateRef = useRef()
        let accRef = useRef()
        let catRef = useRef()

        useEffect(() => {
                document.addEventListener("click", (e) => {
                        if (cateRef.current.contains(e.target)) {
                                setCategory(!category)
                        } else {
                                setCategory(false)
                        }
                        if (accRef.current.contains(e.target)) {
                                setaccShow(!accShow)
                        } else {
                                setaccShow(false)
                        }
                        if (catRef.current.contains(e.target)) {
                                setcatShow(!catShow)
                        } else {
                                setcatShow(false)
                        }
                })
        }, [category, accShow, catShow])
        return (
                <div className="py-4 bg-amber-50">
                        <Container>
                                <div className="flex">
                                        <div className="w-1/4 flex items-center font-semibold text-[20px] relative" ref={cateRef}>
                                                <HiOutlineBars3BottomLeft />
                                                <h3 className='pl-3'>Shop By Category</h3>
                                        </div>
                                        {category &&
                                                <div className="z-[2] absolute left-[5%] top-[20%] w-[300px] bg-black text-[rgba(255,255,255,0.7)] pl-3">
                                                        <ul>
                                                                <li className=' hover:pl-5 hover:font-semibold hover:text-white py-3 duration-300 ease-in-out'><a href="#">Accesories</a></li>
                                                                <li className=' hover:pl-5 hover:font-semibold hover:text-white py-3 duration-300 ease-in-out'><a href="#">Furniture</a></li>
                                                                <li className=' hover:pl-5 hover:font-semibold hover:text-white py-3 duration-300 ease-in-out'><a href="#">Electronics</a></li>
                                                                <li className=' hover:pl-5 hover:font-semibold hover:text-white py-3 duration-300 ease-in-out'><a href="#">Bag</a></li>
                                                                <li className=' hover:pl-5 hover:font-semibold hover:text-white py-3 duration-300 ease-in-out'><a href="#">Home Appience</a></li>
                                                        </ul>
                                                </div>
                                        }

                                        <div className="w-2/4 relative text-[20px]">
                                                <input className=' font-semibold pl-5 w-full bg-white py-3' type="search" placeholder='Search....' />
                                                <CgSearchLoading className=' absolute right-5 top-[50%] translate-[-50%]' />
                                        </div>

                                        <div className="w-1/4 flex justify-end gap-5 items-center text-[20px]">
                                                <div className="flex gap-2 relative" ref={accRef}>
                                                        <FaBuildingUser />
                                                        <FaArrowCircleDown />
                                                </div>
                                                {accShow &&
                                                        <div className="z-[2] absolute right-[5%] top-[20%] bg-black text-white w-[200px] text-center font-semibold">
                                                                <ul>
                                                                        <li className=' hover:bg-white hover:text-black'><a href="#">My Account</a></li>
                                                                        <li className=' hover:bg-white hover:text-black'><a href="#">Log Out</a></li>
                                                                </ul>
                                                        </div>
                                                }

                                                <div className=" relative" ref={catRef}>
                                                        <FaCartPlus />
                                                </div>
                                                {catShow &&
                                                        <div className="z-[2] absolute right-[5%] top-[20%] w-[300px] ">
                                                                <div className="flex h-[50%] bg-[rgba(230,230,230,0.96)]  gap-3  items-center">
                                                                        <div className="">
                                                                                <img src={Img} alt="" />
                                                                        </div>
                                                                        <div className="">
                                                                                <h5>Smart Black Watch</h5>
                                                                        </div>
                                                                        <div className="" >
                                                                                <RxCross2 />
                                                                        </div>
                                                                </div>

                                                                <div className="pt-3 h-[50%] bg-white">
                                                                        <h3 className=' font-semibold'><span className='pr-3 pt-3 opacity-30'>Subtotal:</span>$44:00</h3>
                                                                        <div className="">
                                                                                <button className=' hover:bg-black hover:text-white font-semibold border-2 border-[black] py-1 px-3'>Viewcart</button>
                                                                                <button className=' hover:bg-black hover:text-white font-semibold border-2 border-[black] py-1 px-3 ml-3'>Checkout</button>
                                                                        </div>
                                                                </div>
                                                        </div>
                                                }
                                        </div>
                                </div>
                        </Container>
                </div>
        )
}

export default Bottom
