import React from 'react'
import {assets} from '../assets/assets.js'
const Navbar = ({setToken}) => {
  return (
    <div className='flex flex-row justify-between px-[4%] py-2 gap-5 items-center'>
        <img className="w-[max(10%,80px)]"src={assets.logo}/>
        <button onClick={()=>setToken('')}className='bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm'>Logout</button>
    </div>
  )
}

export default Navbar