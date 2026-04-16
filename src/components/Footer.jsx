import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { BsInstagram } from "react-icons/bs";
import { IoLogoPinterest } from "react-icons/io";



const Footer = () => {
  return (
    <div className='bg-[#222222] mt-10'>
      <div className='grid grid-cols-4 mx-30 py-20'> 
        <div>
            <ul className='text-white font-bold'>
                CATEGORIES
                <li className='text-gray-400 font-normal pt-10 pb-3'>Women</li>
                <li className='text-gray-400 font-normal pb-3'>Men</li>
                <li className='text-gray-400 font-normal pb-3'>Shoes</li>
                <li className='text-gray-400 font-normal pb-3'>Watches</li>
            </ul>
        </div>
        <div>
            <ul className='text-white font-bold'>
                HELP
                <li className='text-gray-400 font-normal pt-10 pb-3'>Track Order</li>
                <li className='text-gray-400 font-normal pb-3'>Returns</li>
                <li className='text-gray-400 font-normal pb-3'>Shipping</li>
                <li className='text-gray-400 font-normal pb-3'>FAQs</li>
            </ul>
        </div>
        <div className='px-5'>
            <div className='text-white font-bold'>GET IN TOUCH</div>
            <p className='text-gray-400 font-normal py-10 '>Any questions? Let us know in store at 8th floor, 379 Hudson St, New York, NY 10018 or call us on (+1) 96 716 6879</p>
            <div className='flex text-gray-400 text-xl'><FaFacebook /><BsInstagram className='mx-3'/><IoLogoPinterest /></div>
        </div>
        <div>
            <div className='text-white font-bold'>Newsletter</div>
            <div className='text-gray-400 font-normal pt-10'>email@example.com</div>
            <hr className='text-gray-400 mt-3 pb-5' />
            <div className='bg-[#717fe0] text-white font-bold text-center rounded-full p-2 me-30'>SUBSCRIBE</div>
        </div>
      </div>
      <div className='flex mx-150'>
        <div><img src="https://themewagon.github.io/cozastore/images/icons/icon-pay-01.png" alt="" /></div>
        <div><img src="https://themewagon.github.io/cozastore/images/icons/icon-pay-02.png" alt="" /></div>
        <div><img src="https://themewagon.github.io/cozastore/images/icons/icon-pay-03.png" alt="" /></div>
        <div><img src="https://themewagon.github.io/cozastore/images/icons/icon-pay-04.png" alt="" /></div>
        <div><img src="https://themewagon.github.io/cozastore/images/icons/icon-pay-05.png" alt="" /></div>
      </div>
      <div className='text-center text-gray-400 py-10'>Copyright ©2026 All rights reserved | Made with  by <span className='text-blue-600'>Colorlib</span> & distributed by <span className='text-blue-600'>ThemeWagon</span></div>
    </div>
  )
}

export default Footer
