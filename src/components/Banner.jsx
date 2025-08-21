import React from 'react'
import Container from './Container'
import Ban from "../assets/Group 10.png"
import Slider from 'react-slick';

function SampleNextArrow(props) {
        const {  style, onClick } = props;
        return (
                <div
                        className=' absolute right-10 top-[50%] translate-[-50%]'
                        onClick={onClick}
                >Next</div>
        );
}

function SamplePrevArrow(props) {
        const {  style, onClick } = props;
        return (
                <div
                        className=' absolute left-10 top-[50%] translate-[-50%]'
                        onClick={onClick}
                >Prev</div>
        );
}

const Banner = () => {
        var settings = {
                dots: true,
                arrows: false,
                slidesToShow: 1,
                slidesToScroll: 1,
                nextArrow: <SampleNextArrow />,
                prevArrow: <SamplePrevArrow />,
                appendDots: dots => (
                        <div
                                style={{
                                        position: 'absolute',
                                        left:"7%",
                                        top:"50%",
                                        transform: "translate-y-[-50%]",
                                        borderRadius: "10px",
                                        padding: "10px 0",
                                        
                                }}
                        >
                                <ul style={{ margin: "0px",  display: "flex", flexDirection: "column",}}> {dots} </ul>
                        </div>
                ),
                customPaging: i => (
                        <div
                                style={{
                                        width: "30px",
                                        color: "black",
                                        padding: "10px 0",
                                        borderRight: "2px white solid",
                                }}
                        >
                                0{i + 1}
                        </div>
                )
        };
        return (
                <>
                <section className=''>
                        
                        <Slider {...settings}>
                                <div className="">
                                        <img src={Ban} alt="" />
                                </div>
                                <div className="">
                                        <img src={Ban} alt="" />
                                </div>
                                <div className="">
                                        <img src={Ban} alt="" />
                                </div>
                                <div className="">
                                        <img src={Ban} alt="" />
                                </div>
                        </Slider>
                </section>
                
                </>
        )
}

export default Banner
