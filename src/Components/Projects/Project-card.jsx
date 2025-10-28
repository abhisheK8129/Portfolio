import React from 'react'
import projectImg from '../../assets/Project-img/project.jpg'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'

export const ProjectCardComponent = ({title, description, demoLink}) => {
  return (
    
    // <div className='p-3 flex flex-col w-100 bg-[#0c0e19]  rounded-4xl'>
    //     <img src={projectImg} className='p-4 w-full h-full rounded-4xl' alt="projectImage" />
    //     <h1 className='font-bold text-2xl leading-normal mx-4'>{title}</h1>
    //     <p className='leading-tight text-sm px-4 py-3'>{description}</p>
    //     <div className='flex justify-center mt-3 gap-3'>
    //         <Button className='px-5  py-3 text-sm hover:bg-gray-400/80 font-semibold rounded-2xl bg-gray-400 '>
    //            Demo
    //         </Button>
    //         <Button className='px-5  py-3 text-sm hover:bg-gray-400/80 font-semibold rounded-2xl bg-gray-400 '>
    //            Source code
    //         </Button>
    //     </div>
    // </div>
    <Card className='w-full max-w-sm   bg-[#0c0e19] text-white'>
        <img src={projectImg} className='object-cover w-full h-full rounded-4xl p-5' alt="image" />
        <CardHeader>
            <CardTitle className='text-2xl font-bold'>Ecommerce App</CardTitle>
        </CardHeader>
        <CardDescription className='mx-6   text-white'>
            This is an Ecommerce Website.
        </CardDescription>
        <CardContent className='flex justify-between'>
          <a href={demoLink}>
          <Button className='bg-white text-black sm:w-[50px] px-8 hover:bg-white/80 font-bold'>
            Demo
          </Button>
          </a>
          <a href={demoLink}>
          <Button className='bg-white  text-black sm:w-[100px] px-5 hover:bg-white/80 font-bold'>
            Source Code
          </Button>
          </a>
        </CardContent>
    </Card>
    
  )
}
