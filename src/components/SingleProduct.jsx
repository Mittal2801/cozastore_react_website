import React, { useContext } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AllProduct } from '../assets/Asserts';
import { LuChevronsUpDown } from "react-icons/lu";
import { UserContext } from '../context/UserContext';


const SingleProduct = () => {
    const{id,category} = useParams();
    const {addCart} = useContext(UserContext)

    const{cart,itemDelete,increaseQTY,decreaseQTY} = useContext(UserContext);
    
    let totalPrice = 0

    cart.map((p)=>{
      totalPrice += p.price * p.quantity
    })


    const ProductDetails = AllProduct.find((p) => p.id === parseInt(id))

    const relatedProduct = AllProduct.filter((p) => p.category === category)
    return (
      <>
        <div className='grid grid-cols-2 mx-40 my-20'>
          <div>
              <img src={ProductDetails.image} alt="" className='w-[500px]'/>
          </div>
          <div className='ps-10'>
              <div className='text-2xl'>{ProductDetails.pro_name}</div>
              <div className='text-xl font-bold my-5'>${ProductDetails.price}</div>
              <div className='text-gray-500'>{ProductDetails.description}</div>
              <div className='text-gray-500 mt-10 ps-5 flex'>Size <span className='border text-gray-400 py-3 ms-5 pe-60 ps-5 flex'>Choose an option<LuChevronsUpDown className='text-2xl' /></span></div>
              <div className='text-gray-500 mt-10 ps-5 flex'>Color <span className='border text-gray-400 py-3 ms-2 pe-60 ps-5 flex'>Choose an option<LuChevronsUpDown className='text-2xl' /></span></div>
              {/* <div className='border p-3 me-80 text-center mt-5 ms-20'>-<span className='border p-3'>1</span>+</div> */}
              <div className='bg-[#717fe0] text-white font-bold rounded-full py-3 me-65 mt-5 ms-20 px-5' onClick={()=>addCart(ProductDetails)}>ADD TO CART</div>
          </div>
        </div>
        <div className='text-4xl font-bold mx-5 my-10 underline'>RELATED PRODUCTS</div>
        <div className='grid grid-cols-4'>
          {
            relatedProduct.map((p)=>{
              return(
                <div className='mx-5'>
                    <Link to={`/more/${p.id}/${p.category}`}>
                        <div>
                          <img src={p.image} alt="" /> 
                        </div>
                        <div className='text-gray-400 mt-3'>{p.pro_name}</div>
                        <div className='text-gray-400 mt-2 mb-10'>${p.price}</div>
                      </Link>
                  </div>
              )
            })
          }
        </div>
      </>
    )
}

export default SingleProduct
