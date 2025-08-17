import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Aos from 'aos'
import 'aos/dist/aos.css'
import './index.css'
import Profile from "./Profile/Profile.jsx";
import About from "./About/About.jsx";
import 'bootstrap-icons/font/bootstrap-icons.css'
import Detail from "./Detail/Detail.jsx";
import Work from "./Work/Work.jsx";
import Experience from "./Experience/Experience.jsx";
import Skill from "./Skill/Skill.jsx";
import Newsletter from "./Newsletter/Newsletter";
import Services from "./Services/Services";
import Portfolio from "./portfolio/Portfolio";
import BackTop from './backTop/backTop'
import './index.css'
import Contact from "./Contact/Contact";
import Footer from "./Footer/Footer";
import Loop from "./Loop/Loop.jsx";
function App() {
  useEffect(()=>{
    Aos.init({
      duration:1000,
      once:true
    })
  },[])

  return (
    <>
    <div className='sm:flex sm:flex-row max-w-sm  sm:max-w-full dark:bg-black font-"Montserrat", sans-serif'>
      <Profile/>
      <div className="sm:flex sm:flex-col ml-4  sm:ml-[540px] sm:max-w-3xl sm:px-5  ">
      <About />
      <Detail/>
       <Work/> 
       <Skill/> 
      <Experience/> 
      <Newsletter/>
      <div className='flex flex-col gap-7'>
      <Services/>
      <Portfolio/>
      <Loop/>
      <Contact/>
      <Footer/>
      <BackTop/>
      </div>
      </div>
      </div>
    </>
  );
}

export default App;
