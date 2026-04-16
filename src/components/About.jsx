import React from 'react'
import { About_content1, About_content2 } from '../assets/Asserts'

const About = () => {
  return (
    <>
      <div>
        <img src="https://themewagon.github.io/cozastore/images/bg-01.jpg" alt="" className='bg2_main h-[200px]' />
        <div className='content2 text-white text-center py-20 font-bold text-5xl'>About</div>
      </div>
      <div>
        {
            About_content1.map((item)=>{
                return(
                    <div className='grid grid-cols-2 px-30 pt-20'>
                        <div>
                            <div className='font-bold text-2xl text-gray-800'>{item.name}</div>
                            <p className='text-gray-400 font-light pt-5'>{item.description1}</p>
                            <p className='text-gray-400 font-light py-5'>{item.description2}</p>
                            <p className='text-gray-400 font-light'>{item.description3}</p>
                        </div>
                        <div className='box'><img src={item.image} alt="" className='w-[400px] ps-20 img_box' /></div>
                    </div>
                )
            })
        }
      </div>
      <div>
        {
            About_content2.map((item)=>{
                return(
                    <div className='grid grid-cols-2 px-30 pt-20'>
                        <div className='box2'><img src={item.image} alt="" className='w-[400px] ps-20 img_box2' /></div>
                        <div>
                            <div className='font-bold text-2xl text-gray-800'>{item.name}</div>
                            <p className='text-gray-400 font-light pt-5'>{item.description1}</p>
                            <div className='flex'>
                                <div className='border-line mt-5'></div>
                                <div>
                                    <div className='text-gray-500 mt-5 ms-5'>Creativity is just connecting things. When you ask creative people how they did something, they feel a little guilty because they didn't really do it, they just saw something. It seemed obvious to them after a while.</div>
                                    <div className='text-gray-600 ms-5 pt-3'>- Steve Job’s</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            })
        }
      </div>
    </>
  )
}

export default About
