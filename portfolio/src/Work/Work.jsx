import React, { useEffect, useState, useRef} from 'react'
import CountUp from 'react-countup'
import {useInView} from 'react-intersection-observer'
import './Work.css'
export default function Work() {
   const [counters, setCounters] = useState({})

   useEffect(()=>{
    const h2s =document.querySelectorAll('h2[data-target]');
    h2s.forEach((h2)=>{
      const target = parseInt(h2.dataset.target, 10)
      if(!isNaN(target) && target >0){
        setCounters((prev)=>({
          ...prev,
          [h2.dataset.target]: 0, 
        }));
        let start =0
        const end =target
        if(start === end) return

        const increment = Math.ceil(end/100);
        const timer =setInterval(()=>{
          setCounters((prev)=>{
            const current = prev[h2.dataset.target] || 0;
            const nextCount = current + increment >= end ? end : current + increment;
            return{
              ...prev,
              [h2.dataset.target]: nextCount,
            }
          })
        }, 20)
        return ()=>clearInterval(timer)
      }
    })
   }, [])
  return (
    <div className='detail-work sm:flex-col sm:flex gap-5 flex  flex-col px-5  sm:px-5 mt-10 ' data-aos='fade-up'>
      <div className="sm:flex gap-5 flex-col flex sm:flex-row">
        <div  className="bg-indigo-600 dark:bg-white shadow-xl border-gray-300 sm:justify-center items-center p-5 pl-7 flex gap-3 sm:w-[230px] h-[100px]" data-aos='fade-up'>
          <div>
          <h2  data-target="5" className=" text-4xl text-white dark:text-black font-medium">
            {counters["5"] || 0}
          </h2>
          </div>
          <div className="bg-('#3B82F6') text-gray-400 ">
            <p className="text-xl">Years of</p>
            <h5 className='text-xl font-medium'>Experience</h5>
          </div>
        </div>
        <div  className="bg-indigo-600 dark:bg-white shadow-xl border-gray-300 sm:justify-center items-center p-5 flex gap-5 sm:w-[230px] h-[100px] sm:pl-7" data-aos='fade-up'>
          <div >
          <h2 data-target="100" className="text-4xl text-white font-medium">
          {counters["100"] || 0}
          </h2>
          </div>
          <div className="texts1 text-gray-400">
            <p className="text-xl">Happy</p>
            <h5 className='text-xl font-medium'>Clients</h5>
          </div>
        </div>
        <div  className="bg-indigo-600 dark:bg-white shadow-xl border-gray-300 sm:justify-center items-center p-5 flex gap-5 sm:w-[230px] h-[100px] sm:pl-7" data-aos='fade-up'>
          <div >
          <h2 data-target="200" className="text-4xl text-white font-medium">
          {counters["200"] || 0}
          </h2>
          </div>
          <div className=" text-gray-400">
            <p className="text-xl">Complete</p>
            <h5 className='text-xl font-medium'>Projects</h5>
          </div>
        </div>
        </div>
        <hr className='w-full text-slate-400 h-2'/>
    </div>
  )

  }