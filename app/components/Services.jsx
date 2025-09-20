import { assets, serviceData } from '@/assests/assets'
import React from 'react'
import Image from 'next/image'
import {motion} from "motion/react"

const Services = () => {
  return (
    <motion.div
    initial={{y: -20, opacity:0}} 
      whileInView={{y:0, opacity:1}}
      transition={{duration:1,delay:0.3}}
    id='services'  className='w-full px-[12%] py-10 scroll-mt-20'>
      <h4 className='text-center mb-3 text-lg font-Ovo '>What I Offer</h4>
      <h2 className='text-center text-5xl font-Ovo'>My Services</h2>
      <p className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>how to download I am a front-end developer from California, USA with 10 years of experience in multiple companies like Microsoft, Tesla, and Apple.</p>
<div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

        {serviceData.map(({icon,title,description,link}, index)=>(
           <div key={index}
            className='border border-gray-400 rounded-lg px-8 py-12 hover:shadow-black cursor-pointer hover:bg-rose-100 hover:-translate-y-1 duration-300'>
            <Image src={icon} alt="" className="w-10"/>
            <h3 className='text-lg my-4 text-gray-700'>{title}</h3>
            <p className='text-sm text-gray-600 leading-5'>{description}</p>
            <a  className=" flex items-center gap2 text-sm mt-5"href='{link}'>Read More<Image src={assets.right_arrow} alt='' className="w-4"/>  </a>
           </div>
        ))}
      </div>

    </motion.div>
  )
}

export default Services
