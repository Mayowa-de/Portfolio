import React from 'react'
import './Portfolio.css'
import Ecommerce from '../assets/ecommerce-1.png'
import Blog from '../assets/blog-1.png'
export default function Portfolio() {
  return (
    <div className='max-w-[100%] mt-200 sm:mt-90 mx-5 mb-12' data-aos='fade-up'>
       <div className='flex flex-col  sm:grid sm:grid-col max-w-full'>
        <h1 className="text-black dark:text-white text-3xl font-bold  mb-10">Portfolio</h1>
      <div className=" max-w-[100%] md:50 h-70 sm:grid sm:grid-cols-2 gap-5  flex-col flex border-0 top-0">
        <div className='bg-white w-[100%] sm:h-[400px] border-2 border-gray-400 rounded-sm  shadow-xl' data-aos='fade-up'>
      <img src={Ecommerce} className='rounded-sm border-0' alt="" />
      <div className='flex gap-7 items-center px-4 mt-2'>
      <h3 className=' text-2 font-bold text-black '>E-commerce Platform</h3>
      <a href='https://github.com/Mayowa-de' target='_blank'> <i className='bi bi-github '></i></a>
        <a><i className='bi bi-arrow-up-right-square'></i></a>
        </div>
        <div className='max-w-[100%] flex flex-col mb-10'>
      <p className='text-gray-500 w-full text-[13px]  text-justify p-4 mb-5'>Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard</p>
      <div className='grid grid-cols-3 justify-center items-center gap-2 px-4 max-w-2xs'>
      <div className='bg-slate-300 rounded-md px-2 w-[70px] h-[25px] text-center text-2'>React</div>
      <div className='bg-slate-300 rounded-md px-2 w-[70px] h-[25px] text-center text-2'>Node.js</div>
      <div className='bg-slate-300 rounded-md px-2 w-[100px] h-[25px] text-center text-2'>PostgreSQL</div>
      <div className='bg-slate-300 rounded-md px-2 w-[70px] h-[25px] text-center text-2'>Stripe</div>
      </div>
      </div>
      </div>
      <div className='bg-white w-[100%] sm:h-[400px] h-500px border-2 border-gray-400 rounded-sm  shadow-xl mb-5' data-aos='fade-up'>
      <img src={Blog} alt="" className='rounded-sm border-0' />
      <div className='flex px-4 gap-7 mt-2  items-center'>
      <h3 className='p-2 font-bold text-black text-[17px] '>Blog Platform</h3>
      <a href='https://github.com/Mayowa-de/my-blog_website' target='_blank'> <i className='bi bi-github '></i></a>
        <a href='my-blog-website-tawny.vercel.app' target='_blank'><i className='bi bi-arrow-up-right-square'></i></a>
        </div>
        <div className='flex flex-col px-4 max-w-[100%] mb-10'>
      <p className='text-gray-500 p-2 w-full text-[13px] mb-5 text-justify'>FullStack Blog Platform bringing trending and fun story on Tech and Travel</p>
      <div className='grid grid-cols-3 justify-center items-center gap-2 px-4 max-w-2xs'>
      <div className='bg-slate-300 rounded-md px-2 w-[70px] h-[25px] text-center text-2'>React</div>
      <div className='bg-slate-300 rounded-md px-2 w-[70px] h-[25px] text-center text-2'>Django</div>
      <div className='bg-slate-300 rounded-md px-2 w-[70px] h-[25px] text-center text-2'>MySQL</div>
      <div className='bg-slate-300 rounded-md px-2 w-[70px] h-[25px] text-center text-2'>Stripe</div>
      </div>
      </div>
      </div>
      <div className='bg-white w-[100%]  border-2 border-gray-400 rounded-sm text-center shadow-xl' data-aos='fade-up'>
      <img src={Ecommerce} alt=""  className='rounded-sm' />
      <div className='flex gap-7 items-center mt-2  px-4'>
      <h3 className='text-black text-[17px] font-bold '>To-do list website</h3>
      <a href='https://github.com/Mayowa-de' target='_blank'> <i className='bi bi-github '></i></a>
        <a href='#'><i className='bi bi-arrow-up-right-square'></i></a>
        </div>
        <div className='flex flex-col gap-2 px-2 mb-10'>
      <p className='text-gray-500 w-full p-2 text[13px] mb-5 text-justify'>Collaborative task management tool with real time updates, team collaboration, and progress tracking</p>
      <div className='grid grid-cols-3 justify-center items-center gap-2 px-4 max-w-2xs'>
      <div className='bg-slate-300 rounded-md px-2 w-[70px] h-[25px] text-center text-2'>Nextjs</div>
      <div className='bg-slate-300 rounded-md px-2 w-[70px] h-[25px] text-center text-2'>Django</div>
      <div className='bg-slate-300 rounded-md px-2 w-[100px] h-[25px] text-center text-2'>GraphQL</div>
      <div className='bg-slate-300 rounded-md px-2 w-[75px] h-[25px] text-center text-2'>Socket.io</div>
      </div>
      </div>
      </div>
      </div>
      </div>
    </div>
  )
}
