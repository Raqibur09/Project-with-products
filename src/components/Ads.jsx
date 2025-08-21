import React from 'react'
import Container from './Container'
import One from "../assets/one.png"
import Two from "../assets/two.png"
import Three from "../assets/three.png"

const Ads = () => {
  return (
    <div className="py-10">
        <Container>
                <div className="flex justify-around">
                        <div className="w-[48%]">
                                <img src={One} alt="" />
                        </div>
                        <div className="w-[48%]">
                                <img src={Two} alt="" />
                                <img className=' pt-8' src={Three} alt="" />
                        </div>
                </div>
        </Container>
    </div>
  )
}

export default Ads
