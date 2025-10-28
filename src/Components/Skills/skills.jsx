import React from 'react'
import { FaHtml5,FaReact, FaCss3Alt, FaGithub} from 'react-icons/fa'
import { IoLogoJavascript } from "react-icons/io5";
import { SiExpress } from "react-icons/si";
import { SiMongodb } from "react-icons/si";
import { DiNodejs } from "react-icons/di";

export const SkillsComponent = () => {
  return (
    <div className='p-10 mt-25 lg:mx-20 mx-10  '>
      <span className=''>
      <h1 className='text-white  font-extrabold text-3xl text-center mt-10'>Skills</h1>
      </span>
    <div className="grid lg:grid-cols-4  grid-cols-2 sm:grid-cols-2 justify-items-center rounded-4xl mt-8   ">
      <div>
        <FaHtml5 size={100} color="#f15729" className="mt-6" />
      </div>
      <div>
        <FaCss3Alt color="#2091eb" size={100} className="mt-6" />
      </div>
      <div>
        <IoLogoJavascript size={100}  color='rgb(255 255 0)' className="mt-6" />
      </div>
      <div>
        <FaReact size={100} color="rgb(8, 126, 164)" className="mt-6" />
      </div>
    </div>
    <div className="grid lg:grid-cols-4 grid-cols-2 sm:grid-cols-2 justify-items-center rounded-4xl">
      <div className="">
        <SiExpress color="#787879" size={100} className="mt-6" />
      </div>
      <div>
        <SiMongodb size={100} color="#00ef64" className="mt-6" />
      </div>
      <div>
        <DiNodejs size={100} color="#78af69" className="mt-6" />
      </div>
      <div>
        <FaGithub size={100} color="black" className="mt-6" />
      </div>
    </div>
    </div>

  );
}
