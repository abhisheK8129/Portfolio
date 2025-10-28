import React from 'react'
import { ProjectCardComponent } from './Project-card'

export const ProjectComponent = () => {
  const projects = [
    {title: 'Ecommerce Website', description: 'this project is about an ecommerce app',demoLink:import.meta.env.VITE_DEMOLINK_ECOMMERCE},
    {title: 'Ecommerce Website', description: 'this project is about an ecommerce app'},
    {title: 'Ecommerce Website', description: 'this project is about an ecommerce app'}
  ]
  return (
    <div className='mt-25 lg:mx-20 mx-10 text-white bg-black/70  mb-5 rounded-3xl  p-10 '>
            <h1 className='text-3xl text-center font-bold mb-2'>Projects</h1>
            <div className='py-2 grid lg:grid-cols-3 grid-cols-1  sm:grid-cols-2  gap-5'>
              {
                projects.map((item)=>(
                  <ProjectCardComponent title={item.title} description={item.description} demoLink={item.demoLink} />
                ))
              }
            </div>
    </div>
  )
}
