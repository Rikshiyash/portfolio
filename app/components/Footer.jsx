import { assets } from '@/assests/assets'
import React from 'react'
import Image from 'next/image'

const Footer = () => {
  return (
    <div className='mt-20'>
      <div className='text-center'>
        <Image src={assets.logo} alt='' className='w-36 mx-auto'/>
     
      <div className='w-max flex items-center gap-2 mx-auto'>
         <Image src={assets.mail_icon} alt='' className='w-6 mx-auto '/>shawnyash2005@gmail.com
      </div>
       </div>
       <div className='text-center sm:flex items-center justify-between border-t border-gray-400 mt-12 py-6 mx-[10%]'>
        <p> 2025 William Mark. All rights reserved</p>
        <ul className='flex items-center gap-10 justify-center mt-4 sm:mt-0'>
            <li><a target='_blank' href='https://github.com/akkiyash45'>Github</a></li>
            <li><a target='_blank' href='https://github.com/akkiyash45'>Linkedin</a></li>
        </ul>
       </div>
    </div>

    
  )
}

export default Footer
