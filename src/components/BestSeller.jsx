import React from 'react'
import Container from './Container'
import PO from "../assets/po.png"
import PT from "../assets/pt.png"
import PTH from "../assets/pth.png"
import PF from "../assets/pf.png"

const BestSeller = () => {
  return (
    <div className="">
      <Container>
        <div className="flex justify-between">
          <div className="w-[24%]">
          <img src={PO} alt="" />
          </div>
          <div className="w-[24%]">
          <img src={PT} alt="" />
          </div>
          <div className="w-[24%]">
          <img src={PTH} alt="" />
          </div>
          <div className="w-[24%]">
          <img src={PF} alt="" />
          </div>
        </div>
      </Container>
    </div>
  )
}

export default BestSeller
