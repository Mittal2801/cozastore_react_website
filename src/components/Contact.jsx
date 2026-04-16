import React from 'react'
import { IoMailOutline } from "react-icons/io5";
import { IoLocationOutline } from "react-icons/io5";
import { MdLocalPhone } from "react-icons/md";
import { MdMail } from "react-icons/md";




const Contact = () => {
  return (
    <>
      <div>
        <img src="https://themewagon.github.io/cozastore/images/bg-01.jpg" alt="" className='bg2_main h-[200px]' />
        <div className='content2 text-white text-center py-20 font-bold text-5xl'>Contact</div>
      </div>
      <div className='grid grid-cols-2 mx-30 mt-20'>
        <div className='border text-gray-400 py-20'>
            <div className='text-center text-2xl text-black'>Send Us A Message</div>
            <div className='text-gray-600 border mx-20 mt-10 border-gray-400 px-5 mb-5 py-3 rounded-sm flex'><IoMailOutline className='text-2xl me-2'/>Your Email Address</div>
            <div className='text-gray-600 border mx-20 border-gray-400 py-3 px-5 pb-40 rounded-sm mb-5'>How Can We Help?</div>
            <div className='bg-black text-white font-bold text-center mx-20 rounded-full py-2'>SUBMIT</div>
        </div>
        <div className='border text-gray-400 py-20'>
            <div className='flex text-black ps-20 font-normal'><IoLocationOutline className='pt-1 text-xl me-5'/>Address</div>
            <div className='ps-30 pt-5'>Coza Store Center 8th floor, 379</div> 
            <div className='ps-30 pb-10'>Hudson St, New York, NY 10018 US</div>
            <div className='flex text-black ps-20 font-normal'><MdLocalPhone className='pt-1 text-xl me-5'/>Lets Talk</div>
            <div className='ps-30 pt-3 text-blue-500'>+1 800 1236879</div>
            <div className='flex text-black ps-20 font-normal pt-10'><MdMail className='pt-1 text-xl me-5'/>Sale Support</div>
            <div className='ps-30 pt-3 text-blue-500'>contact@example.com</div> 
        </div>
        <div className='mt-20'> 
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9685.385867426454!2d-74.00288335245321!3d40.73274215079683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a2465e66c3%3A0x23dbeea37ea61a55!2sCocoa%20Store!5e0!3m2!1sen!2sin!4v1775049459506!5m2!1sen!2sin"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                style={{
                    border: 0,
                    width: "200%",
                    height: "400px",
                }}
                />
        </div>
      </div>
    </>
  )
}

export default Contact
