import React from 'react'
import './Newsletter.css'
export default function Newsletter() {
  return (
    <div className='bg-indigo-500  flex gap-5 flex-col max-w-md sm:max-w-5xl  mx-5 h-50 justify-center items-center mb-10' data-aos='fade-up'>
        <h1 className='text-white md:text-3xl text-2xl justify-center'>Subscibe To My Newsletter</h1>
      <div className=" flex justify-center md:w-2xl w-[50%] md:h-12 h-10 mb-5">
        <input type="email" className="border-none w-50 bg-white md:w-100 md:h-12 p-4 focus:outline-0 text-3" placeholder='Your Email Here' />
        <button  className="bg-green-600 w-30 sm:h-12 cursor-pointer p-2 md:text-2xl text-[15px] text-white">Subscribe</button>
      </div>
    </div>
  )
}
