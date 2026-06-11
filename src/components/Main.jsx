import React from 'react'
import '../index.css'
import '../App.css'
import rectangle10 from '../assets/dodo.png'
import rectangle11 from '../assets/Rectangle 11.png'
import rectangle13 from '../assets/Rectangle 13.png'
import alex from '../assets/alex-haney-CAhjZmVk5H4-unsplash 1.png'
import rectangle9 from '../assets/Rectangle 9.png'
import rectangle110 from '../assets/pizza2.png'
import rectangle12 from '../assets/Rectangle 12.png'
import Button from './Button'

const Main = () => {
  return (
    <div className='gap-5 px-5 py-5 '>
      <div className='grid sm:grid-cols-3 grid-cols-1 grid-rows-1 gap-4'>
        <div className='main2   flex flex-col justify-between py-17 items-start px-10 rounded-4xl' style={{backgroundImage: `url(${rectangle13})`}}>
          <h3 className='text-2xl font-bold text-white'>HOW WE <br /> COOKING</h3><br />
          <Button btnData="More" style={"bg-gradient-to-r from-orange-500 to-amber-400 text-white"} />
        </div>
        <div className='main2  flex flex-col justify-between py-17 items-start px-10 rounded-4xl' style={{backgroundImage: `url(${rectangle11})`}}>
          <h3 className='text-2xl font-bold text-white'>OUR BLOG</h3><br />
          <Button btnData="More" style={"bg-gradient-to-r from-orange-500 to-amber-400 text-white"} />
        </div>
        <div className='main2  flex flex-col sm:text-end text-start justify-end sm:py-5 py-20 sm:px-12 px-5 items-start sm:items-end'>
          <h1 className='text-6xl font-bold'>Events</h1><br />
          <p>There are regular events in our pizzeria that will allow you to eat delicious food for a lower price!</p>
        </div>
      </div><br />
      <div className='grid sm:grid-cols-2 grid-cols-1 grid-rows-1 gap-4'>
        <div className='main2   flex flex-col justify-between py-17 items-start px-10 rounded-4xl' style={{ backgroundImage: `url(${alex})` }}>
          <h1 className='text-3xl font-bold'>TWO PIZZA <br/> FOR 1 PRICE</h1><br />
          <Button btnData="More" style={"bg-gradient-to-r from-orange-500 to-amber-400 text-white"} />
        </div>
        <div className='main2   flex flex-col justify-between py-17 items-start px-10 rounded-4xl' style={{ backgroundImage: `url(${rectangle9})` }}>
          <h1 className='text-3xl font-bold'>KITCHEN <br/> TOUR</h1><br />
          <Button btnData="More" style={"bg-gradient-to-r from-orange-500 to-amber-400 text-white"} />
        </div>
      </div><br/>
      <div className='grid sm:grid-cols-3 grid-cols-1 grid-rows-1 gap-4'>
      <div className='main2   flex flex-col justify-between py-17 items-start px-10 rounded-4xl' style={{ backgroundImage: `url(${rectangle10})` }}>
        <h3 className='text-2xl font-bold text-white'>FREE COFFEE <br /> FOR 3 PIZZA</h3><br />
        <Button btnData="More" style={"bg-gradient-to-r from-orange-500 to-amber-400 text-white"} />
      </div>
      <div className='main2  flex flex-col justify-between py-17 items-start px-10 rounded-4xl' style={{ backgroundImage: `url(${rectangle110})` }}>
        <h3 className='text-2xl font-bold text-white'>OUR <br /> INSTAGRAM</h3><br />
        <Button btnData="More" style={"bg-gradient-to-r from-orange-500 to-amber-400 text-white"} />
      </div>
      <div className='main2   flex flex-col justify-between py-17 items-start px-10 rounded-4xl' style={{ backgroundImage: `url(${rectangle12})` }}>
        <h3 className='text-2xl font-bold text-white'>WHERE ARE <br /> YOU CHOOSE <br /> US?</h3><br />
        <Button btnData="More" style={"bg-gradient-to-r from-orange-500 to-amber-400 text-white"} />
        </div>
      </div><br/>
    </div>
  )
}


export default Main