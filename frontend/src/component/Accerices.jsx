import React, { useEffect, useState } from 'react'
import Container from '../pages/Container'
import Sidebar from '../pages/Sidebar'
import SmallSidebar from '../pages/SmallSidebar'
import { FaCaretDown, FaCartArrowDown } from 'react-icons/fa'
import { TfiLayoutColumn2Alt, TfiLayoutColumn3Alt, TfiLayoutColumn4Alt } from 'react-icons/tfi'
import { MdShoppingCart } from 'react-icons/md'
import { TiDelete } from 'react-icons/ti'
import Header from '../pages/Header'
import axios from 'axios'
import Addtocart from './Addtocart'

export default function Accerices({ setActive2 }) {
  const [start, setStart] = useState(false);
  const [pickup, setPickup] = useState(null);
  const [open, setOpen] = useState(false);
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchapi = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products?category=Accessories`)
        setProducts(res.data)
      } catch (err) {
        console.log("axios error", err)
      }
    }
    fetchapi();
  }, [])
  const butttoggle = (val) => {
    setPickup(val);
  }
  return (
    <>
      <Header />
      <div className='mt-5'>
        <img src="https://m.media-amazon.com/images/G/31/Events/img25/AugART25/AugART25_Header_DayOf_PC.jpg" alt="" />
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-5 lg:grid-cols-5">
            <div className="md:block hidden lg:col-span-1 md:col-span-2"><Sidebar /></div>
            <div className="md:hidden block"><SmallSidebar /></div>

            <div className='lg:col-span-4 md:col-span-3 px-4 py-2'>
              <div className="lg:flex z-20  hidden items-center justify-between">
                <div>
                  <div onClick={() => setStart(!start)} className='flex items-center gap-[65px] p-2 border border-gray-300 cursor-pointer'><button>SORT BY</button><FaCaretDown /></div>
                  <div className={`relative z-40`}>
                    <div className={`space-y-2 bg-white absolute top-0 left-0 border p-3 border-gray-300  transaction-all duration-150 overflow-hidden ${start == true ? "h-auto opacity-100" : "h-0 opacity-0"} `}>
                      <div className='text-gray-400'>- Featured</div>
                      <div className='whitespace-nowrap'>Best Selling</div>
                      <div className='whitespace-nowrap'>Alphabetically, A-Z</div>
                      <div className='whitespace-nowrap'>Alphabetically, Z-A</div>
                      <div className='whitespace-nowrap'>Price, low to high</div>
                      <div className='whitespace-nowrap'>Price, high to low</div>
                      <div className='whitespace-nowrap'>Date, Old to new</div>
                      <div className='whitespace-nowrap'>Date, new to old</div>
                    </div>
                  </div>
                </div>
                <div className='flex  items-center gap-3'>
                  <TfiLayoutColumn2Alt onClick={() => butttoggle(pickup == "one" ? "" : "one")} className='cursor-pointer' />
                  <TfiLayoutColumn3Alt onClick={() => butttoggle(pickup == "two" ? "" : "two")} className='cursor-pointer' />
                  <TfiLayoutColumn4Alt onClick={() => butttoggle(pickup == "three" ? "" : "three")} className='cursor-pointer' />
                </div>
              </div>
              <div className="lg:hidden z-20  md:flex hidden items-center justify-between">
                <div>
                  <div className='flex items-center gap-[65px] p-2 border border-gray-300 cursor-pointer'><button>SORT BY</button><FaCaretDown /></div>
                </div>
                <div className='flex items-center gap-3'>
                  <TfiLayoutColumn2Alt className='cursor-pointer' />
                  <TfiLayoutColumn3Alt className='cursor-pointer' />
                  <TfiLayoutColumn4Alt className='cursor-pointer' />
                </div>
              </div>
              <div className='my-4'> 2789 products</div>
              <div className={`grid md:gap-6 gap-4 lg:gap-10  ${pickup == "one" ? "grid-cols-2" : pickup == "two" ? "grid-cols-3" : pickup == "three" ? "grid-cols-4" : "lg:grid-cols-4 grid-cols-2"}`}>
                {
                  products.map((item) => (
                    <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                      <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                        <a href={`/detailspage/${item._id}`}>
                          <img
                            className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                            src={`http://localhost:5000/uploads/${item.image}`}
                            alt="First"
                          />
                          <img
                            className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                            src={`http://localhost:5000/uploads/${item.image2}`}
                            alt="Second"
                          /> </a>
                        <span className="absolute z-10 md:flex hidden text-[35px] bottom-0 group-hover:bottom-2 left-0 w-full text-white  gap-2 items-center justify-center  bg-opacity-50 py-1 opacity-0 group-hover:opacity-100 duration-300">
                          <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                        </span>
                        <span className="absolute  z-10 md:hidden  text-[35px] bottom-0  left-0 text-white flex gap-2 items-center justify-center   py-1">
                          <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                        </span>
                      </div>
                      <div className="p-2">
                        <div className='text-[12px] md:text-[18px] line-clamp-1'>{item.title}</div>
                        <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹{item.oldprice}</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹{item.price}</span><span className='font-semibold text-[12px] md:text-[18px]'>-{item.discount}%</span></div>
                        <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>({item.rating})</p></div>
                      </div>
                    </div>
                  ))
                }
                {/* <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/56B854_1.jpg?v=1735123605&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/56B854_2.jpg?v=1735123608&width=750"
                        alt="Second"
                      /> </a>
                    <span className="absolute z-10 md:flex hidden text-[35px] bottom-0 group-hover:bottom-2 left-0 w-full text-white  gap-2 items-center justify-center  bg-opacity-50 py-1 opacity-0 group-hover:opacity-100 duration-300">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                    <span className="absolute  z-10 md:hidden  text-[35px] bottom-0  left-0 text-white flex gap-2 items-center justify-center   py-1">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                  </div>
                  <div className="p-2">
                    <div className='text-[12px] md:text-[18px]'>Maroon Silk Plain Embroid..</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,921</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹799</span><span className='font-semibold text-[12px] md:text-[18px]'>-73%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(2)</p></div>
                  </div>
                </div>
                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/755WTK403_5.jpg?v=1739261727&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/755WTK403_3.jpg?v=1739261727&width=750"
                        alt="Second"
                      /> </a>
                    <span className="absolute z-10 md:flex hidden text-[35px] bottom-0 group-hover:bottom-2 left-0 w-full text-white  gap-2 items-center justify-center  bg-opacity-50 py-1 opacity-0 group-hover:opacity-100 duration-300">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                    <span className="absolute  z-10 md:hidden  text-[35px] bottom-0  left-0 text-white flex gap-2 items-center justify-center   py-1">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                  </div>
                  <div className="p-2">
                    <div className='text-[12px] md:text-[18px]'>Beige Lycra Plain Elastic Wai...</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹1,782</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹499</span><span className='font-semibold text-[12px] md:text-[18px]'>-72%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                  </div>
                </div>
                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/53B802_1.jpg?v=1735040789&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/53B802_2.jpg?v=1735040792&width=750"
                        alt="Second"
                      /> </a>
                    <span className="absolute z-10 md:flex hidden text-[35px] bottom-0 group-hover:bottom-2 left-0 w-full text-white  gap-2 items-center justify-center  bg-opacity-50 py-1 opacity-0 group-hover:opacity-100 duration-300">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                    <span className="absolute  z-10 md:hidden  text-[35px] bottom-0  left-0 text-white flex gap-2 items-center justify-center   py-1">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                  </div>
                  <div className="p-2">
                    <div className='text-[12px] md:text-[18px]'>Rani Pink Silk Plain Seque...</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,497</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹749</span><span className='font-semibold text-[12px] md:text-[18px]'>-70%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                  </div>
                </div>
                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/497TK221_1.jpg?v=1695126816&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/497TK221_4.jpg?v=1695126816&width=750"
                        alt="Second"
                      /> </a>
                    <span className="absolute z-10 md:flex hidden text-[35px] bottom-0 group-hover:bottom-2 left-0 w-full text-white  gap-2 items-center justify-center  bg-opacity-50 py-1 opacity-0 group-hover:opacity-100 duration-300">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                    <span className="absolute  z-10 md:hidden  text-[35px] bottom-0  left-0 text-white flex gap-2 items-center justify-center   py-1">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                  </div>
                  <div className="p-2">
                    <div className='text-[12px] md:text-[18px]'>Maroon Knitted Shapewe...</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹1,782</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹499</span><span className='font-semibold text-[12px] md:text-[18px]'>-72%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                  </div>
                </div>
                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/754SWTK310_3_8b93d3ac-f4bf-43c7-af9e-1c7d22a94374.jpg?v=1739261421&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/754SWTK310_4_b2ccc218-dede-4a25-bbd8-9d20c4e8e3a3.jpg?v=1739261421&width=750"
                        alt="Second"
                      /> </a>
                    <span className="absolute z-10 md:flex hidden text-[35px] bottom-0 group-hover:bottom-2 left-0 w-full text-white  gap-2 items-center justify-center  bg-opacity-50 py-1 opacity-0 group-hover:opacity-100 duration-300">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                    <span className="absolute  z-10 md:hidden  text-[35px] bottom-0  left-0 text-white flex gap-2 items-center justify-center   py-1">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                  </div>
                  <div className="p-2">
                    <div className='text-[12px] md:text-[18px]'>Black Lycra Plain Elastic W...</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹1,782</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹499</span><span className='font-semibold text-[12px] md:text-[18px]'>-72%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                  </div>
                </div>
                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/56B852_1.jpg?v=1735123577&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/56B852_2.jpg?v=1735123579&width=750"
                        alt="Second"
                      /> </a>
                    <span className="absolute z-10 md:flex hidden text-[35px] bottom-0 group-hover:bottom-2 left-0 w-full text-white  gap-2 items-center justify-center  bg-opacity-50 py-1 opacity-0 group-hover:opacity-100 duration-300">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                    <span className="absolute  z-10 md:hidden  text-[35px] bottom-0  left-0 text-white flex gap-2 items-center justify-center   py-1">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                  </div>
                  <div className="p-2">
                    <div className='text-[12px] md:text-[18px]'>Rani Pink Silk Plain Embroid...</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,921</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹799</span><span className='font-semibold text-[12px] md:text-[18px]'>-73%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                  </div>
                </div>
                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/754SWTK303_5_3eae8ab6-e9b4-4c1e-81d3-cbb0354ebbaa.jpg?v=1739261554&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/754SWTK303_4_9e889ad0-3737-4783-aa17-be8d8e4e7b79.jpg?v=1739261554&width=750"
                        alt="Second"
                      /> </a>
                    <span className="absolute z-10 md:flex hidden text-[35px] bottom-0 group-hover:bottom-2 left-0 w-full text-white  gap-2 items-center justify-center  bg-opacity-50 py-1 opacity-0 group-hover:opacity-100 duration-300">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                    <span className="absolute  z-10 md:hidden  text-[35px] bottom-0  left-0 text-white flex gap-2 items-center justify-center   py-1">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                  </div>
                  <div className="p-2">
                    <div className='text-[12px] md:text-[18px]'>Beige Lycra Plain Elastic W..</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹1,782</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹499</span><span className='font-semibold text-[12px] md:text-[18px]'>-72%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                  </div>
                </div>
                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/53B810_1.jpg?v=1735040926&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/53B810_2.jpg?v=1735040930&width=750"
                        alt="Second"
                      /> </a>
                    <span className="absolute z-10 md:flex hidden text-[35px] bottom-0 group-hover:bottom-2 left-0 w-full text-white  gap-2 items-center justify-center  bg-opacity-50 py-1 opacity-0 group-hover:opacity-100 duration-300">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                    <span className="absolute  z-10 md:hidden  text-[35px] bottom-0  left-0 text-white flex gap-2 items-center justify-center   py-1">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                  </div>
                  <div className="p-2">
                    <div className='text-[12px] md:text-[18px]'>Maroon Silk Plain Sequen...</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,497</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹749</span><span className='font-semibold text-[12px] md:text-[18px]'>-70%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                  </div>
                </div>
                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/755WTK410_4.jpg?v=1739261650&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/755WTK410_2.jpg?v=1739261650&width=750"
                        alt="Second"
                      /> </a>
                    <span className="absolute z-10 md:flex hidden text-[35px] bottom-0 group-hover:bottom-2 left-0 w-full text-white  gap-2 items-center justify-center  bg-opacity-50 py-1 opacity-0 group-hover:opacity-100 duration-300">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                    <span className="absolute  z-10 md:hidden  text-[35px] bottom-0  left-0 text-white flex gap-2 items-center justify-center   py-1">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                  </div>
                  <div className="p-2">
                    <div className='text-[12px] md:text-[18px]'>Black Lycra Plain Elastic ..</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹1,782</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹499</span><span className='font-semibold text-[12px] md:text-[18px]'>-72%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                  </div>
                </div>
                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/755WTK409_5.jpg?v=1739261659&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/755WTK409_4.jpg?v=1739261659&width=750"
                        alt="Second"
                      /> </a>
                    <span className="absolute z-10 md:flex hidden text-[35px] bottom-0 group-hover:bottom-2 left-0 w-full text-white  gap-2 items-center justify-center  bg-opacity-50 py-1 opacity-0 group-hover:opacity-100 duration-300">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                    <span className="absolute  z-10 md:hidden  text-[35px] bottom-0  left-0 text-white flex gap-2 items-center justify-center   py-1">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                  </div>
                  <div className="p-2">
                    <div className='text-[12px] md:text-[18px]'>Dusty Pink Lycra Plain Ela...</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹1,782</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹499</span><span className='font-semibold text-[12px] md:text-[18px]'>-72%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                  </div>
                </div>
                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/53B804_1.jpg?v=1735040822&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/53B804_2.jpg?v=1735040825&width=750"
                        alt="Second"
                      /> </a>
                    <span className="absolute z-10 md:flex hidden text-[35px] bottom-0 group-hover:bottom-2 left-0 w-full text-white  gap-2 items-center justify-center  bg-opacity-50 py-1 opacity-0 group-hover:opacity-100 duration-300">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                    <span className="absolute  z-10 md:hidden  text-[35px] bottom-0  left-0 text-white flex gap-2 items-center justify-center   py-1">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                  </div>
                  <div className="p-2">
                    <div className='text-[12px] md:text-[18px]'>Navy Blue Silk Plain Sequ...</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,497</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹749</span><span className='font-semibold text-[12px] md:text-[18px]'>-70%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                  </div>
                </div>
                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/755WTK412_6.jpg?v=1739261614&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/755WTK412_4.jpg?v=1739261614&width=750"
                        alt="Second"
                      /> </a>
                    <span className="absolute z-10 md:flex hidden text-[35px] bottom-0 group-hover:bottom-2 left-0 w-full text-white  gap-2 items-center justify-center  bg-opacity-50 py-1 opacity-0 group-hover:opacity-100 duration-300">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                    <span className="absolute  z-10 md:hidden  text-[35px] bottom-0  left-0 text-white flex gap-2 items-center justify-center   py-1">
                      <FaCartArrowDown onClick={() => setOpen(true)} className='p-1 bg-[rgba(9,49,116,1)] w-full lg:text-[30px] text-[20px] rounded' />
                    </span>
                  </div>
                  <div className="p-2">
                    <div className='text-[12px] md:text-[18px]'>Wine Lycra Plain Elastic W...</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹1,782</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹499</span><span className='font-semibold text-[12px] md:text-[18px]'>-72%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </Container >
      </div >


      {/* cart Seaction */}
      <div className={`bg-[rgba(0,0,0,0.2)] z-40 w-full h-screen flex justify-end fixed top-0 duration-500 ${open == true ? "left-0" : "left-[100%]"}`}>
        <Addtocart />
      </div>
    </>
  )
}
