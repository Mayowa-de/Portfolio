import React from 'react'
import './Footer.css'
export default function Footer() {
  return (
    <div className='bg-slate-300 text-gray-200 ml-4 justify-center flex flex-col '>
      <div className='mt-10 flex justify-center'>
        <div className='bg-gray-700 border-2 w-12 h-10 hover:border-indigo-500 justify-center items-center flex'>
            <a href='https://m.facebook.com' target='_blank'><i className='bi bi-facebook text-2xl'></i></a>
        </div>
        <div className='bg-gray-700 border-2 w-12 h-10 hover:border-indigo-500 justify-center items-center flex'>
            <a href='https://github.com/Mayowa-de' target='_blank'><i className='bi bi-github text-2xl'></i></a>
        </div>
        <div className='bg-gray-700 border-2 w-12 h-10 hover:border-indigo-500 justify-center items-center flex'>
            <a href='' target='_blank'><i className='bi bi-linkedin text-2xl'></i></a>
        </div>
        <div className='bg-gray-700 border-2 w-12 h-10 hover:border-indigo-500 justify-center items-center flex'>
            <a><i className='bi bi-instagram text-2xl'></i></a>
        </div>
      </div>
      <div className='text-black justify-center items-center flex flex-col'>
      <div className='flex gap-7 mt-2'>
        <p className='text-3'>Privacy</p>
        <p className='text-3'>Terms</p>
        <p className='text-3'>FAQs</p>
        <p className='text-3'>Help</p>
      </div>
      <div className='flex mt-2 mb-10'>
          <p className='text-3'>&copy; All Right Reserved Designed by Mayortech</p>
      </div>
      </div>
    </div>
  )
}
