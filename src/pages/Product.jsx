import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
  return (
    <div className='flex justify-center gap-4 pt-4'>
      <Link className='text-lg font-bold ' to='/product/men'>Men</Link>
      <Link className='text-lg font-bold ' to='/product/women'>Women</Link>
      <Outlet/>
    </div>
  )
}

export default Product