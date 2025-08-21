import React from 'react'
import Container from './Container'
import C from "../assets/c.png"
import Hp from "../assets/hp.png"
import Sg from "../assets/sg.png"
import Nt from "../assets/nt.png"

const SpecialOffer = () => {
  return (
    <div className="">
        <Container>
                <div className="flex justify-between">
                        <div className="w-[24%]">
                                <img src={C} alt="" />
                        </div>
                        <div className="w-[24%]">
                                <img src={Hp} alt="" />
                        </div>
                        <div className="w-[24%]">
                                <img src={Sg} alt="" />
                        </div>
                        <div className="w-[24%]">
                                <img src={Nt} alt="" />
                        </div>
                </div>
        </Container>
    </div>
  )
}

export default SpecialOffer
