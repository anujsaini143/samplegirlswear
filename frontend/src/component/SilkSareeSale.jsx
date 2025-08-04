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

export default function SilkSareeSale({ setActive2 }) {
  const [start, setStart] = useState(false);
  const [pickup, setPickup] = useState(null);
  const [open, setOpen] = useState(false);
  const [products, setProducts] = useState([])
  const butttoggle = (val) => {
    setPickup(val);
  }

  useEffect(() => {
    const fetchproducts = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products?category=SilkSaree`);
        setProducts(res.data);
      } catch (err) {
        console.log("axios error", err)
      }
    }
    fetchproducts();
  }, [])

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
                        src="https://sudathi.com/cdn/shop/files/3590s254_3.jpg?v=1718274144&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/Untitleddesign_31.png?v=1745059118&width=750"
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
                    <div className='text-[12px] md:text-[18px]'>Maroon Banarasi Silk Sa..</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹1,924</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹599</span><span className='font-semibold text-[12px] md:text-[18px]'>-69%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1101)</p></div>
                  </div>
                </div> */}
                {/* <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>

                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/4338S667_1.jpg?v=1744979555&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/4338S667_5.jpg?v=1744979555&width=750"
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
                    <div className='text-[12px] md:text-[18px]'>Rani Pink Silk Wovmen Sar..</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,700</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹749</span><span className='font-semibold text-[12px] md:text-[18px]'>-72%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1101)</p></div>
                  </div>
                </div> */}
                {/* <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/4052S6351_1.jpg?v=1734698763&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/4052S6351_5.jpg?v=1734698763&width=750"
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
                    <div className='text-[12px] md:text-[18px]'>Purole Silk Wovmen sa...</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,963</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹899</span><span className='font-semibold text-[12px] md:text-[18px]'>-70%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(2)</p></div>
                  </div>
                </div> */}
                {/* <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/4326S619_1.jpg?v=1744372059&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/4326S619_5.jpg?v=1744372059&width=750"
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
                    <div className='text-[12px] md:text-[18px]'>Navy Blue Silk Wovmen Ba..</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,604</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹749</span><span className='font-semibold text-[12px] md:text-[18px]'>-71%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(2)</p></div>
                  </div>
                </div> */}
                {/* <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/3952S462_1.jpg?v=1727330980&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/3952S462_4.jpg?v=1727330981&width=750"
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
                    <div className='text-[12px] md:text-[18px]'>Dark Green Silk Wovmen B..silk</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,318</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹749</span><span className='font-semibold text-[12px] md:text-[18px]'>-68%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(378)</p></div>
                  </div>
                </div> */}
                {/* <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/4337S654_1.jpg?v=1744977058&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/4337S654_5.jpg?v=1744977058&width=750"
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
                    <div className='text-[12px] md:text-[18px]'>Red Silk Wovmen Kanjiva..</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,700</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹749</span><span className='font-semibold text-[12px] md:text-[18px]'>-72%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(378)</p></div>
                  </div>
                </div> */}
                {/* <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/3927S452_1.jpg?v=1737793842&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/3927S452_6.jpg?v=1737793842&width=750"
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
                    <div className='text-[12px] md:text-[18px]'>Rani Pink Woven Kanjivar</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹5,554</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹1,499</span><span className='font-semibold text-[12px] md:text-[18px]'>-73%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(22)</p></div>
                  </div>
                </div> */}
                {/* <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/4326S614_1.jpg?v=1744372136&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/4326S614_5.jpg?v=1744372136&width=750"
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
                    <div className='text-[12px] md:text-[18px]'>Wine Silk Woven Banara...</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,604</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹749</span><span className='font-semibold text-[12px] md:text-[18px]'>-71%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(22)</p></div>
                  </div>
                </div> */}
                {/* <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/4337S653_1.jpg?v=1744977220&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/4337S653_5.jpg?v=1744977220&width=750"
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
                    <div className='text-[12px] md:text-[18px]'>Dark Blue Silk Woven Sar..</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,700</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹749</span><span className='font-semibold text-[12px] md:text-[18px]'>-72%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(22)</p></div>
                  </div>
                </div> */}
                {/* <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/3759S135_1.jpg?v=1745090395&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/Untitleddesign_27.png?v=1745090395&width=750"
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
                    <div className='text-[12px] md:text-[18px]'>Green Banarasi Silk Wov...</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,410</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹699</span><span className='font-semibold text-[12px] md:text-[18px]'>-71%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(192)</p></div>
                  </div>
                </div> */}
                {/* <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/image-8-compressed_a6e87bdc-8088-4119-8368-169b7535484d.jpg?v=1729692916&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/image-4-compressed_805aea66-c7f9-4c92-9881-31d4194217ca.jpg?v=1729692916&width=750"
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
                    <div className='text-[12px] md:text-[18px]'>Rama Blue Silk Woven K...</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹6,076</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹1,899</span><span className='font-semibold text-[12px] md:text-[18px]'>-69%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(32)</p></div>
                  </div>
                </div> */}
                {/* <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>
                  <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                    <a href="/detailspage">
                      <img
                        className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                        src="https://sudathi.com/cdn/shop/files/3591S312_1_Shoot2.jpg?v=1734700985&width=535"
                        alt="First"
                      />
                      <img
                        className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                        src="https://sudathi.com/cdn/shop/files/3591S312_4_Shoot2.jpg?v=1734700985&width=750"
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
                    <div className='text-[12px] md:text-[18px]'>Pink Silk Woven Banarasi...</div>
                    <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹1,711</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹499</span><span className='font-semibold text-[12px] md:text-[18px]'>-71%</span></div>
                    <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(199)</p></div>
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
