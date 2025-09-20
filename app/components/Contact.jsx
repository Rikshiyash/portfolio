import { assets } from '@/assests/assets'
import React from 'react'
import Image from 'next/image'
import {motion} from 'motion/react'

const Contact = () => {
  return (
    <motion.div
     initial={{ opacity:0}} 
      whileInView={{ opacity:1}}
      transition={{duration:1}}
      
    id='contact' className='w-full px-[12%] py-10 scroll-mt-20 bg-[url("/footer-bg-color.png")] bg-no-repeat bg-center bg-[length:90%_auto]'>
      <motion.h4
       initial={{ opacity:0,y:-20}} 
      whileInView={{ opacity:1,y:0}}
      transition={{duration:0.5, delay:0.3}}
      
      className='text-center mb-3 text-lg font-Ovo'>My portfolio</motion.h4>
      <motion.h2
       initial={{ opacity:0,y:-20}} 
      whileInView={{ opacity:1,y:0}}
      transition={{duration:0.5, delay:0.5}}
      
      className='text-center text-5xl font-Ovo'>My Latest Work</motion.h2>
      <motion.p
       initial={{ opacity:0}} 
      whileInView={{ opacity:1}}
      transition={{duration:0.5, delay:0.7}}
      
      className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
        I would love to hear from you. If you have any questions, comments, or feedback, please use the form below.
      </motion.p>

      <form
        action="https://formsubmit.co/shawnyash2005@gmail.com" // 👈 replace with your actual email
        method="POST"
        className='max-w-2xl mx-auto'
      >
        {/* Optional Custom Fields */}
        <input type="hidden" name="_subject" value="New contact form submission!" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_captcha" value="false" />
    

        <motion.div
         initial={{ opacity:0,}} 
      whileInView={{ opacity:1}}
      transition={{duration:0.6, delay:0.9}}
      
        className='grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mt-10 mb-8'>
          <input
            className='flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white'
            type='text'
            name='name'
            placeholder='Enter your name'
            required
          />
          <input
            className='flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white'
            type='email'
            name='email'
            placeholder='Enter your email'
            required
          />
        </motion.div>

        <textarea
          rows="6"
          placeholder="Enter your message"
          required
          defaultValue=""
          name="message"
          className='w-full p-4 mb-6 outline-none border-[0.5px] border-gray-400 rounded-md bg-white'
        ></textarea>

        <motion.button
        initial={{ opacity:0,}} 
      whileInView={{ opacity:1}}
      transition={{duration:0.6, delay:0.9}}
      
          type="submit"
          className='py-3 px-8 w-max flex items-center justify-center gap-2
         bg-black/80 text-white rounded-full mx-auto hover:bg-black duration-300'
        >
          Submit now <Image src={assets.right_arrow_white} alt='' className='w-4' />
        </motion.button>
      </form>
    </motion.div>
  )
}

export default Contact
