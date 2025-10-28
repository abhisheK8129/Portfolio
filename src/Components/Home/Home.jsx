import React from 'react'
import { Button } from '../ui/button'
import profileImg from '../../assets/file.jpeg'
import { AboutComponent } from '../About/About'
import { SkillsComponent } from '../Skills/skills'
import { TextChange } from '../Text-change'
import { useNavigate } from 'react-router-dom'

export const HomeComponent = () => {
    const navigate = useNavigate()
  return (
    <div className='flex h-auto w-full flex-wrap   p-10  mt-15   justify-evenly  lg:p-20 text-white items-start'>
        <div className='w-2/4  md:mt-5  '>
            <h1 className=' md:text-[30px] sm:[40px] lg:text-4xl text-2xl'><TextChange/></h1>
            <p className='sm:text-[14px] text-wrap text-[14px] lg:text-[15px] md:text-[13px] mt-5 mb-5 mr-5'>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quae nemo quidem assumenda autem, dignissimos, iusto neque fugit vitae
            </p>
            <Button onClick={()=>navigate('/contact')}  className='border-2 border-black py-2 mt-3 sm:w-[40px]  rounded-3xl w-[45px] hover:opacity-85 duration-300 px-12 md:w-[100px] hover:scale-105 text-black font-bold cursor-pointer  bg-white hover:bg-white'>
                Contact Me
            </Button>
            {/* </a> */}
        </div>
            <div className=''>
                <img src={profileImg} className='rounded-full sm:w-[200px] w-[150px] md:[300px] lg:w-[400px] ml-2' alt="profileImg" />
            </div>
    </div>
    
  )
}
