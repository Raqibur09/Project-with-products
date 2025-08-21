import React from 'react'
import Container from '../components/Container'
import { Link } from 'react-router-dom'

const Products = () => {
  return (
    <div className="">
        <Container>
                <div className="py-10">
                        <h2 className=' font-bold text-[30px]'>Products</h2>
                        <p><Link to="/">Home</Link> / <Link to={"/products"}>Products</Link></p>
                </div>
        </Container>
    </div>
  )
}

export default Products
