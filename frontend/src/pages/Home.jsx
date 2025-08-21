import React, { useEffect, useState } from 'react'
import Container from './Container'
import { MdShoppingCart } from 'react-icons/md'
import { TiDelete } from 'react-icons/ti'
import Header from './Header'
import { ReactTyped } from 'react-typed'
import axios from 'axios'
import Addtocart from '../component/Addtocart'
import { motion } from "framer-motion";
export default function Home({ setActive2 }) {
  const [open, setOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [products1, setProducts1] = useState([]);
  const [products2, setProducts2] = useState([]);
  const [products3, setProducts3] = useState([]);
  const [images1, setImages1] = useState([]);
  const [topCategories, setTopCategories] = useState([]);
  const [SareesOfIndia, setSareesOfIndia] = useState([]);
  const [theSareeStore, setTheSareeStore] = useState([]);
  const [bestsellingSarees, setBestsellingSarees] = useState([]);
  const [shopByOccasions, setShopByOccasions] = useState([]);
  const [ethnicStore, setEthnicStore] = useState([]);
  const [trendingNow, setTrendingNow] = useState([]);
  useEffect(() => {
    const fetchapi = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products?category=Saree`)
        setProducts(res.data)
        const res1 = await axios.get(`http://localhost:5000/api/products?category=SilkSaree`)
        setProducts1(res1.data)
        const res2 = await axios.get(`http://localhost:5000/api/products?category=Kurti`)
        setProducts2(res2.data)
        const res3 = await axios.get(`http://localhost:5000/api/products?category=Accessories`)
        setProducts3(res3.data)
        const res4 = await axios.get(`http://localhost:5000/api/home?category1=topbanner`)
        setImages1(res4.data.homeData)
        const res5 = await axios.get(`http://localhost:5000/api/home?category1=TopCategoriesimages`)
        setTopCategories(res5.data.homeData)
        const res6 = await axios.get(`http://localhost:5000/api/home?category1=SareesOfIndiabanner`)
        setSareesOfIndia(res6.data.homeData)
        const res7 = await axios.get(`http://localhost:5000/api/home?category1=TheSareeStoreimages`)
        setTheSareeStore(res7.data.homeData)
        const res8 = await axios.get(`http://localhost:5000/api/home?category1=BestsellingSareesbanner`)
        setBestsellingSarees(res8.data.homeData)
        const res9 = await axios.get(`http://localhost:5000/api/home?category1=ShopByOccasionsimages`)
        setShopByOccasions(res9.data.homeData)
        const res10 = await axios.get(`http://localhost:5000/api/home?category1=EthnicStorebanner`)
        setEthnicStore(res10.data.homeData)
        const res11 = await axios.get(`http://localhost:5000/api/home?category1=TrendingNowbanner`)
        setTrendingNow(res11.data.homeData)
      } catch (err) {
        console.log("axios error", err)
      }
    }
    fetchapi();
  }, [])
  const path = [
    '/saree',
    '/kurtaset',
  ]
  return (
    <>
      <div className='bg-[rgba(9,49,116,1)] z-50 mb-5  py-2'>
        <Container className={'flex justify-center text-white text-[14px]'}>
          <ReactTyped typeSpeed={100} backDelay={2000} backSpeed={100} strings={["Extra Flat 10% Off On Prepaid Orders", "Sare Tank India Sale Live Now!"]} loop={true}></ReactTyped>
        </Container>
      </div>
      <Header />
      <a href="saree">
        <motion.div initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className='max-w-7xl mx-auto  mt-8 mb-3'>
          {
            images1.map((img) => (
              <img className='md:flex hidden' src={`http://localhost:5000/uploads/${img.topbanner}`} alt="" />
            ))
          }
          <img className='md:hidden flex' src="https://sudathi.com/cdn/shop/files/Bestselling-Saree---mobile-banner-1-compressed.jpg?v=1743257371&width=2000" alt="" />
        </motion.div>
      </a>
      <Container>
        <h1 className='font-semibold text-center md:text-[40px]'>Top Categories</h1>

        <motion.div initial={{ opacity: 0, y: -40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 4 }} className="grid lg:grid-cols-4 px-4 my-4 grid-cols-2 gap-2">
          {
            topCategories.map((img, index) => (

              <div key={index}>
                <a href={path[index] || "#"}>
                  <img src={`http://localhost:5000/uploads/${img.TopCategoriesimages}`} alt="" />
                </a>
              </div>
            ))
          }
        </motion.div>

      </Container>
      <div className="bg-[rgba(9,49,166,1)] max-w-7xl mx-auto">
        <img className='md:flex hidden' src="/images/threeicon.jpeg" alt="" />
        <img className='md:hidden flex' src="https://sudathi.com/cdn/shop/files/Service-Strip-compressed_679d5085-edba-4073-ad41-f9345f606432.jpg?v=1742026116&width=2000" alt="" />
      </div>
      <Container>
        <h1 className='font-semibold my-3 text-center md:text-[40px]'>Sarees Of India</h1>
      </Container>
      <a href="/silksareesale">
        <motion.div initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 2 }} className='w-full max-w-7xl mx-auto'>
          {
            SareesOfIndia.map((img) => (
              <img className='' src={`http://localhost:5000/uploads/${img.SareesOfIndiabanner}`} alt="" />
            ))
          }

          {/* <img className='md:hidden flex' src="https://sudathi.com/cdn/shop/files/Bestselling-Saree---mobile-banner-1-compressed.jpg?v=1743257371&width=2000" alt="" /> */}
        </motion.div>
      </a>
      <Container>
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="my-3 px-3 flex no-scrollbar items-center overflow-y-auto gap-3">

          {
            products.map((item) => (
              <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
                <div className="relative duration-500 overflow-hidden">
                  <a href={`/detailspage/${item._id}`}>
                    <img className='rounded hover:scale-105 duration-300' src={`http://localhost:5000/uploads/${item.image}`} alt="" />
                  </a>
                  <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                    <MdShoppingCart onClick={() => setOpen(true)} size={25} />
                  </div>
                  <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
                </div>
                <div className="p-2">
                  <div className='text-[12px] line-clamp-1 md:text-[18px]'>{item.title}</div>
                  <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>₹{item.oldprice}</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>₹ {item.price}</span><span className='font-semibold text-[8px] md:text-[18px]'>-{item.discount}%</span></div>
                </div>
              </div>
            ))
          }
          {/* <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4302S131_1.jpg?v=1743227164&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Mauve Cotton Line Printed Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$2,863</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 849</span><span className='font-semibold text-[8px] md:text-[18px]'>-70%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4306S349_1.jpg?v=1743227165&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] left-0 bg-[rgba(9,46,116,1)] p-1 text-white"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Pink Silk Printed Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$4,318</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,199</span><span className='font-semibold text-[8px] md:text-[18px]'>-72%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4264S138_1.JPG?v=1742303639&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] left-0 bg-[rgba(9,46,116,1)] p-1 text-white"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Cream Linen Printed Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$4,070</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,099</span><span className='font-semibold text-[8px] md:text-[18px]'>-73%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/Untitleddesign_1_cbb609f1-e660-4006-87a8-53c2ffec0d4b.png?v=1744978932&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Black Dola Silk Floral Printed Sar...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$3,059</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 999</span><span className='font-semibold text-[8px] md:text-[18px]'>-67%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4302S131_1.jpg?v=1743227164&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Mauve Cotton Line Printed Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$2,863</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 849</span><span className='font-semibold text-[8px] md:text-[18px]'>-70%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4306S349_1.jpg?v=1743227165&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] left-0 bg-[rgba(9,46,116,1)] p-1 text-white"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Pink Silk Printed Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$4,318</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,199</span><span className='font-semibold text-[8px] md:text-[18px]'>-72%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4264S138_1.JPG?v=1742303639&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] left-0 bg-[rgba(9,46,116,1)] p-1 text-white"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Cream Linen Printed Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$4,070</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,099</span><span className='font-semibold text-[8px] md:text-[18px]'>-73%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/Untitleddesign_1_cbb609f1-e660-4006-87a8-53c2ffec0d4b.png?v=1744978932&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Black Dola Silk Floral Printed Sar...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$3,059</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 999</span><span className='font-semibold text-[8px] md:text-[18px]'>-67%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4302S131_1.jpg?v=1743227164&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Mauve Cotton Line Printed Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$2,863</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 849</span><span className='font-semibold text-[8px] md:text-[18px]'>-70%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4306S349_1.jpg?v=1743227165&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] left-0 bg-[rgba(9,46,116,1)] p-1 text-white"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Pink Silk Printed Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$4,318</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,199</span><span className='font-semibold text-[8px] md:text-[18px]'>-72%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4264S138_1.JPG?v=1742303639&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] left-0 bg-[rgba(9,46,116,1)] p-1 text-white"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Cream Linen Printed Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$4,070</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,099</span><span className='font-semibold text-[8px] md:text-[18px]'>-73%</span></div>
            </div>
          </div> */}
        </motion.div>
        <h1 className=' text-center'><button className='bg-[rgba(9,49,116,1)] py-3 w-full md:w-[200px] px-5 text-white'>VIEW ALL</button></h1>
        <h1 className='font-semibold text-center md:text-[40px]'>The Saree Store</h1>
        <div className="grid grid-cols-2  lg:grid-cols-4 gap-2">
          {
            theSareeStore.map((img) => (
              <motion.div initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
                <img src={`http://localhost:5000/uploads/${img.TheSareeStoreimages}`} alt="" />
              </motion.div>
            ))
          }

        </div>
      </Container>
      <Container>
        <h1 className='font-semibold my-3 text-center md:text-[40px]'>Bestselling Sarees</h1>
      </Container>
      <a href="/silksareesale">
        <motion.div initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} transition={{duration:1}} className='max-w-7xl mx-auto'>
          {
            bestsellingSarees.map((img) => (
              <img src={`http://localhost:5000/uploads/${img.BestsellingSareesbanner}`} alt="" />
            ))
          }

          {/* <img className='md:hidden flex' src="https://sudathi.com/cdn/shop/files/Bestselling-Saree---mobile-banner-1-compressed.jpg?v=1743257371&width=2000" alt="" /> */}
        </motion.div>
      </a>
      <Container>
        <div className="my-3 px-3 flex no-scrollbar items-center overflow-y-auto gap-3">
          {
            products1.map((item) => (
              <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
                <div className="relative duration-500 overflow-hidden">
                  <a href={`/detailspage/${item._id}`}>
                    <img className='rounded hover:scale-105 duration-300' src={`http://localhost:5000/uploads/${item.image}`} alt="" />
                  </a>
                  <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                    <MdShoppingCart onClick={() => setOpen(true)} size={25} />
                  </div>
                  <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
                </div>
                <div className="p-2">
                  <div className='text-[12px] line-clamp-1 md:text-[18px]'>{item.title}</div>
                  <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>₹{item.oldprice}</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>₹ {item.price}</span><span className='font-semibold text-[8px] md:text-[18px]'>-{item.discount}%</span></div>
                </div>
              </div>
            ))
          }
          {/* <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4338S667_1.jpg?v=1744979555&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Rani Pink Silk Women Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$2,700</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 749</span><span className='font-semibold text-[8px] md:text-[18px]'>-72%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4052S6351_1.jpg?v=1734698763&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Purple Women Paithani Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$2,963</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 899</span><span className='font-semibold text-[8px] md:text-[18px]'>-70%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4326S619_1.jpg?v=1744372059&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Purple Women Paithani Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$2,604</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 749</span><span className='font-semibold text-[8px] md:text-[18px]'>-71%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/3590s254_3.jpg?v=1718274144&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Maroon Banarasi Silk Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$1,924</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 599</span><span className='font-semibold text-[8px] md:text-[18px]'>-69%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4338S667_1.jpg?v=1744979555&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Rani Pink Silk Women Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$2,700</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 749</span><span className='font-semibold text-[8px] md:text-[18px]'>-72%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4052S6351_1.jpg?v=1734698763&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Purple Women Paithani Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$2,963</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 899</span><span className='font-semibold text-[8px] md:text-[18px]'>-70%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4326S619_1.jpg?v=1744372059&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Purple Women Paithani Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$2,604</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 749</span><span className='font-semibold text-[8px] md:text-[18px]'>-71%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/3590s254_3.jpg?v=1718274144&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Maroon Banarasi Silk Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$1,924</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 599</span><span className='font-semibold text-[8px] md:text-[18px]'>-69%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4338S667_1.jpg?v=1744979555&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Rani Pink Silk Women Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$2,700</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 749</span><span className='font-semibold text-[8px] md:text-[18px]'>-72%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4052S6351_1.jpg?v=1734698763&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Purple Women Paithani Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$2,963</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 899</span><span className='font-semibold text-[8px] md:text-[18px]'>-70%</span></div>
            </div>
          </div>
          <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4326S619_1.jpg?v=1744372059&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Purple Women Paithani Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$2,604</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 749</span><span className='font-semibold text-[8px] md:text-[18px]'>-71%</span></div>
            </div>
          </div> */}

        </div>
        <h1 className=' text-center'><button className='bg-[rgba(9,49,116,1)] py-3 w-full md:w-[200px] px-5 text-white'>VIEW ALL</button></h1>
      </Container>
      <div className="bg-[rgba(9,49,166,1)] my-6 max-w-7xl mx-auto">
        <img className='md:flex hidden' src="/images/anuj.jpeg" alt="" />
        <img className='md:hidden flex' src="https://sudathi.com/cdn/shop/files/Customer-Strip-M-compressed_7ecf6a01-dc30-4059-95d4-a5a8957b313e.jpg?v=1742026160&width=3840" alt="" />
      </div>

      <Container>
        <h1 className='font-semibold my-3 text-center md:text-[40px]'>As Seen On Shark Tank</h1>
      </Container>
      <div className='max-w-7xl mx-auto aspect-video'>
        <iframe
          className="w-full h-full"
          src="https://www.youtube.com/embed/62kuWZxfg1o?autoplay=1&mute=1&loop=1&playlist=62kuWZxfg1o"
          title="YouTube video"
          frameBorder="0"
          allow="autoplay; encrypted-media; fullscreen"
          allowFullScreen
        ></iframe>
      </div>


      <Container>
        <h1 className='font-semibold text-center md:text-[40px]'>Shop By Occasions</h1>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {
            shopByOccasions.map((img) => (
              <a href="/saree">
                <div>
                  <img src={`http://localhost:5000/uploads/${img.ShopByOccasionsimages}`} alt="" />
                </div>
              </a>
            ))
          }

        </div>
      </Container>

      <Container>
        <h1 className='font-semibold my-3 text-center md:text-[40px]'>Ethnic Store</h1>
      </Container>
      <div>
        {
          ethnicStore.map((img) => (
            <a href="/kurtaset">
              <div className='max-w-7xl mx-auto'>
                <img src={`http://localhost:5000/uploads/${img.EthnicStorebanner}`} alt="" />
              </div>
            </a>
          ))
        }
      </div>


      <Container>
        <div className="my-3 px-3 flex items-center no-scrollbar overflow-y-auto gap-3">

          {
            products2.map((item) => (
              <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
                <div className="relative duration-500 overflow-hidden">
                  <a href={`/detailspage/${item._id}`}>
                    <img className='rounded hover:scale-105 duration-300' src={`http://localhost:5000/uploads/${item.image}`} alt="" />
                  </a>
                  <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                    <MdShoppingCart onClick={() => setOpen(true)} size={25} />
                  </div>
                  <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
                </div>
                <div className="p-2">
                  <div className='text-[12px] md:text-[18px] line-clamp-1'>{item.title}</div>
                  <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>₹{item.oldprice}</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>₹ {item.price}</span><span className='font-semibold text-[8px] md:text-[18px]'>-{item.discount}%</span></div>
                </div>
              </div>
            ))
          }




          {/* <div className='shadow rounded lg:w-[22%] w-[40%] shrink-0  group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/104KBD1133_1.jpg?v=1703830155&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Wine Plain Silk Straight Kurta With...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$5,859</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,339</span><span className='font-semibold text-[8px] md:text-[18px]'>-77%</span></div>
            </div>
          </div>
          <div className='shadow rounded lg:w-[22%] w-[40%] shrink-0 group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/228KBD2416_1.jpg?v=1737809974&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Rama Blue Chinnon Weaving Str...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$2,997</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,099</span><span className='font-semibold text-[8px] md:text-[18px]'>-63%</span></div>
            </div>
          </div>
          <div className='shadow rounded lg:w-[22%] w-[40%] shrink-0 group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/229KBD2423_1.jpg?v=1739796994&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Mustard Yellow Cotton Embroide...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$3,930</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,199</span><span className='font-semibold text-[8px] md:text-[18px]'>-63%</span></div>
            </div>
          </div>
          <div className='shadow rounded lg:w-[22%] w-[40%] shrink-0 group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/229KBD2424_4.jpg?v=1737189802&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Wine Cotton Printed Straight Kurt...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$3,372</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,149</span><span className='font-semibold text-[8px] md:text-[18px]'>-66%</span></div>
            </div>
          </div>
          <div className='shadow rounded lg:w-[22%] w-[40%] shrink-0  group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/104KBD1133_1.jpg?v=1703830155&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Wine Plain Silk Straight Kurta With...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$5,859</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,339</span><span className='font-semibold text-[8px] md:text-[18px]'>-77%</span></div>
            </div>
          </div>
          <div className='shadow rounded lg:w-[22%] w-[40%] shrink-0 group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/228KBD2416_1.jpg?v=1737809974&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Rama Blue Chinnon Weaving Str...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$2,997</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,099</span><span className='font-semibold text-[8px] md:text-[18px]'>-63%</span></div>
            </div>
          </div>
          <div className='shadow rounded lg:w-[22%] w-[40%] shrink-0 group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/229KBD2423_1.jpg?v=1739796994&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Mustard Yellow Cotton Embroide...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$3,930</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,199</span><span className='font-semibold text-[8px] md:text-[18px]'>-63%</span></div>
            </div>
          </div>
          <div className='shadow rounded lg:w-[22%] w-[40%] shrink-0 group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/229KBD2424_4.jpg?v=1737189802&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Wine Cotton Printed Straight Kurt...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$3,372</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,149</span><span className='font-semibold text-[8px] md:text-[18px]'>-66%</span></div>
            </div>
          </div>
          <div className='shadow rounded lg:w-[22%] w-[40%] shrink-0  group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/104KBD1133_1.jpg?v=1703830155&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Wine Plain Silk Straight Kurta With...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$5,859</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,339</span><span className='font-semibold text-[8px] md:text-[18px]'>-77%</span></div>
            </div>
          </div>
          <div className='shadow rounded lg:w-[22%] w-[40%] shrink-0 group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/228KBD2416_1.jpg?v=1737809974&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Rama Blue Chinnon Weaving Str...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$2,997</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,099</span><span className='font-semibold text-[8px] md:text-[18px]'>-63%</span></div>
            </div>
          </div>
          <div className='shadow rounded lg:w-[22%] w-[40%] shrink-0 group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/229KBD2423_1.jpg?v=1739796994&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Mustard Yellow Cotton Embroide...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$3,930</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,199</span><span className='font-semibold text-[8px] md:text-[18px]'>-63%</span></div>
            </div>
          </div>
          <div className='shadow rounded lg:w-[22%] w-[40%] shrink-0 group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/229KBD2424_4.jpg?v=1737189802&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Wine Cotton Printed Straight Kurt...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$3,372</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,149</span><span className='font-semibold text-[8px] md:text-[18px]'>-66%</span></div>
            </div>
          </div> */}

        </div>
        <h1 className=' text-center'><button className='bg-[rgba(9,49,116,1)] py-3 w-full md:w-[200px] px-5 text-white'>VIEW ALL</button></h1>
      </Container>

      <Container>
        <h1 className='font-semibold my-3 text-center md:text-[40px]'>Trending Now</h1>
      </Container>
      <div>
        {
          trendingNow.map((img) => (
            <a href="/sarktanksale">
              <div className='max-w-7xl mx-auto'>
                <img src={`http://localhost:5000/uploads/${img.TrendingNowbanner}`} alt="" />
              </div>
            </a>
          ))
        }
      </div>


      <Container>
        <div className="my-3 px-3 flex items-center no-scrollbar overflow-y-auto gap-3">

          {
            products3.map((item) => (
              <div className='shadow lg:w-[22%] w-[40%] shrink-0 rounded group '>
                <div className="relative duration-500 overflow-hidden">
                  <a href={`/detailspage/${item._id}`}>
                    <img className='rounded hover:scale-105 duration-300' src={`http://localhost:5000/uploads/${item.image}`} alt="" />
                  </a>
                  <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                    <MdShoppingCart onClick={() => setOpen(true)} size={25} />
                  </div>
                  <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
                </div>
                <div className="p-2">
                  <div className='text-[12px] md:text-[18px] line-clamp-1'>{item.title}</div>
                  <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>₹{item.oldprice}</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>₹ {item.price}</span><span className='font-semibold text-[8px] md:text-[18px]'>-{item.discount}%</span></div>
                </div>
              </div>
            ))
          }





          {/* <div className='shadow  lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/image-8-compressed_a6e87bdc-8088-4119-8368-169b7535484d.jpg?v=1729692916&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Rama Blue  Silk Women Kanjivara..</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$6,076</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,899</span><span className='font-semibold text-[8px] md:text-[18px]'>-69%</span></div>
            </div>
          </div>
          <div className='shadow  lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/3086S146_1.jpg?v=1695817216&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Yellow Wovmen Banarasi Oraganza...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through  text-gray-600'>₹1,924</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>₹599</span><span className='font-semibold text-[8px] md:text-[18px]'>-69%</span></div>
              <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1101)</p></div>
            </div>

          </div>
          <div className='shadow  lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/3641S112_1_7ddb9b80-a30d-4592-b34c-ce0b4ec463dd.jpg?v=1728471294&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Dark Pink Georgette Plain Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$3,854</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,599</span><span className='font-semibold text-[8px] md:text-[18px]'>-59%</span></div>
            </div>
          </div>
          <div className='shadow  lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/3874S384_5.jpg?v=1724410286&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Cream Silk Printed Patola Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$6,874</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 2,899</span><span className='font-semibold text-[8px] md:text-[18px]'>-58%</span></div>
            </div>
          </div>
          <div className='shadow  lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/image-8-compressed_a6e87bdc-8088-4119-8368-169b7535484d.jpg?v=1729692916&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Rama Blue  Silk Women Kanjivara..</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$6,076</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,899</span><span className='font-semibold text-[8px] md:text-[18px]'>-69%</span></div>
            </div>
          </div>
          <div className='shadow  lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/3086S146_1.jpg?v=1695817216&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Yellow Wovmen Banarasi Oraganza...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$4,564</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,599</span><span className='font-semibold text-[8px] md:text-[18px]'>-65%</span></div>
            </div>
          </div>
          <div className='shadow  lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/3641S112_1_7ddb9b80-a30d-4592-b34c-ce0b4ec463dd.jpg?v=1728471294&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Dark Pink Georgette Plain Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$3,854</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,599</span><span className='font-semibold text-[8px] md:text-[18px]'>-59%</span></div>
            </div>
          </div>
          <div className='shadow  lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/3874S384_5.jpg?v=1724410286&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Cream Silk Printed Patola Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$6,874</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 2,899</span><span className='font-semibold text-[8px] md:text-[18px]'>-58%</span></div>
            </div>
          </div>
          <div className='shadow  lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/image-8-compressed_a6e87bdc-8088-4119-8368-169b7535484d.jpg?v=1729692916&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Rama Blue  Silk Women Kanjivara..</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$6,076</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,899</span><span className='font-semibold text-[8px] md:text-[18px]'>-69%</span></div>
            </div>
          </div>
          <div className='shadow  lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/3086S146_1.jpg?v=1695817216&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Yellow Wovmen Banarasi Oraganza...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$4,564</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,599</span><span className='font-semibold text-[8px] md:text-[18px]'>-65%</span></div>
            </div>
          </div>
          <div className='shadow  lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/3641S112_1_7ddb9b80-a30d-4592-b34c-ce0b4ec463dd.jpg?v=1728471294&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Dark Pink Georgette Plain Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$3,854</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 1,599</span><span className='font-semibold text-[8px] md:text-[18px]'>-59%</span></div>
            </div>
          </div>
          <div className='shadow  lg:w-[22%] w-[40%] shrink-0 rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/3874S384_5.jpg?v=1724410286&width=1100" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div className='text-[12px] md:text-[18px]'>Cream Silk Printed Patola Saree</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600 text-[12px] md:text-[18px]'>$6,874</span><span className='font-semibold text-[10px] md:text-[22px] text-red-600'>$ 2,899</span><span className='font-semibold text-[8px] md:text-[18px]'>-58%</span></div>
            </div>
          </div> */}
        </div>
        <h1 className=' text-center'><button className='bg-[rgba(9,49,116,1)] py-3 w-full md:w-[200px] px-5 text-white'>VIEW ALL</button></h1>
      </Container>

      <h1 className='font-semibold my-3 text-center md:text-[40px]'>Let customers speak for us</h1>
      <p className='text-center'>from 13049 reviews</p>


      <Container>
        <div className="lg:w-[800px] overflow-x-auto no-scrollbar mx-auto w-full p-2">
          <div className="flex  gap-6">
            <div className='flex flex-col items-center shrink-0 w-[90%] md:w-[33.33%] lg:w-[25%]'>
              <span>★★★★★</span>
              <span><strong>First stipend</strong></span>
              <span className='text-justify'>I am 20 and got this saree for my mother from my first stipend she was so happy to see it even cried</span>
            </div>
            <div className='flex flex-col items-center shrink-0 w-[90%] md:w-[33.33%] lg:w-[25%]'>
              <span>★★★★★</span>
              <span><strong>Amazing</strong></span>
              <span className='text-justify'>The saree I bought to gift someone and she loved is son much ...it so pretty as shown in image. This my 5th purchase from sudhati and i highly recommend my friends and family for sudhati. Thankyou and keep growing.</span>
            </div>
            <div className='flex flex-col items-center shrink-0 w-[90%] md:w-[33.33%] lg:w-[25%]'>
              <span>★★★★★</span>
              <span><strong>If I only have words to explain</strong></span>
              <span className='text-justify'>I ordered the sarees for my mum. She doesn't shop much. But she was excited when she saw the sarees online. God but!!! Her joy when she saw them. Even I couldn't believe the price vs the quality, design everything. Haven't washed or wore them yet but hopefully everything stays great. Thank you so much.</span>
            </div>
            <div className='flex flex-col items-center shrink-0 w-[90%] md:w-[33.33%] lg:w-[25%]'>
              <span>★★★★★</span>
              <span><strong>Lovely sarees!</strong></span>
              <span className='text-justify'>I appreciate the efforts of Sudathi, for bringing such lovely careers, that too at such a reasonable price! Kudos to the team!</span>
            </div>
            <div className='flex flex-col items-center shrink-0 w-[90%] md:w-[33.33%] lg:w-[25%]'>
              <span>★★★★★</span>
              <span><strong>First stipend</strong></span>
              <span className='text-justify'>I am 20 and got this saree for my mother from my first stipend she was so happy to see it even cried</span>
            </div>
            <div className='flex flex-col items-center shrink-0 w-[90%] md:w-[33.33%] lg:w-[25%]'>
              <span>★★★★★</span>
              <span><strong>Amazing</strong></span>
              <span className='text-justify'>The saree I bought to gift someone and she loved is son much ...it so pretty as shown in image. This my 5th purchase from sudhati and i highly recommend my friends and family for sudhati. Thankyou and keep growing.</span>
            </div>
            <div className='flex flex-col items-center shrink-0 w-[90%] md:w-[33.33%] lg:w-[25%]'>
              <span>★★★★★</span>
              <span><strong>If I only have words to explain</strong></span>
              <span className='text-justify'>I ordered the sarees for my mum. She doesn't shop much. But she was excited when she saw the sarees online. God but!!! Her joy when she saw them. Even I couldn't believe the price vs the quality, design everything. Haven't washed or wore them yet but hopefully everything stays great. Thank you so much.</span>
            </div>
            <div className='flex flex-col items-center shrink-0 w-[90%] md:w-[33.33%] lg:w-[25%]'>
              <span>★★★★★</span>
              <span><strong>Lovely sarees!</strong></span>
              <span className='text-justify'>I appreciate the efforts of Sudathi, for bringing such lovely careers, that too at such a reasonable price! Kudos to the team!</span>
            </div>
            <div className='flex flex-col items-center shrink-0 w-[90%] md:w-[33.33%] lg:w-[25%]'>
              <span>★★★★★</span>
              <span><strong>First stipend</strong></span>
              <span className='text-justify'>I am 20 and got this saree for my mother from my first stipend she was so happy to see it even cried</span>
            </div>
            <div className='flex flex-col items-center shrink-0 w-[90%] md:w-[33.33%] lg:w-[25%]'>
              <span>★★★★★</span>
              <span><strong>Amazing</strong></span>
              <span className='text-justify'>The saree I bought to gift someone and she loved is son much ...it so pretty as shown in image. This my 5th purchase from sudhati and i highly recommend my friends and family for sudhati. Thankyou and keep growing.</span>
            </div>
            <div className='flex flex-col items-center shrink-0 w-[90%] md:w-[33.33%] lg:w-[25%]'>
              <span>★★★★★</span>
              <span><strong>If I only have words to explain</strong></span>
              <span className='text-justify'>I ordered the sarees for my mum. She doesn't shop much. But she was excited when she saw the sarees online. God but!!! Her joy when she saw them. Even I couldn't believe the price vs the quality, design everything. Haven't washed or wore them yet but hopefully everything stays great. Thank you so much.</span>
            </div>
            <div className='flex flex-col items-center shrink-0 w-[90%] md:w-[33.33%] lg:w-[25%]'>
              <span>★★★★★</span>
              <span><strong>Lovely sarees!</strong></span>
              <span className='text-justify'>I appreciate the efforts of Sudathi, for bringing such lovely careers, that too at such a reasonable price! Kudos to the team!</span>
            </div>
          </div>
        </div>
      </Container>
      {/* cart Seaction */}
      <div className={`bg-[rgba(0,0,0,0.2)] z-40 w-full h-screen flex justify-end fixed top-0 duration-500 ${open == true ? "left-0" : "left-[100%]"}`}>
        <Addtocart />
      </div>

    </>
  )
}
