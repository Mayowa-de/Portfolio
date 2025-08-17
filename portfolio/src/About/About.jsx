import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about1 max-w-md sm:max-w-max flex sm:flex-row justify-between text-justify items-left mx-5 sm:mt-10" data-aos='fade-up'>
      <div className="about1-left sm:w-full">
      <h1 className="section-title text-left text-black dark:text-white font-bold  text-3xl mb-10">About Me</h1>
      <p className="text-gray-600 dark:text-slate-50 text-justify mb-12 flex sm:w-full">
        As a versatile tech professional, I excel in frontend developer, backend
        engineering, and data analysis. I craft seamless user experiences with
        HTML, CSS, JavaScript, React and Nextjs. I build robust server-side
        architectures with Django, Node.js and Express. with a strong analytical
        mindset, I extract insights from complex data sets using Python, SQL and
        data visualization libraries. My expertise drives business growth and
        optimization. Key skills: Frontend (HTML, CSS, JavaScript, React,
        Angular), Backend(Python, Node.js), Data Analysis(Python, SQL) and
        Database Management(MySQL, MongoDB)
      </p>
      </div>
    </div>
  );
}
