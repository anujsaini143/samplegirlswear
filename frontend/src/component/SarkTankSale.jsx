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

export default function SarkTankSale({ setActive2 }) {
    const [start, setStart] = useState(false);
    const [pickup, setPickup] = useState(null);
    const [open, setOpen] = useState(false);
    const [products, setProducts] = useState([]);
    useEffect(() => {
        const fetchapi = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/products?category=SharkTankSale`)
                setProducts(res.data);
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
                                        <div key={item._id} className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>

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
                                        <div className='text-[12px] md:text-[18px]'>Maroon Banarasi Silk Sare...</div>
                                        <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹1,924</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹599</span><span className='font-semibold text-[12px] md:text-[18px]'>-69%</span></div>
                                        <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1105)</p></div>
                                    </div>
                                </div>
                                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>

                                    <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                                        <a href="/detailspage">
                                            <img
                                                className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                                                src="https://sudathi.com/cdn/shop/files/18RS165_1.jpg?v=1722605577&width=535"
                                                alt="First"
                                            />
                                            <img
                                                className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                                                src="https://sudathi.com/cdn/shop/files/18RS165_8.jpg?v=1739881209&width=750"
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
                                        <div className='text-[12px] md:text-[18px]'>Ready To Wear White Co...</div>
                                        <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹3,674</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹999</span><span className='font-semibold text-[12px] md:text-[18px]'>-73%</span></div>
                                        <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(23)</p></div>
                                    </div>
                                </div>
                                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>

                                    <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                                        <a href="/detailspage">
                                            <img
                                                className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                                                src="https://sudathi.com/cdn/shop/files/3111S413_1.jpg?v=1702044763&width=535"
                                                alt="First"
                                            />
                                            <img
                                                className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                                                src="https://sudathi.com/cdn/shop/files/3111S413_6.jpg?v=1723523075&width=750"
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
                                        <div className='text-[12px] md:text-[18px]'>Teal Blue Swarovski Silk Sa...</div>
                                        <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹3,896</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹1,199</span><span className='font-semibold text-[12px] md:text-[18px]'>-69%</span></div>
                                        <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(48)</p></div>
                                    </div>
                                </div>
                                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>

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
                                        <div className='text-[12px] md:text-[18px]'>Dark Green Silk Woven Ban...</div>
                                        <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,318</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹749</span><span className='font-semibold text-[12px] md:text-[18px]'>-68%</span></div>
                                        <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(376)</p></div>
                                    </div>
                                </div>
                                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>

                                    <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                                        <a href="/detailspage">
                                            <img
                                                className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                                                src="https://sudathi.com/cdn/shop/files/4292S923_1.jpg?v=1743227181&width=535"
                                                alt="First"
                                            />
                                            <img
                                                className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                                                src="https://sudathi.com/cdn/shop/files/4292S923_5.jpg?v=1743228191&width=750"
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
                                        <div className='text-[12px] md:text-[18px]'>Green Georgette Printed ...</div>
                                        <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹4,232</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹1,499</span><span className='font-semibold text-[12px] md:text-[18px]'>-65%</span></div>
                                        <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                                    </div>
                                </div>
                                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>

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
                                        <div className='text-[12px] md:text-[18px]'>Rama Blue Silk Woven Kan...</div>
                                        <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹6,076</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹1,899</span><span className='font-semibold text-[12px] md:text-[18px]'>-69%</span></div>
                                        <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(34)</p></div>
                                    </div>
                                </div>
                                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>

                                    <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                                        <a href="/detailspage">
                                            <img
                                                className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                                                src="https://sudathi.com/cdn/shop/files/4346S253_1.jpg?v=1744975489&width=535"
                                                alt="First"
                                            />
                                            <img
                                                className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                                                src="https://sudathi.com/cdn/shop/files/4346S253_6.jpg?v=1744975489&width=750"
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
                                        <div className='text-[12px] md:text-[18px]'>Dark Dusty Pink Georgette...</div>
                                        <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,061</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹699</span><span className='font-semibold text-[12px] md:text-[18px]'>-66%</span></div>
                                        <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(34)</p></div>
                                    </div>
                                </div>
                                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>

                                    <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                                        <a href="/detailspage">
                                            <img
                                                className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                                                src="https://sudathi.com/cdn/shop/files/4298S302_1.jpg?v=1743227163&width=535"
                                                alt="First"
                                            />
                                            <img
                                                className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                                                src="https://sudathi.com/cdn/shop/files/4298S302_3.jpg?v=1743228491&width=750"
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
                                        <div className='text-[12px] md:text-[18px]'>Off White Tussar Silk Printe...</div>
                                        <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹4,650</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹1,199</span><span className='font-semibold text-[12px] md:text-[18px]'>-74%</span></div>
                                        <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                                    </div>
                                </div>
                                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>

                                    <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                                        <a href="/detailspage">
                                            <img
                                                className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                                                src="https://sudathi.com/cdn/shop/files/4342S220_1.jpg?v=1744975525&width=535"
                                                alt="First"
                                            />
                                            <img
                                                className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                                                src="https://sudathi.com/cdn/shop/files/4342S220_6.jpg?v=1744975525&width=750"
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
                                        <div className='text-[12px] md:text-[18px]'>Cream Linen Floral Print</div>
                                        <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,732</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹999</span><span className='font-semibold text-[12px] md:text-[18px]'>-63%</span></div>
                                        <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                                    </div>
                                </div>
                                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>

                                    <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                                        <a href="/detailspage">
                                            <img
                                                className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                                                src="https://sudathi.com/cdn/shop/files/4338S670_1.jpg?v=1744979540&width=535"
                                                alt="First"
                                            />
                                            <img
                                                className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                                                src="https://sudathi.com/cdn/shop/files/4338S670_5.jpg?v=1744979540&width=750"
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
                                        <div className='text-[12px] md:text-[18px]'>Red Silk Woven Kanjivara...</div>
                                        <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹2,700</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹749</span><span className='font-semibold text-[12px] md:text-[18px]'>-72%</span></div>
                                        <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                                    </div>
                                </div>
                                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>

                                    <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                                        <a href="/detailspage">
                                            <img
                                                className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                                                src="https://sudathi.com/cdn/shop/files/4307S129_1.jpg?v=1743227167&width=535"
                                                alt="First"
                                            />
                                            <img
                                                className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                                                src="https://sudathi.com/cdn/shop/files/4307S129_5.jpg?v=1743227980&width=750"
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
                                        <div className='text-[12px] md:text-[18px]'>Yellow Silk Woven Banar...</div>
                                        <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹3,466</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹1,099</span><span className='font-semibold text-[12px] md:text-[18px]'>-68%</span></div>
                                        <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                                    </div>
                                </div>
                                <div className='flex z-10 flex-col pb-1 rounded shadow  gap-2 cursor-pointer'>

                                    <div className="relative z-10 w-full md:h-[250px] lg:h-[300px] h-[200px] overflow-hidden group">
                                        <a href="/detailspage">
                                            <img
                                                className="absolute z-10 rounded inset-0 w-full h-full object-cover duration-300 opacity-100 group-hover:opacity-0"
                                                src="https://sudathi.com/cdn/shop/files/4299S311_1.jpg?v=1743227165&width=535"
                                                alt="First"
                                            />
                                            <img
                                                className="absolute rounded inset-0 w-full h-full object-cover duration-300 opacity-0 group-hover:opacity-100"
                                                src="https://sudathi.com/cdn/shop/files/4299S311_4.jpg?v=1743228523&width=750"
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
                                        <div className='text-[12px] md:text-[18px]'>White Linen Printed Saree...</div>
                                        <div className='flex gap-2 items-center'><span className='font-semibold line-through text-[12px] md:text-[18px] text-gray-600'>₹3,479</span><span className='font-semibold text-[14px] md:text-[22px] text-red-600'>₹1,099</span><span className='font-semibold text-[12px] md:text-[18px]'>-68%</span></div>
                                        <div className='text-[rgba(9,49,116,1)] flex items-center gap-1'>★★★★ <p className='text-[12px] text-black'>(1)</p></div>
                                    </div>
                                </div>
  */}

                            </div>
                        </div>
                    </div>
                </Container >
            </div >


            {/* cart Seaction */}
            <div className={`bg-[rgba(0,0,0,0.2)] z-40 w-full h-screen flex justify-end fixed top-0 duration-500 ${open == true ? "left-0" : "left-[100%]"}`}>
                <div className="bg-white lg:w-[40%] md:[75%] w-[100%] md:p-5 p-1 h-full">
                    <div className="flex justify-between  items-center my-3">
                        <div><strong>CART</strong></div><TiDelete className='cursor-pointer' size={25} onClick={() => setOpen(false)} />
                    </div>
                    <div className="py-4 border-b border-gray-400">You are eligible for free shipping.</div>
                    <div className="flex my-4 items-center gap-2 justify-between">
                        <img width={100} className='rounded' src="https://sudathi.com/cdn/shop/files/4310S262_1.jpg?v=1743227167&width=140" alt="" />
                        <div>
                            <span>Black Vichitra Silk Printed <br /> Saree</span>
                            <div className='py-4'>
                                <span className="border w-[50%] justify-evenly border-gray-400 flex items-center gap-2">
                                    <button>-</button>
                                    <span>1</span>
                                    <button>+</button>
                                </span>
                            </div>
                            <div className="flex  justify-between md:gap-8 gap-2">
                                <span className='text-[12px] md:text-[18px]'><strong>$ 599</strong></span>
                                <TiDelete size={25} className='cursor-pointer' onClick={() => (setOpen(false), setActive2(true))} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
