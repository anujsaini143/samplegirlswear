import React, { useState } from 'react'
import { MdShoppingCart } from 'react-icons/md'
import { TiDelete } from 'react-icons/ti'
import Container from '../pages/Container'
import Header from '../pages/Header'

export default function SudathiGold({ setActive2 }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Header />
      <div className='w-full  mt-8 mb-3'>
        <img className='md:flex hidden' src="/images/banner2.png" alt="" />
        <img className='md:hidden flex' src="https://sudathi.com/cdn/shop/files/Sudathi_Gold_Mobile_Banner.jpg?v=1739793821&width=2000" alt="" />
      </div>
      <div>
        <img src="https://sudathi.com/cdn/shop/files/1_9d26d9ce-16a4-480c-8eb9-280e97f6121b.jpg?v=1736167486&width=2000" alt="" />
      </div>
      <Container>
        <div className="grid lg:grid-cols-4 px-4 my-4 grid-cols-2 gap-2">
          <div>
            <img src="https://sudathi.com/cdn/shop/files/image-3-compressed_5f83b3b0-bf24-4e73-b0c2-b7e2823bd10d.jpg?v=1736167196&width=750" alt="" />
          </div>
          <div>
            <img src="https://sudathi.com/cdn/shop/files/image-0-compressed_d713ca64-56fc-4c52-bf74-0ce4b8faa894.jpg?v=1736167196&width=750" alt="" />
          </div>
          <div className='hidden md:flex'>
            <img src="https://sudathi.com/cdn/shop/files/image-1-compressed_807f0b6d-368a-4498-8a73-769125c6da16.jpg?v=1736167196&width=750" alt="" />
          </div>
          <div className='hidden md:flex'>
            <img src="https://sudathi.com/cdn/shop/files/image-2-compressed_61171cd6-ef84-4674-ad59-a64b4b053cf4.jpg?v=1736167196&width=750" alt="" />
          </div>
        </div>
      </Container>
      <div>
        <img src="https://sudathi.com/cdn/shop/files/2_99950b15-a648-472b-98b5-ec8b01f8bbc4.jpg?v=1736169420&width=2000" alt="" />
      </div>
      <div className='w-full'>
        <img className='' src="//sudathi.com/cdn/shop/files/1736311945-7ea080e467c14071.jpg?v=1736311951&width=3840" alt="" />
        {/* <img className='md:hidden flex' src="https://sudathi.com/cdn/shop/files/Bestselling-Saree---mobile-banner-1-compressed.jpg?v=1743257371&width=2000" alt="" /> */}
      </div>
      <Container>
        <div className="my-3 px-3 grid lg:grid-cols-4 grid-cols-2 gap-3">
          <div className='shadow rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/image-8-compressed_a6e87bdc-8088-4119-8368-169b7535484d.jpg?v=1729692916&width=535" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div>Rama Blue Silk Woven Kanjivaram S...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600'>₹6,076</span><span className='font-semibold text-[22px] text-red-600'>₹1,899</span><span className='font-semibold'>-69%</span></div>
            </div>
          </div>
          <div className='shadow rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4090S355_1.jpg?v=1737032542&width=535" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div>Turmeric Yellow Silk Weaving Ban...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600'>₹7,425</span><span className='font-semibold text-[22px] text-red-600'>₹2,199</span><span className='font-semibold'>-70%</span></div>
            </div>
          </div>
          <div className='shadow rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/3832S136_1_011a8525-f326-4145-93bf-57d47c1fcc7f.jpg?v=1729512139&width=535" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] left-0 bg-[rgba(9,46,116,1)] p-1 text-white"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div>Turmeric Yellow Silk Woven Kanjiv...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600'>₹5,641</span><span className='font-semibold text-[22px] text-red-600'>₹1,849</span><span className='font-semibold'>-67%</span></div>
            </div>
          </div>
          <div className='shadow rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/4153S301_1.jpg?v=1736938286&width=535" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] left-0 bg-[rgba(9,46,116,1)] p-1 text-white"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div>Green Cotton Weaving Jamdani S...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600'>₹7,458</span><span className='font-semibold text-[22px] text-red-600'>₹1,999</span><span className='font-semibold'>-73%</span></div>
            </div>
          </div>
        </div>
        <h1 className=' text-center'><button className='bg-[rgba(9,49,116,1)] py-3 w-full md:w-[200px] px-5 text-white'>VIEW ALL</button></h1>
        <div>
          <img src="https://sudathi.com/cdn/shop/files/3_17bad4d0-615b-4520-8c27-ebc21812de5f.jpg?v=1736230131&width=2000" alt="" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          <div>
            <img src="https://sudathi.com/cdn/shop/files/7-compressed_29cbce78-d541-409d-803a-7d0d1863599e.jpg?v=1736233279&width=500" alt="" />
          </div>
          <div>
            <img src="https://sudathi.com/cdn/shop/files/8-compressed_795ef07d-948a-4aee-bc0f-182ba82405aa.jpg?v=1736233279&width=500" alt="" />
          </div>
          <div>
            <img src="https://sudathi.com/cdn/shop/files/9-compressed_8be5de69-5ed7-42ef-92cf-acee4b3f482b.jpg?v=1736233279&width=500" alt="" />
          </div>
          <div>
            <img src="https://sudathi.com/cdn/shop/files/10-compressed_3dbc61e0-395b-4b40-a4fc-c01c33ddaaf0.jpg?v=1736233279&width=500" alt="" />
          </div>
        </div>
      </Container>
      <div>
        <img src="https://sudathi.com/cdn/shop/files/4_faae7f4d-695e-463f-9dd0-b69fc865af61.jpg?v=1736233485&width=2000" alt="" />
      </div>
      <div className='w-full'>
        <img className='' src="//sudathi.com/cdn/shop/files/1736312176-75c8a92e1442581b.jpg?v=1736312181&width=3840" alt="" />
        {/* <img className='md:hidden flex' src="https://sudathi.com/cdn/shop/files/Bestselling-Saree---mobile-banner-1-compressed.jpg?v=1743257371&width=2000" alt="" /> */}
      </div>
      <Container>
        <div className="my-3 px-3 grid lg:grid-cols-4 grid-cols-2 gap-3">
          <div className='shadow rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/3086S145_1.jpg?v=1695817209&width=535" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div>Pista Green Woven Banarasi Organ..</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600'>₹4,564</span><span className='font-semibold text-[22px] text-red-600'>₹1,599</span><span className='font-semibold'>-65%</span></div>
            </div>
          </div>
          <div className='shadow rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/3879S101_1.jpg?v=1724483949&width=535" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div>White Cotton Woven Banarasi Saree...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600'>₹6,789</span><span className='font-semibold text-[22px] text-red-600'>₹2,349</span><span className='font-semibold'>-65%</span></div>
            </div>
          </div>
          <div className='shadow rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/3086S146_1.jpg?v=1695817216&width=535" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div>Yellow Woven Banarasi Organza...</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600'>₹4,564</span><span className='font-semibold text-[22px] text-red-600'>₹1,599</span><span className='font-semibold'>-65%</span></div>
            </div>
          </div>
          <div className='shadow rounded group '>
            <div className="relative duration-500 overflow-hidden">
              <img className='rounded hover:scale-105 duration-300' src="https://sudathi.com/cdn/shop/files/3744S115_1.jpg?v=1717582919&width=535" alt="" />
              <div className="absolute  p-2 duration-300 w-full md:flex justify-center hidden top-[100%] group-hover:top-[90%] rounded text-white left-0 bg-[rgba(9,49,166,1)]">
                <MdShoppingCart onClick={() => setOpen(true)} size={25} />
              </div>
              <div className="absolute md:hidden block top-[85%] text-white left-0 bg-[rgba(9,46,116,1)] p-1"><MdShoppingCart onClick={() => setOpen(true)} size={25} /></div>
            </div>
            <div className="p-2">
              <div>Green Kanjivaram Silk Woven Sare..</div>
              <div className='flex gap-2 items-center'><span className='font-semibold line-through text-gray-600'>₹4,455</span><span className='font-semibold text-[22px] text-red-600'>₹1,649</span><span className='font-semibold'>-63%</span></div>
            </div>
          </div>

        </div>
        <h1 className=' text-center'><button className='bg-[rgba(9,49,116,1)] py-3 w-full md:w-[200px] px-5 text-white'>VIEW ALL</button></h1>
      </Container>








      {/* cart Seaction */}
      <div className={`bg-[rgba(0,0,0,0.2)] z-50 w-full h-screen flex justify-end fixed top-0 duration-500 ${open == true ? "left-0" : "left-[100%]"}`}>
        <div className="bg-white lg:w-[40%] md:[75%] w-[100%] p-5 h-full">
          <div className="flex justify-between items-center my-3">
            <div><strong>CART</strong></div><TiDelete className='cursor-pointer' size={25} onClick={() => setOpen(false)} />
          </div>
          <div className="py-4 border-b border-gray-400">You are eligible for free shipping.</div>
          <div className="flex my-4 items-center justify-between">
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
            </div>
            <div className="flex flex-col justify-between gap-8 items-end">
              <span><strong>$ 599</strong></span>
              <TiDelete size={25} className='cursor-pointer' onClick={() => (setOpen(false), setActive2(true))} />
            </div>
          </div>
        </div>
      </div>

    </>
  )
}
