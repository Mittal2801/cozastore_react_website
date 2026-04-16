import React from 'react'
import { Blog_data, Featured_Products } from '../assets/Asserts'
import { FaSearch } from "react-icons/fa";
import { IoMdArrowForward } from "react-icons/io";


const Blog = () => {
  return (
    <>
      <div>
        <img src="https://themewagon.github.io/cozastore/images/bg-02.jpg" alt="" className='bg2_main'/>
        <div className='content2 text-white text-center py-15 font-bold text-5xl'>Blog</div>
      </div>
      <div className='mx-20 grid grid-cols-2'>
            <div className=''>
                {
                    Blog_data.map((item)=>{
                        return(
                            <div className='mt-20 w-[750px]'>
                               <div>
                                    <img src={item.image} alt="" />
                                </div>
                                <div className='text-3xl pt-3 mt-5 font-bold'>{item.description}</div>
                                <div className='text-gray-400 py-3'>Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Fusce eget dictum tortor. Donec dictum vitae sapien eu varius</div>
                                <div className='text-sm flex'>By Admin | StreetStyle, Fashion, Couple | 8 Comments<span className='font-medium flex ms-60'>CONTINUE READING<IoMdArrowForward className='ps-2 text-2xl' /></span></div> 
                            </div>
                        )
                    })
                }
          </div>
        <div>
            <div className='border rounded-full text-gray-400 mt-20 ms-50 p-2 me-40 flex'>Search<span className='ps-40 pt-1'><FaSearch /></span></div>
            <div className='ms-50 font-bold text-xl mt-10'>Categories</div>
            <hr  className='text-gray-400 ms-50 me-40 mt-10'/>
            <div className='ms-50 text-gray-400 my-2'>Fashion</div>
            <hr  className='text-gray-400 ms-50 me-40'/>
            <div className='ms-50 text-gray-400 my-2'>Beauty</div>
            <hr  className='text-gray-400 ms-50 me-40'/>
            <div className='ms-50 text-gray-400 my-2'>Street Style</div>
            <hr  className='text-gray-400 ms-50 me-40'/>
            <div className='ms-50 text-gray-400 my-2'>Life Style</div>
            <hr  className='text-gray-400 ms-50 me-40'/>
            <div className='ms-50 text-gray-400 my-2'>DIY & Crafts</div>
            <hr  className='text-gray-400 ms-50 me-40'/>
            <div className='ms-50 font-bold text-xl mt-10'>Featured Products</div>
            <div className='mt-10'>
              {
                Featured_Products.map((item)=>{
                  return(
                    <div className='grid grid-cols-2 mt-5'>
                      <div className='ms-50'>
                        <img src={item.image} alt="" />
                      </div>
                      <div>
                        <div className='mt-3 font-light'>{item.pro_name}</div>
                        <div className='mt-5 text-gray-400'>${item.price}</div>
                      </div>
                    </div>
                  )
                })
              }
            </div>
            <div className='ms-50 font-bold text-xl mt-10 mb-5'>Archive</div>
            <div className='ms-50 text-gray-400'>July 2018<span className='ps-60'>(9)</span></div>  
            <div className='ms-50 text-gray-400 mt-3'>June 2018<span className='ps-58'>(39)</span></div>
            <div className='ms-50 text-gray-400 mt-3'>May 2018<span className='ps-58'>(29)</span></div>
            <div className='ms-50 text-gray-400 mt-3'>April 2018<span className='ps-58'>(35)</span></div>
            <div className='ms-50 text-gray-400 mt-3'>March 2018<span className='ps-55'>(22)</span></div>
            <div className='ms-50 text-gray-400 mt-3'>February 2018<span className='ps-51'>(32)</span></div>
            <div className='ms-50 text-gray-400 mt-3'>January 2018<span className='ps-53'>(21)</span></div>
            <div className='ms-50 text-gray-400 mt-3'>December 2017<span className='ps-48'>(26)</span></div>
            <div className='ms-50 font-bold text-xl mt-10 mb-5'>Tags</div>
            <div className='ms-50  text-gray-400'><span className='border rounded-full p-2 px-5'>Fashion</span><span className='border rounded-full p-2 px-5 mx-1'>Lifestyle</span><span className='border rounded-full p-2 px-5'>Denim</span></div>
            <div className='ms-50  text-gray-400 mt-5'><span className='border rounded-full p-2 px-5 me-1'>Street Style</span><span className='border rounded-full p-2 px-5'>Crafts</span></div>
        </div>
      </div>
    </>
  )
}

export default Blog