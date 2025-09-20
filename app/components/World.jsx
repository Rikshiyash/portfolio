import { assets, workData } from '@/assests/assets'
import React from 'react'
import Image from 'next/image'
import {motion} from "motion/react"

const World = () => {
  return (
    
    <motion.div 
    initial={{y: -20, opacity:0}} 
      whileInView={{y:0, opacity:1}}
      transition={{duration:1,delay:0.3}}         
      
    id='work' className='w-full px-[12%] py-10 scroll-mt-20'>
      <h4 className='text-center mb-3 text-lg font-Ovo'>My portfolio</h4>
      <h2 className='text-center text-5xl font-Ovo'>My Latest Work</h2>
      <p className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
        Welcome to my web development portfolio! Explore a collection of projects showcasing my expertise in front-end development.
      </p>

      <div className="grid gap-6 grid-cols-1 md:[grid-template-columns:repeat(auto-fit,minmax(250px,1fr))] my-10">
        {workData.map((project, index) => (
          <div
            key={index}
            className="aspect-square bg-no-repeat bg-cover bg-center rounded-lg relative cursor-pointer group"
            style={{ backgroundImage: `url(${project.bgImage})` }}
          >
            <div className="bg-white w-10/12 rounded-md absolute bottom-5 left-1/2 -translate-x-1/2 py-3 px-5 flex items-center justify-between duration-300 group-hover:bottom-7">
              <div>
                <h2 className="text-md font-semibold">{project.title}</h2>
                <p className="text-sm text-gray-600">{project.description}</p>
              </div>
              <Image className = "border rounded-full border-black w-9 aspect-square flex items-center justify-center shadow-[2px_2px_0_#000] group-hover:bg-lime-300 transition"   src={assets.send_icon} alt="send" width={20} height={20} />
            </div>
          </div>
        ))}
      </div>
       <a href='' className='w-max flex items-center justify-center gap-2 text-gray-700 border-[0.5px] border-gray-700 rounded-full gap-y-3 px-10 mx-auto my-20 hover:bg-gray-200 '> Show more <Image src={assets.right_arrow_bold} alt='' className='w-4'/></a>
    </motion.div>
    
  )
  
}

export default World
