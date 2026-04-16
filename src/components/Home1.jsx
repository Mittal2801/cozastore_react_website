import React, { useEffect, useState, useRef } from 'react'
import { AllProduct, Category_name, Home1_category } from '../assets/Asserts'
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { Link } from 'react-router-dom';
import { FastAverageColor } from "fast-average-color";

const Home1 = ({ setNavColor }) => {

  const [index, setIndex] = useState(0);

  const imgRef = useRef(null);

  const fac = new FastAverageColor();

  const updateNavColor = async () => {
    if (!imgRef.current) return;

    try {
      const color = await fac.getColorAsync(imgRef.current);

      setNavColor(color.rgb);

      const brightness =
        (color.value[0] * 299 + color.value[1] * 587 + color.value[2] * 114) / 1000;

      document.body.style.color = brightness > 125 ? "black" : "white";

    } catch (err) {
      console.log("Waiting for image load...");
    }
  };

  useEffect(() => {
    if (imgRef.current) {
      imgRef.current.crossOrigin = "anonymous";
      setTimeout(updateNavColor, 200);
    }
  }, [index]);

  const ImageSlide = [
    {
      image: "https://themewagon.github.io/cozastore/images/slide-01.jpg",
      contentone: "Women Collection 2018",
      contenttwo: "NEW SEASON",
    },
    {
      image: "https://themewagon.github.io/cozastore/images/slide-02.jpg",
      contentone: "Men Collection",
      contenttwo: "JACKETS & COATS",
    },
    {
      image: "https://themewagon.github.io/cozastore/images/slide-03.jpg",
      contentone: "Men Collection 2018",
      contenttwo: "NEW ARRIVALS",
    },
  ];

  const totalSlide = ImageSlide.length - 1;

  const next = () => {
    index === totalSlide ? setIndex(0) : setIndex(index + 1);
  };

  const prev = () => {
    index === 0 ? setIndex(totalSlide) : setIndex(index - 1);
  };

  // auto slider
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [index]);

  return (
    <>
      <div className='w-full h-[700px] flex overflow-hidden relative'>

        <div className='absolute w-full top-1/2 flex justify-between z-10'>
          <p onClick={prev} className='px-10 text-4xl cursor-pointer'><MdKeyboardArrowLeft /></p>
          <p onClick={next} className='px-10 text-4xl cursor-pointer'><MdKeyboardArrowRight /></p>
        </div>

        {ImageSlide.map((p, i) => (
          <div
            key={i}
            className='w-full shrink-0 transition-all duration-500'
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            <img
              ref={i === index ? imgRef : null}
              src={p.image}
              alt=""
              className='w-full h-[700px] object-cover'
              crossOrigin="anonymous"
            />

            <div className='absolute top-[35%] left-[10%] text-black'>
              <h3 className='text-2xl font-bold'>{p.contentone}</h3>
              <h1 className='text-7xl font-bold my-5'>{p.contenttwo}</h1>
              <button className='bg-[#717fe0] px-6 py-2 rounded-full'>
                SHOP NOW
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className='grid grid-cols-3 mx-20 my-20 gap-10'>
        {Home1_category.map((item, i) => (
          <Link key={i} to={`/cat/${item.cat_name}`} className='border p-5'>
            <h2 className='text-2xl font-bold'>{item.cat_name}</h2>
            <p className='text-gray-400'>{item.descripton}</p>
            <img src={item.image} alt="" className='mt-5'/>
          </Link>
        ))}
      </div>

      <div className='mx-20'>
        <h1 className='text-4xl font-bold mb-10'>PRODUCT OVERVIEW</h1>

        <ul className='flex text-gray-400 mb-10'>
          <Link to='/shop'><li className='mr-10'>All Products</li></Link>
          {Category_name.map((c,i) => (
            <Link key={i} to={`/cat/${c.category}`}>
              <li className='mr-10'>{c.category}</li>
            </Link>
          ))}
        </ul>

        <div className='grid grid-cols-4 gap-10'>
          {AllProduct.map((item,i) => (
            <Link key={i} to={`/more/${item.id}/${item.category}`}>
              <img src={item.image} alt="" />
              <p className='text-gray-500 mt-3'>{item.pro_name}</p>
              <p>${item.price}</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home1;