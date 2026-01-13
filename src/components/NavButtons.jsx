import React from 'react'
import { useNavigate } from 'react-router-dom'

const NavButtons = () => {
    let navigate=useNavigate();

  return (
    <div className='bg-cyan-900 flex gap-5 px-8 py-4 justify-center'>
        <button onClick={()=>{
            navigate('/')
        }} className='font-bold text-lg rounded bg-amber-400 px-4 py-2'>Homepage</button>
        <button onClick={()=>{
            navigate(-1)
        }} className='font-bold text-lg rounded bg-amber-400 px-4 py-2'>Prev</button>
        <button onClick={()=>{
            navigate(+1)
        }} className='font-bold text-lg rounded bg-amber-400 px-4 py-2'>Next</button>

    </div>
  )
}

export default NavButtons