import React from 'react'
import './Detail.css'
export default function Detail() {
  return (
    <div className='detail mx-5 text-white justify-center' data-aos='fade-up'>
        <div className="detail-1 flex-col flex gap-2 sm:gap-5 sm:flex-row">
          <div className="flex-col  leading-7" data-aos='fade-up'>
          <label className='flex gap-2 text-black dark:text-white'>
            <span className='text-indigo-500'>Names:</span>Ojomu Mayowa
          </label>
          <label className='flex gap-2 text-black dark:text-white'>
            <span className='text-indigo-500'>Degree:</span>Bachelor
          </label>
          <label className='flex gap-2 text-black'>
            <p><span className='text-indigo-500' > Phone:</span> +234 9077 37171</p>
          </label>
          <label className='flex gap-2 text-black dark:text-white'>
            <p className='text-indigo-500'>Address:</p>4, Omolabake off Odogunyo,Ikorodu Lagos.
          </label>
          </div>
          <div className='sm:flex-col sm:flex leading-7' data-aos='fade-up'>
          <label className='flex gap-2 text-black dark:text-white'>
            <span className='text-indigo-500'>Birthday:</span>25, August 2004
          </label>
          <label className='flex gap-2 text-black dark:text-white'>
            <span className='text-indigo-500'>Experience:</span>5 years
          </label>
          <label className='flex gap-2 text-black dark:text-white'>
            <span className='text-indigo-500'>Email:</span>Ojomumayowa@gmail.com
          </label>
          </div>
          </div>
        </div>
  )
}
