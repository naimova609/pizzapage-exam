import React from 'react'
import Button from './Button'
import group4 from '../assets/Group 4 (1).png'
import group68 from '../assets/Group 68 (1).png'

const Navbar = () => {
  return (
      <nav className='flex justify-between items-center py-5 sm:px-20 px-5'>
          <h2 className='text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400 font-bold text-2xl '>pizzashop</h2>
          <div className='sm:flex hidden justify-center items-center gap-10'>
              <p>Home</p>
              <p>Menu</p>
              <p>Events</p>
              <p>About us</p>
          </div>
          <div className='flex justify-end items-center gap-10'>  
        <Button btnData="Log in" style={"sm:block hidden bg-gradient-to-r from-orange-500 to-amber-400"} />
          <img src={group4} alt=""/>
          <img src={group68} className='sm:hidden block' alt=""/>
          </div>

    </nav>
  )
}

export default Navbar