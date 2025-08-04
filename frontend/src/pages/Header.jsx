import React, { useState } from 'react'
import Container from './Container'
import { IoCartOutline, IoSearchSharp } from 'react-icons/io5'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaLongArrowAltLeft, FaLongArrowAltRight, FaUserTie, FaYoutube } from 'react-icons/fa'
import Searchbar from './Searchbar'
import TogleCart from './TogleCart'
import Carts from './Carts'
import { RiMenu2Fill } from 'react-icons/ri'
import { TiDelete } from 'react-icons/ti'
import { MdAdminPanelSettings } from "react-icons/md";


export default function Header() {
  const [active, setActive] = useState(false);
  const [active1, setActive1] = useState(false);
  const [active2, setActive2] = useState(false);
  const [open, setOpen] = useState(false);
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  return (
    <>
      {/* lg: device */}
      <div className="bg-white sticky py-6 top-0 left-0 z-40 lg:block hidden ">
        <Container>
          <div className="lg:w-[1150px] mx-auto w-full flex items-center justify-between ">
            <a href="/"><img width={100} src="https://www.techbro24.com/img/logo.png" alt="" /></a>
            <div className='flex items-center gap-7 uppercase font-semibold text-[14px]'>
              <span><a href="/saree">saree</a></span>
              <span><a href="/silksareesale"> silk saree sale</a></span>
              <span> <a href="/kurtaset">Kurti set</a></span>
              <span> <a href="/accerices">Accessories</a></span>
              <span className='text-orange-600'> <a href="/sudhatigold">Techbro24 Gold</a></span>
              <span> <a href="/sarktanksale">Shark Tank Sale</a></span>
              <button className=' uppercase border p-2 rounded border-gray-300'> <a href="/productcreate">Admin Panel</a></button>
            </div>
            <div className='flex items-center gap-3'>
              <IoSearchSharp className='cursor-pointer' onClick={() => setActive(true)} size={20} />
              <FaUserTie className='cursor-pointer' onClick={() => setActive1(true)} size={20} />
              <IoCartOutline className='cursor-pointer' onClick={() => setActive2(true)} size={20} />
            </div>
          </div>
        </Container>
      </div>
      {/* mobil k liya */}
      <div className="bg-white sticky top-0 left-0 z-40 lg:hidden block p-2 ">
        <Container>
          <div className="lg:w-[1150px] mx-auto w-full flex items-center justify-between ">
            <RiMenu2Fill onClick={() => setOpen(true)} size={25} />
            <a href="/"><img width={100} src="https://www.techbro24.com/img/logo.png" alt="" /></a>

            <div className='flex items-center gap-3'>
              <IoSearchSharp className='cursor-pointer' onClick={() => setActive(true)} size={25} />
              {/* <FaUserTie className='cursor-pointer' onClick={() => setActive1(true)} size={25} /> */}
              <IoCartOutline className='cursor-pointer' onClick={() => setActive2(true)} size={25} />
            </div>
          </div>
        </Container>
      </div>
      <div className={`flex flex-col z-40 gap-3 h-screen bg-[rgba(0,0,0,0.2)] fixed top-0  w-full uppercase font-semibold duration-500 text-[14px] ${open == true ? "left-0" : "left-[-100%]"}`}>

        <div className=" bg-white relative overflow-y-scroll space-y-5 w-[90%] h-full p-2">
          <div className='p-2 border-b border-gray-200'><a href="#"><TiDelete onClick={() => setOpen(false)} size={25} /></a></div>
          <div className='p-2 border-b  border-gray-200'>
            <div className='relative'>
              <div className='flex items-center justify-between'>
                <a href="/saree" >saree</a><FaLongArrowAltRight onClick={() => setOpen1(true)} />
              </div>
              <div className={`absolute top-0 duration-500 z-40 bg-white h-screen py-2 w-full ${open1 == true ? "left-0 opacity-100" : "opacity-0 left-[100%]"}`}>
                <div className='flex items-center gap-6'><FaLongArrowAltLeft onClick={() => setOpen1(false)} /> <div className='border-s p-1 border-gray-200'>Saree</div></div>
                <div className="border-t border-b border-gray-200 my-2 py-3 ">Ready to wear Sarees</div>
                <div className="border-t border-b border-gray-200 my-2 py-3 ">Summer Saress</div>
                <div className="border-t border-b border-gray-200 my-2 py-3 ">Party wear saress</div>
                <div className="border-t border-b border-gray-200 my-2 py-3 ">Kanjivaram Saress</div>
                <div className="border-t border-b border-gray-200 my-2 py-3 ">Daily wear sarees</div>
                <div className="border-t border-b border-gray-200 my-2 py-3 ">Paithani Saress</div>
              </div>
            </div>
          </div>
          <div className='p-2 border-b border-gray-200'><a href="/silksareesale"> silk saree sale</a></div>
          <div className='p-2 border-b border-gray-200'> <a href="/kurtaset">Kurti set</a></div>
          <div className='p-2 border-b border-gray-200'>
            <div className=''>
              <div className='flex items-center justify-between'>
                <a href="/accerices" >accerices</a><FaLongArrowAltRight onClick={() => setOpen2(true)} />
              </div>
              <div className={`absolute p-2 top-10 duration-500 bg-white h-screen py-2 w-full ${open2 == true ? "left-0 opacity-100" : "opacity-0 left-[100%]"}`}>
                <div className='flex items-center gap-6'><FaLongArrowAltLeft onClick={() => setOpen2(false)} /> <div className='border-s p-1 border-gray-200'>accerices</div></div>
                <div className="border-t border-b border-gray-200 my-2 py-3 ">shapewear</div>
                <div className="border-t border-b border-gray-200 my-2 py-3 ">blouse</div>
              </div>
            </div>
          </div>
          <div className='text-orange-600 border-b border-gray-200 p-2'> <a href="/sudhatigold">Sudathi Gold</a></div>
          <div className='p-2 border-b border-gray-200'> <a href="/sarktanksale">Shark Tank Sale</a></div>
          <div className="grid grid-cols-2">
            <div className="flex border p-2  z-50 justify-between w-full items-center">
              <div className='flex gap-2 items-center' onClick={() => setActive1(true)}><FaUserTie size={25} />LogIn</div>
            </div>
            <a href="/productcreate">
              <div className="flex border p-2  z-50 justify-between w-full items-center">
                <div className='flex gap-2 items-center' onClick={() => setOpen2(false)}><MdAdminPanelSettings size={25} />Admin Panel</div>
              </div>
            </a>
          </div>
          <div className='flex items-end h-[35%] pb-4 gap-2'>
            <div className='flex gap-2 items-center'>
              <FaFacebookF size={25} />
              <FaInstagram size={25} />
              <FaLinkedinIn size={25} />
              <FaYoutube size={25} />
            </div>
          </div>
        </div>
      </div>
      <div className={`bg-[rgba(0,0,0,0.4)] h-screen fixed top-10 z-40 left-0 w-full ${active == true ? "block" : "hidden"}`} ><Searchbar setActive={setActive} /></div>
      <div className={`bg-[rgba(0,0,0,0.4)] h-screen fixed top-0 z-40 left-0 w-full  flex justify-center items-center ${active1 == true ? "block" : "hidden"}`} ><TogleCart setActive1={setActive1} /></div>
      <div className={`bg-[rgba(0,0,0,0.2)] h-screen fixed top-10 z-40  w-full flex justify-end duration-500 ${active2 == true ? "left-0" : "left-[100%]"}`} ><Carts setActive2={setActive2} /></div>
    </>
  )
}
