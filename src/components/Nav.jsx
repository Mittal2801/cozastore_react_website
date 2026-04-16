import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IoSearchSharp } from "react-icons/io5";
import { IoMdCart } from "react-icons/io";
import { FaRegHeart } from "react-icons/fa";




const Nav = ({navColor}) => {
  const navigate = useNavigate();

  const handleChange = (e) => {
    navigate(e.target.value);
  };

  
  return (
    <div>
    <div style={{
      backgroundColor: navColor,
      transition: "background-color 0.8s ease"
    }}>
      <div className='flex mx-30 py-5'>
        <Link to='/'><div className='font-bold text-xl'>COZASTORE</div></Link>
        <div>
            <ul className='flex'>
                <select name="homepage" className='ps-10' id="" onChange={handleChange} >
                <option value="/">Home</option>
                <option value="/">Homepage 1</option>
                <option value="/home2">Homepage 2</option>
                <option value="/home3">Homepage 3</option>
              </select>
              
                {/* <li className='ms-20'>Home
                  <ul>
                    <Link to='/'><li>Homepage1</li></Link>
                    <Link to='/home2'><li>Homepage2</li></Link>
                    <Link to='/home3'><li>Homepage3</li></Link>
                  </ul>
                </li> */}
                
                <Link to='/shop'><li className='mx-5'>Shop</li></Link>
                <Link to='/cart'><li className='mx-5'>Features</li></Link>
                <Link to='/blog'><li className='mx-5'>Blog</li></Link>
                <Link to='/about'><li className='mx-5'>About</li></Link>
                <Link to='/contact'><li className='mx-5'>Contact</li></Link>
            </ul>
        </div>
        <div className='flex ps-80'><IoSearchSharp className='px-5 text-6xl' /><Link to='/cart'><IoMdCart className='px-5 text-6xl'/></Link><FaRegHeart className='px-5 text-6xl'/></div>
      </div>
      </div>
    </div>
  )
}

export default Nav
