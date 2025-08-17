import React, { useEffect, useState } from 'react'
import './backTop.css'
export default function backTop() {
    const [isVisible, setIsVisible]=useState(false)

    useEffect(()=>{
        const toggleVisiblity= () =>{

        if(window.scrollY>300){
            setIsVisible(true)
        }else{
            setIsVisible(false)
        }
        }
        window.addEventListener('scroll', toggleVisiblity)

        return () =>window.removeEventListener('scroll', toggleVisiblity)
    },[])

    const scrollToTop=()=>{
        window.scrollTo({
            top:0,
            behavior:'smooth',
        })
    }
  return (
    <div className='  '>
     <button onClick={scrollToTop} className={` ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none '} fixed z-50 border-indigo-600 sm:right-4 right-4  bottom-7 rounded-full w-15 h-15 border-3 text-3xl bg-white`}>&#8593;</button>
    </div>
  )
}
