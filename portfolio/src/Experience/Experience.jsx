import React from 'react'
import './Experience.css'
export default function Experience() {
  return (
    <div className='experience mx-5 mt-10 mb-12 ' data-aos='fade-up'>
        <h1 className="text-black dark:text-white text-4xl mb-10 font-medium ">Experience</h1>
        <div className="flex gap-9">
        <div className="text-white ">
            <div className="border-s-2 border-black dark:border-white sm:h-95 h-100" >
            <div className='text-3xl text-black dark:text-white top-0 sm:mt-24.5 mt-25  absolute'>&#8594;</div>
            <div className='text-3xl text-black dark:text-white top-0 sm:mt-54 mt-60.5  absolute'>&#8594;</div>
            <div className='text-3xl text-black dark:text-white top-0 sm:mt-84 mt-96.5 absolute'>&#8594;</div>
           </div> 
          </div>
          <div className='flex flex-col'>
        <div className="experience-right mb-5">
        <h4 className='text-black text-2xl mb-5 mt-5 dark:text-white'>Frontend Developer</h4>
          <p className='text-gray-500 dark:text-white'>
            Soft Company | 2020 for 2 yrs help them design a scalable user interface and responsive design
          </p>
          </div>
          <div className="mb-5">
          <h4 className='text-black dark:text-white text-2xl mb-5'>Backend Developer</h4>
          <p className='text-gray-500 dark:text-white'>
            Soft Company | 2020 for 2 yrs help them design a scalable user interface and responsive design
          </p>
          </div>
          <div className="mb-5">
          <h4 className='text-black dark:text-white text-2xl mb-5'>Data Analyst</h4>
          <p className='text-gray-500 dark:text-white'>
            Soft Company | 2020 for 2 yrs help them design a scalable user interface and responsive design
          </p>
          </div>
          </div>
          </div>
    </div>
  )
}
