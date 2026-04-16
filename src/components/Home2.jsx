import React, { useState } from 'react'
import { Home2_category, Our_Blogs, Store_Overview } from '../assets/Asserts'
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";
import { Link } from 'react-router-dom';



const Home2 = () => {
    const ImageSlide = [
        {
            "image":"https://themewagon.github.io/cozastore/images/slide-03.jpg",
            "contentone":"Men Collection 2018",
            "contenttwo":"NEW ARRIVALS",
        },
        {
            "image":"https://themewagon.github.io/cozastore/images/slide-02.jpg",
            "contentone":"Men New-Session",
            "contenttwo":"JACKETS & COATS",
        },
        {
            "image":"https://themewagon.github.io/cozastore/images/slide-04.jpg",
            "contentone":"Women Collection 2018",
            "contenttwo":"NEW SEASON",
        },
            
        ]
    
        const [index, setIndex] = useState(0)
    
        const totalSlide = ImageSlide.length -1
    
        const next = () =>{
            index === totalSlide ? setIndex(0) : setIndex(index +1)
        }
    
        const prev = () =>{
            index === 0 ? setIndex(totalSlide) : setIndex(index-1)
        }
    
        setTimeout(()=>{
            next()
        },3000)
    
  return (
    <>
    <div className=' w-[100%] m-auto flex overflow-hidden relative'>
      <div className='absolute z-100 w-full top-1/2 flex justify-between'>
            <p onClick={prev} className='px-10 text-4xl'><MdKeyboardArrowLeft /></p>
            <p onClick={next} className='px-10 text-4xl'><MdKeyboardArrowRight /></p>
        </div>

        {ImageSlide.map((p)=>{
            return(
                <div className='w-full shrink-0 transition-all duration-300' style={{transform: `translateX(-${index*100}%)`}}>
                    <img src={p.image} alt="" className='mainslide' />
                    <div className='slidecontent'> 
                      <div className='py-50'>
                                    <div className='text-2xl font-bold ps-30'>{p.contentone}</div>
                                    <div className='text-7xl font-bold ps-30 py-5'>{p.contenttwo}</div>
                                    <div className='bg-[#717fe0] ms-30 me-280 text-white font-bold text-center mt-3 rounded-full p-2'>SHOP NOW</div>
                        </div>
                    
                    </div>
                </div>
            )
        })}
        
    </div>
    <div className='grid grid-cols-3'>
        {
                    Home2_category.map((item)=>{
                        return(
                            <div className='border text-gray-400 pt-5 ps-10'>
                            <Link to={`/cat/${item.cat_name}`}>
                                <div>
                                    <div className='font-bold text-2xl text-black'>{item.cat_name}</div>
                                    <div className='text-gray-400'>{item.descripton}</div>
                                </div>
                                <div>
                                    <img src={item.image} alt="" className='w-[500px]'/>
                                </div>
                            </Link>
                        </div>
                        )
                    })
        }
    </div>
    <div>
        <div className='text-black font-bold text-center text-5xl pt-20'>Store Overview</div>
        <div className='mx-105 pt-10 pb-15'>
            <ul className='flex text-gray-400'>
                <li className='ms-30'>Best Seller</li>
                <li className='ms-5'>Featured</li>
                <li className='ms-5'>Sale</li>
                <li className='ms-5'>Top Rate</li>
            </ul>
        </div>
        <div className='grid grid-cols-4 mx-30'>
                    {
                        Store_Overview.map((item)=>{
                            return(
                                <div className='mx-3'>
                                    <Link to={`/more/${item.id}/${item.cat_name}`}>
                                        <div>
                                            <img src={item.image} alt="" />
                                        </div>
                                        <div className='text-gray-400 mt-3'>{item.pro_name}</div>
                                        <div className='text-gray-400 mt-2 mb-10'>${item.price}</div>
                                    </Link>
                                 </div>   
                            )
                        })
                    }
        </div>
    </div>
    <div>
        <div className='text-black font-bold text-center text-5xl pt-20'>Our Blogs</div>
        <div className='grid grid-cols-3 mx-30 mt-15 mb-40'>
            {
                Our_Blogs.map((item)=>{
                    return(
                        <div className='mx-4'>
                            <div>
                                <img src={item.image} alt="" />
                            </div>
                            <div className='text-sm pt-5'>{item.date}</div>
                            <div className='text-xl py-5'>{item.description}</div>
                            <div className='text-gray-400 text-sm'>{item.sub_description}</div>
                         </div>   
                    )
                })
            }
        </div>
    </div>
    </>
  )
}

export default Home2
