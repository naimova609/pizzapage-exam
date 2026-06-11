import React from 'react'
import Button from './Button'
import Navbar from './Navbar'
import shourav from '../assets/shourav-sheikh-a66sGfOnnqQ-unsplash 1.png'
import shourav1 from '../assets/shourav-sheikh-xLfqx4Psf94-unsplash 1.png'
import pizza from '../assets/pizza 1.png'

const Header = () => {
  return (
    <header>
          <Navbar /><br className='hidden sm:block' />
          <img src={pizza} alt="" className='absolute left-[1200px] top-[0px]' />
          <div className='sm:flex block py-10 sm:px-30 px-5 justify-between items-center'>
              <div className='sm:hidden block'>
                  <img src={shourav1} alt="" />
              </div>
              <div className='sm:w-[50%] w-[90%] sm:m-0 m-auto text-start'>
                  <h1 className='text-6xl'>The Fastest <br /> Pizza  ⚡ Delivery</h1><br/>
                  <p>We will deliver juicy pizza for your family in 30 <br/> minutes, if the courier is late - pizza is free!</p><br />
                  <p>Cooking process:</p>
                  <img src={shourav} className='mx-[-35px]' alt="" />
                  <div className='flex justify-start items-center'>
                      <Button btnData="To order" style={"bg-gradient-to-r from-orange-500 to-amber-400 relative z-10"} />
                      <Button btnData="Pizza-Menu" style={"bg-transparent text-orange-500 px-6 py-2 border-[1px] border-orange-500 relative right-[70px] pl-20"}  />
                  </div>
              </div>
              <div className='hidden sm:block'>
                  <img src={shourav1} alt=""/>
              </div>
          </div><br /><br/>
    </header>
  )
}

export default Header
