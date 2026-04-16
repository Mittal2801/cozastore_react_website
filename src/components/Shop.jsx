import React from 'react'
import { AllProduct, Category_name } from '../assets/Asserts'
import { Link } from 'react-router-dom'

const Shop = () => {
  return (
    <>
    <div className='flex'>
      <div>
            <ul className='flex text-gray-400 mx-35  mt-10 my-20'>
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
        <div className='bg-[#e6e6e6] rounded-full text-center text-black p-3 mx-150 my-20 font-medium'>LOAD MORE</div>

    </>
  )
}

export default Shop
