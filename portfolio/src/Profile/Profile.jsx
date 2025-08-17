import React from "react";
import { useEffect, useState } from "react";
import MyPic from "../assets/MyPic.jpg";
import "./Profile.css";

const Typewriter=({words, speed=150})=>{
  const [text, setText]=useState('')
  const [wordIndex, setWordIndex]=useState(0)
  const[charIndex, setCharIndex]=useState(0);

  useEffect(()=>{
      const interval= setInterval(()=>{
          const currentWord= words[wordIndex];
          setText(currentWord.substring(0, charIndex + 1));
          setCharIndex(prev => prev + 1);

          if(charIndex === currentWord.length){
              clearInterval(interval);
              setTimeout(()=>{
                  setCharIndex(0)
                  setWordIndex((prev)=>(prev + 1)% words.length)
              },1000)
          }
      },speed)
      return()=> clearInterval(interval);
  }, [charIndex, wordIndex]);
  return<h3>{text}<span id="cursor">|</span></h3>
}
export default function Profile() {
   const handleDownload=()=>{
    const fileUrl='../public/Mayowa CV.pdf';
    const link =document.createElement('a')
    link.href=fileUrl
    link.download='Mayowa CV.pdf'
    link.click()
   }
  return (
    <div className="bg-white border-gray-400 shadow-lg sm:top-0 sm:mt-0 mt-5 mb-12 sm:max-w-md max-w-[100%] sm:h-[785px]  rounded-md mx-3 sm:mx-10 justify-center items-center sm:flex-col md:fixed">
      <div className="flex sm:top-0 mt-1 p-0 m-0 top-30">
      <img src={MyPic} alt="Profile pic" className="w-xl h-[400px]  mb-5 mt-0" />
      </div>
      <h2 className="text-indigo-600 dark:text-white font-bold sm:text-2xl text-3 mb-5 text-center" >Mayowa Daniel</h2>
      <h3 className="text-black dark:text-white sm:text-2xl font-bold mb-7 text-center"><Typewriter margin-top='20rem' words={['Software developer', 'Frontend developer','Backend developer','Data Analyst']}></Typewriter></h3>
      <div className="link flex gap-5 mb-5 items-center justify-center max-w-md">
        <div className="bg-gray-600 w-12 h-10 items-center justify-center flex hover:bg-indigo-600">
          <a href='https://m.facebook.com' target="_blank">
            <i class="bi bi-facebook text-2xl items-center text-white"></i>
          </a>
        </div>
        <div className="bg-gray-600 w-12 h-10 justify-center items-center flex hover:bg-indigo-600">
          <a href="https://github.com/Mayowa-de" target="_blank">
            <i class="bi bi-github text-2xl text-white"></i>
          </a>
        </div>
        <div className="bg-gray-600 w-12 h-10 justify-center items-center flex  hover:bg-indigo-600 ">
          <a href="https://www.linkedin.com/me?trk=p_mwlite_feed-secondary_nav" target="_blank">
            <i class="bi bi-linkedin text-2xl text-white"></i>
          </a>
        </div>
        <div className="bg-gray-600 hover:bg-indigo-500 w-12 h-10 justify-center items-center flex">
          <a>
            <i class="bi bi-instagram text-2xl text-white "></i>
          </a>
        </div>
      </div>

      <div className="btn-info mb-3 flex  max-w-[100%] ">
          <button onClick={handleDownload} type="btn" className=" btn border-[1px] border-b-0 border-l-0 hover:border-indigo-600 w-60 sm:w-100 h-12 border-black sm:text-2xl  text-2 text-black font-medium hover:text-indigo-600 cursor-pointer">
            Download CV
          </button>
          <button type="btn" className="btn1 border-[1px] border-r-0 border-b-0 hover:border-indigo-600 border-black w-60 sm:w-100 h-12 text-2 sm:text-2xl text-black font-medium cursor-pointer hover:text-indigo-600" download>
          <a href="#contact">Contact Me         </a>
          </button>
      </div>
    </div>
  );
}
