import React from 'react'
import Top from '../components/Top'
import Bottom from '../components/Bottom'
import Banner from '../components/Banner'
import Ads from '../components/Ads'
import Newarrivals from '../components/Newarrivals'
import { ContextApi } from '../components/ContextApi'
import BestSeller from '../components/BestSeller'
import Ads_2 from '../components/Ads_2'
import SpecialOffer from '../components/SpecialOffer'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <>
    <Banner/>
    <Ads/>
    <Newarrivals/>
    <ContextApi/>
    <BestSeller/>
    <Ads_2/>
    <SpecialOffer/>
    </>
  )
}

export default Home
