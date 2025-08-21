import React from 'react'

const Container = ({children, className}) => {
  return (
    <div className="">
        <div className={`max-w-[1320px] mx-auto ${className}`}>{children}</div>
    </div>
  )
}

export default Container
