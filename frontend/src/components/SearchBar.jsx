import React,{useState} from 'react'
import {useLocation} from 'react-router-dom'
import {ShopContext} from '../context/ShopContext'
import {useContext} from 'react'
import { assets } from '../assets/assets'
import { useEffect } from 'react'
const SearchBar = () => {
  const {search,setSearch,showSearch,setShowSearch} =useContext(ShopContext)
  const [visible,setVisible]=useState(false)
  const location =useLocation();
  useEffect(()=>{
    //console.log(location.pathname)
    if(location.pathname.includes('collection')){
        setVisible(true)
    }
    else{
        setVisible(false)
    }
  },[location])
  return showSearch && visible ?(
    <div className='bg-gray-50 text-center'>
        <div className='inline-flex items-center justify-center border border-gray-400 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2'>
            <input className='flex-1 outline-none bg-inherit text-sm' value={search} onChange={(e)=>setSearch(e.target.value)} type='text' placeholder='Search' />
            <img src={assets.search_icon} className='w-4'/>
        </div>
        <img onClick={()=>setShowSearch(false)} className='inline w-3 cursor-pointer' src={assets.cross_icon} />
    </div>
  ) : null
}

export default SearchBar