import React, { useContext } from 'react'
import Container from './Container'
import Sg from "../assets/sg.png"
import { IoGitCompareSharp, IoHeartSharp } from 'react-icons/io5'
import { FaCartArrowDown } from 'react-icons/fa6'
import { ApiData } from './ContextApi'
import Slider from 'react-slick'
import { FaLongArrowAltLeft, FaLongArrowAltRight } from 'react-icons/fa'
import { Link } from 'react-router-dom'



function SampleNextArrow(props) {
        const {  style, onClick } = props;
        return (
                <div
                        className=' absolute right-0 top-[50%] translate-[-50%] z-[2] '
                        onClick={onClick}
                ><FaLongArrowAltRight className='text-[20px] bg-[gray] w-[30px] h-[30px] rounded-full cursor-pointer'/></div>
        );
}

function SamplePrevArrow(props) {
        const {  style, onClick } = props;
        return (
                <div
                        className=' absolute left-0 top-[50%] translate-[-50%] z-[2]'
                        onClick={onClick}
                ><FaLongArrowAltLeft className='text-[20px] bg-[gray] w-[30px] h-[30px] rounded-full cursor-pointer'/></div>
        );
}

const Newarrivals = () => {
        let data = useContext(ApiData)

        var settings = {

                infinite: true,
                speed: 500,
                slidesToShow: 4,
                slidesToScroll: 1,
                nextArrow: <SampleNextArrow />,
                prevArrow: <SamplePrevArrow />
        };
        return (
                <div className="">
                        <Container>
                                <div className="">
                                        <h2 className=' font-bold text-[30px] pb-5'>New Arrivals</h2>
                                        <Slider {...settings}>
                                                {data.map((items) => (
                                                        <div className="px-5">
                                                                <div className="">
                                                                        <div className="relative group">
                                                                                <Link to="/products">
                                                                                <img src={items.thumbnail} alt="" />
                                                                                </Link>
                                                                                <div className=" absolute bottom-0 left-0 w-full justify-end bg-white opacity-0 group-hover:opacity-100 cursor-pointer duration-300">
                                                                                        <ul className=''>
                                                                                                <li className='gap-3 justify-end py-3 flex items-center'><span>Add To Wish List</span><IoHeartSharp /></li>
                                                                                                <li className='gap-3 justify-end py-3 flex items-center'><span>Compare</span><IoGitCompareSharp /></li>
                                                                                                <li className='gap-3 justify-end py-3 flex items-center'><span>Add To Cart</span><FaCartArrowDown /></li>
                                                                                        </ul>
                                                                                </div>
                                                                        </div>
                                                                </div>

                                                                <div className="">
                                                                        <div className="flex justify-between">
                                                                                <p className=' font-bold'>{items.title}</p>
                                                                                <h6 className=' opacity-30'>${items.price}</h6>
                                                                        </div>

                                                                </div>
                                                        </div>
                                                ))}
                                        </Slider>
                                </div>
                        </Container>
                </div>
        )
}

export default Newarrivals
