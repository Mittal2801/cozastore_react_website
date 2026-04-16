import React, { useState } from 'react'
import { AllProduct, Category_name, Home3_category, Home3_category2 } from '../assets/Asserts'
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";
import { Link } from 'react-router-dom';



const Home3 = () => {
    const ImageSlide = [
        {
            "image":"https://themewagon.github.io/cozastore/images/slide-05.jpg",
            "contentone":"Women Collection 2018",
            "contenttwo":"NEW ARRIVALS",
        },
        {
            "image":"https://themewagon.github.io/cozastore/images/slide-06.jpg",
            "contentone":"Men New-Session",
            "contenttwo":"JACKETS & COATS",
        },
        {
            "image":"https://themewagon.github.io/cozastore/images/slide-07.jpg",
            "contentone":"Men Collection 2018",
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
            <p onClick={prev} className='px-10 text-4xl'><MdKeyboardArrowLeft className='text-white' /></p>
            <p onClick={next} className='px-10 text-4xl'><MdKeyboardArrowRight className='text-white' /></p>
        </div>

        {ImageSlide.map((p)=>{
            return(
                <div className='w-full shrink-0 transition-all duration-300' style={{transform: `translateX(-${index*100}%)`}}>
                    <img src={p.image} alt="" className='mainslide' />
                    <div className='slidecontent bg-black/70'> 
                      <div className='py-50'>
                                    <div className='text-2xl text-center text-white font-bold mt-10'>{p.contentone}</div>
                                    <div className='text-7xl font-bold text-center text-white py-5'>{p.contenttwo}</div>
                                    <div className='bg-[#717fe0] text-center mx-150 text-white font-bold text-center mt-3 rounded-full p-2'>SHOP NOW</div>
                        </div>
                    
                    </div>
                </div>
            )
        })}
      </div>
      <div className='grid grid-cols-2 mt-20 mx-30 '>
        {
            Home3_category.map((item)=>{
                return(
                    <div className='border pt-5 ps-10 me-10'>
                    <Link to={`/cat/${item.cat_name}`}>
                        <div>
                            <div className='font-bold text-2xl'>{item.cat_name}</div>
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
      <div className='grid grid-cols-3 mt-10 mx-30 '>
        {
           Home3_category2.map((item)=>{
                return(
                    <div className='border pt-5 ps-10 me-10'>
                    <Link to={`/cat/${item.cat_name}`}>
                        <div>
                            <div className='font-bold text-2xl'>{item.cat_name}</div>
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
        <div className='font-bold mx-30 mt-20 text-4xl'>PRODUCT OVERVIEW</div>
        <div className='flex'>
            <div>
                
            <ul className='flex text-gray-400 mx-30 mt-10 my-20'>
                <Link to='/shop'><li className='me-10'>All Products</li></Link>
                    {
                        Category_name.map((c)=>{
                            return(
                                <div>
                                    <Link to={`/cat/${c.category}`}><li className='me-10'>{c.category}</li></Link>
                                </div>
                            )
                        })
                    }
                {/* <li>All Products</li>
                <li className='ms-10'>Women</li>
                <li className='ms-10'>Men</li>
                <li className='ms-10'>Bag</li>
                <li className='ms-10'>Shoes</li>
                <li className='ms-10'>Watches</li> */}
            </ul>
            </div>
            <div className='flex'>
                <div className='mt-10 text-gray-400 ms-80 border h-[30px] w-[60px] px-2'>Filter</div>
                <div className='mt-10 text-gray-400 border ms-10 h-[30px] w-[65px] px-2'>Search</div>
            </div>
        </div>
        <div className='grid grid-cols-4 mx-30'>
                    {
                        AllProduct.map((item)=>{
                            return(
                                <div className='mx-5'>
                                    <Link to={`/more/${item.id}/${item.category}`}>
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
    </>
  )
}

export default Home3
