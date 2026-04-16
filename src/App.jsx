import React, { useState } from 'react'
import Nav from './components/Nav'
import Home1 from './components/Home1'
import Footer from './components/Footer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home2 from './components/Home2'
import Home3 from './components/Home3'
import Shop from './components/Shop'
import Blog from './components/Blog'
import About from './components/About'
import Contact from './components/Contact'
import Category from './components/Category'
import SingleProduct from './components/SingleProduct'
import AddToCart from './components/AddToCart'
import { UserProvider } from './context/UserContext'
import { Toaster } from 'react-hot-toast'

const App = () => {
  const [navColor,setNavColor] = useState("#d9dedf");
  return (
    <>
    <UserProvider>
      <BrowserRouter>
        <Nav navColor={navColor} />
        <Routes>
          <Route path='/' element={<Home1 setNavColor={setNavColor} />}  />
          <Route path='/home2' element={<Home2 />} />
          <Route path='/home3' element={<Home3 />} />
          <Route path='/shop' element={<Shop />} />
          <Route path='/blog' element={<Blog />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/cat/:category' element={<Category />} />
          <Route path='/more/:id/:category' element={<SingleProduct />} />
          <Route path='/cart' element={<AddToCart />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </UserProvider>
    <Toaster>
      
    </Toaster>
    </>
  )
}

export default App
