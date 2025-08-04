import React, { useState } from 'react'
import { FaCaretDown, FaLongArrowAltLeft, FaLongArrowAltRight } from 'react-icons/fa'
import { IoFilter } from 'react-icons/io5'
import { TiDelete } from 'react-icons/ti'

export default function SmallSidebar() {
  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(false);
  const toggles = (val) => {
    setActive(val)
  }
  return (
    <>
      <div className='w-full  p-3 text-center'>
        <button onClick={() => setOpen(true)} className='bg-[rgba(9,49,116,1)] cursor-pointer p-1 text-white w-full flex items-center justify-center gap-1'><IoFilter />FILTER</button>
      </div>
      <div className={`bg-[rgba(0,0,0,0.2)] z-50 fixed flex justify-end top-0 duration-300 w-full h-screen ${open == true ? "left-0" : "left-[100%]"}`}>
        <div className="bg-white w-[90%]  h-screen">
          <div className="flex justify-between items-center p-4  border-b border-gray-300">
            <div></div>
            <div><h1><strong>Filter and sort</strong></h1><span className='text-center'>606 products</span></div>
            <TiDelete onClick={() => setOpen(false)} size={30} className='animate-spin' />
          </div>
          <div className='w-full'>
            <div className="flex justify-between items-center p-4  border-b border-gray-300">
              <div><h1 className='text-[22px]'>Category</h1></div>
              <FaLongArrowAltRight onClick={() => toggles(active == "one" ? "" : "one")} size={20} />
            </div>
            <div>
              <div className={`fixed top-10 w-full mt-6 flex duration-300 justify-end h-screen transaction-all overflow-hidden z-50 ${active == "one" ? "left-0" : "left-[100%]"}`}>
                <div className='bg-white w-[90%] h-screen'>
                  <div className="flex gap-5 items-center p-4  border-b border-gray-300">
                    <FaLongArrowAltLeft onClick={() => toggles(active == "one" ? "" : "one")} size={20} />
                    <div className='border-s ps-3 border-gray-400'><h1 className='text-[22px]'>Category</h1></div>
                  </div>
                  <div className="px-3 py-1">
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Ready to wear saree</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Ready to wear sarees With Pocket</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Saress</div>
                    </div>
                    <div className="grid grid-cols-3 p-4">
                      <button className='col-span-2 py-2 text-center text-white bg-[rgba(9,49,116,1)]'>Apply</button>
                      <button onClick={() => toggles(active == "one" ? "" : "one")}>Clear</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='w-full'>
            <div className="flex justify-between items-center p-4  border-b border-gray-300">
              <div><h1 className='text-[22px]'>Price</h1></div>
              <FaLongArrowAltRight onClick={() => toggles(active == "two" ? "" : "two")} size={20} />
            </div>
            <div>
              <div className={`fixed top-10 w-full mt-6 flex duration-300 justify-end h-screen transaction-all overflow-hidden z-50 ${active == "two" ? "left-0" : "left-[100%]"}`}>
                <div className='bg-white w-[90%] h-screen'>
                  <div className="flex gap-5 items-center p-4  border-b border-gray-300">
                    <FaLongArrowAltLeft onClick={() => toggles(active == "two" ? "" : "two")} size={20} />
                    <div className='border-s ps-3 border-gray-400'><h1 className='text-[22px]'>Price</h1></div>
                  </div>
                  <div className="px-3 py-1">
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <div>From</div>
                      <div>$ 0</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <div>To</div>
                      <div>$ 2999</div>
                    </div>
                    <div className="grid grid-cols-3 p-4">
                      <button className='col-span-2 py-2 text-center text-white bg-[rgba(9,49,116,1)]'>Apply</button>
                      <button onClick={() => toggles(active == "two" ? "" : "two")}>Clear</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='w-full'>
            <div className="flex justify-between items-center p-4  border-b border-gray-300">
              <div><h1 className='text-[22px]'>Color</h1></div>
              <FaLongArrowAltRight onClick={() => toggles(active == "three" ? "" : "three")} size={20} />
            </div>
            <div>
              <div className={`fixed top-10 w-full mt-6 flex duration-300 justify-end h-screen transaction-all overflow-hidden z-50 ${active == "three" ? "left-0" : "left-[100%]"}`}>
                <div className='bg-white w-[90%] h-screen'>
                  <div className="flex gap-5 items-center p-4  border-b border-gray-300">
                    <FaLongArrowAltLeft onClick={() => toggles(active == "three" ? "" : "three")} size={20} />
                    <div className='border-s ps-3 border-gray-400'><h1 className='text-[22px]'>Color</h1></div>
                  </div>
                  <div className="px-3 py-1">
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <div className='bg-red-600 px-5 py-2 rounded-full'></div>
                      <div>Red</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <div className='bg-green-600 px-5 py-2 rounded-full'></div>
                      <div>Green</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <div className='bg-blue-600 px-5 py-2 rounded-full'></div>
                      <div>Blue</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <div className='bg-gray-600 px-5 py-2 rounded-full'></div>
                      <div>Gray</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <div className='bg-black px-5 py-2 rounded-full'></div>
                      <div>Black</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <div className='bg-yellow-500 px-5 py-2 rounded-full'></div>
                      <div>Yellow</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <div className='bg-purple-500 px-5 py-2 rounded-full'></div>
                      <div>Purple</div>
                    </div>
                    <div className="grid grid-cols-3 p-4">
                      <button className='col-span-2 py-2 text-center text-white bg-[rgba(9,49,116,1)]'>Apply</button>
                      <button onClick={() => toggles(active == "three" ? "" : "three")}>Clear</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='w-full'>
            <div className="flex justify-between items-center p-4  border-b border-gray-300">
              <div><h1 className='text-[22px]'>Type</h1></div>
              <FaLongArrowAltRight onClick={() => toggles(active == "four" ? "" : "four")} size={20} />
            </div>
            <div>
              <div className={`fixed top-10 w-full mt-6 flex duration-300 justify-end h-screen transaction-all overflow-hidden z-50 ${active == "four" ? "left-0" : "left-[100%]"}`}>
                <div className='bg-white w-[90%] h-screen'>
                  <div className="flex gap-5 items-center p-4  border-b border-gray-300">
                    <FaLongArrowAltLeft onClick={() => toggles(active == "four" ? "" : "four")} size={20} />
                    <div className='border-s ps-3 border-gray-400'><h1 className='text-[22px]'>Type</h1></div>
                  </div>
                  <div className="px-3 py-1">
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Banarasi</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Bandhani</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Embellished</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Embridery</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Floral Printed</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Handloom</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Kalamkari</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Kanjivaram</div>
                    </div>
                    <div className="grid grid-cols-3 p-4">
                      <button className='col-span-2 py-2 text-center text-white bg-[rgba(9,49,116,1)]'>Apply</button>
                      <button onClick={() => toggles(active == "four" ? "" : "four")}>Clear</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='w-full'>
            <div className="flex justify-between items-center p-4  border-b border-gray-300">
              <div><h1 className='text-[22px]'>Fabrics</h1></div>
              <FaLongArrowAltRight onClick={() => toggles(active == "five" ? "" : "five")} size={20} />
            </div>
            <div>
              <div className={`fixed top-10 w-full mt-6 flex duration-300 justify-end h-screen transaction-all overflow-hidden z-50 ${active == "five" ? "left-0" : "left-[100%]"}`}>
                <div className='bg-white w-[90%] h-screen'>
                  <div className="flex gap-5 items-center p-4  border-b border-gray-300">
                    <FaLongArrowAltLeft onClick={() => toggles(active == "five" ? "" : "five")} size={20} />
                    <div className='border-s ps-3 border-gray-400'><h1 className='text-[22px]'>Fabrics</h1></div>
                  </div>
                  <div className="px-3 py-1">
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Chiffon</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Chinnon</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Cotton</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Cotton Blend</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Cotton Linen</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Dobby Silk</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Dola Silk</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Georgette</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Linen</div>
                    </div>
                    <div className="grid grid-cols-3 p-4">
                      <button className='col-span-2 py-2 text-center text-white bg-[rgba(9,49,116,1)]'>Apply</button>
                      <button onClick={() => toggles(active == "five" ? "" : "five")} >Clear</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='w-full'>
            <div className="flex justify-between items-center p-4  border-b border-gray-300">
              <div><h1 className='text-[22px]'>Work</h1></div>
              <FaLongArrowAltRight onClick={() => toggles(active == "six" ? "" : "six")} size={20} />
            </div>
            <div>
              <div className={`fixed top-10 w-full mt-6 flex duration-300 justify-end h-screen transaction-all overflow-hidden z-50 ${active == "six" ? "left-0" : "left-[100%]"}`}>
                <div className='bg-white w-[90%] h-screen'>
                  <div className="flex gap-5 items-center p-4  border-b border-gray-300">
                    <FaLongArrowAltLeft onClick={() => toggles(active == "six" ? "" : "six")} size={20} />
                    <div className='border-s ps-3 border-gray-400'><h1 className='text-[22px]'>Work</h1></div>
                  </div>
                  <div className="px-3 py-1">
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Embroidery</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Ikkat</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Jacquard</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Lace</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Mirror Work</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Plain</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Printed</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Sequence</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Stone Work</div>
                    </div>
                    <div className="grid grid-cols-3 p-4">
                      <button className='col-span-2 py-2 text-center text-white bg-[rgba(9,49,116,1)]'>Apply</button>
                      <button onClick={() => toggles(active == "six" ? "" : "six")}>Clear</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='w-full'>
            <div className="flex justify-between items-center p-4  border-b border-gray-300">
              <div><h1 className='text-[22px]'>Availabilty</h1></div>
              <FaLongArrowAltRight onClick={() => toggles(active == "seven" ? "" : "seven")} size={20} />
            </div>
            <div>
              <div className={`fixed top-10 w-full mt-6 flex duration-300 justify-end h-screen transaction-all overflow-hidden z-50 ${active == "seven" ? "left-0" : "left-[100%]"}`}>
                <div className='bg-white w-[90%] h-screen'>
                  <div className="flex gap-5 items-center p-4  border-b border-gray-300">
                    <FaLongArrowAltLeft onClick={() => toggles(active == "seven" ? "" : "seven")} size={20} />
                    <div className='border-s ps-3 border-gray-400'><h1 className='text-[22px]'>Availabilty</h1></div>
                  </div>
                  <div className="px-3 py-1">
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>In Stock</div>
                    </div>
                    <div className="flex gap-3 py-3 text-[20px] items-center border-b border-gray-400">
                      <input type="checkbox" />
                      <div>Out of Stock</div>
                    </div>

                    <div className="grid grid-cols-3 p-4">
                      <button className='col-span-2 py-2 text-center text-white bg-[rgba(9,49,116,1)]'>Apply</button>
                      <button onClick={() => toggles(active == "seven" ? "" : "seven")}>Clear</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center p-4  border-b border-gray-300">
              <div><h1 className='text-[22px]'>Sort by</h1></div>
              <p>
                <select className='outline-none'>
                  <option>Featured</option>
                  <option>Best Selling</option>
                  <option>Alphabetically, A-Z</option>
                  <option>Alphabetically, Z-A</option>
                  <option>Price Low to High</option>
                  <option>Price  High to Low</option>
                  <option>Date Old to new</option>
                  <option>Date New to old</option>
                </select>
              </p> 
            </div>
          </div>
          <div className="grid grid-cols-3 p-4">
            <button className='col-span-2 py-2 text-center text-white bg-[rgba(9,49,116,1)]'>Apply</button>
            <button onClick={() => setOpen(false)}>Clear</button>
          </div>
        </div>
      </div>
    </>
  )
}
