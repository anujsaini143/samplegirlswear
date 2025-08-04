import React, { useState } from 'react'
import Container from './Container'
import { FaCaretDown, FaCaretUp, FaFacebookF, FaInstagram, FaLinkedinIn, FaLongArrowAltRight, FaYoutube } from 'react-icons/fa'

export default function Footer() {
  const [open, setOpen] = useState(null);
  const toggles = (val) => {
    setOpen(val);
  }
  return (
    <div className='bg-[rgba(9,49,116,1)] mt-5 '>
      <Container>
        <div className="grid md:grid-cols-4 grid-cols-1 gap-4 text-white p-3">
          {/* lg k liya */}
          <div className='md:col-span-3 hidden md:grid gap-4 grid-cols-4'>
            <div>
              <div className='uppercase  text-[10px] my-5'><strong className='tracking-widest '>popular searches</strong></div>
              <ul className='space-y-2'>
                <li className='text-yellow-600'>Sudathi Gold</li>
                <li>Silk Saree Sale</li>
                <li>Trending Kurta Sets</li>
                <li>Ready To Wear</li>
                <li>Sarees</li>
                <li>Wedding Sarees Sale</li>
                <li>Shark Tank Sale</li>
              </ul>
            </div>
            <div>
              <div className='uppercase  text-[10px] my-5'><strong className='tracking-widest '>Information</strong></div>
              <ul className='space-y-2'>
                <li>Blogs</li>
                <li>Reviews</li>
                <li>Search</li>
                <li>Login</li>
                <li>FAQs</li>
                <li>Create Account</li>
              </ul>
            </div>
            <div>
              <div className='uppercase  text-[10px] my-5'><strong className='tracking-widest '>CUSTOMER CARE</strong></div>
              <ul className='space-y-2'>
                <li>About Us</li>
                <li>Contact Us</li>
                <li>Return Policy</li>
                <li>Shipping Policy</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Track Order</li>
                <li>Place Return Request</li>
              </ul>
            </div>
            <div>
              <div className='uppercase  text-[10px] my-5'><strong className='tracking-widest '>Get in Touch</strong></div>
              <ul className='space-y-2'>
                <li className='text-[20px] font-semibold'>TECHBRO24</li>
                <li>Office No. 1, 2nd Floor, Akshay Complex, Hatwara Rd, near ESI Hospital, Laxmi Nagar, Jaipur, Rajasthan 302006</li>
                <li><strong>Working Hours:</strong></li>
                <li>Opening Hours: Mon - Sat : 9.30 am - 6.30 pm, Sunday Closed</li>
                <li><strong>Call Us: +917597722920</strong></li>
              </ul>
            </div>
          </div>
          {/* mobil k liya */}
          <div className='md:hidden block uppercase'>
            <div className="border-b ">
              <div onClick={() => toggles(open == "one" ? "" : "one")} className=' my-3'>
                <div className="flex items-center justify-between">
                  <div>Popular searches</div>
                  <span>{open == "one" ? <FaCaretDown /> : <FaCaretUp />}</span>
                </div>
              </div>
              <div className={`flex flex-col gap-2 transaction-all overflow-hidden duration-500 ${open == "one" ? "h-auto opacity-100" : "h-0 opacity-0"}`}>
                <span className='text-yellow-500'>Sudathi Gold</span>
                <span>Silk Saree Sale</span>
                <span>Trending Kurta Sets</span>
                <span>Readdy To Wear Sarees</span>
                <span>Wedding Saree Sale</span>
                <span>Shark Tank Sale</span>
              </div>
            </div>
            <div className="border-b ">
              <div onClick={() => toggles(open == "two" ? "" : "two")} className=' my-3'>
                <div className="flex items-center justify-between">
                  <div>Information</div>
                  <span>{open == "two" ? <FaCaretDown /> : <FaCaretUp />}</span>
                </div>
              </div>
              <div className={`flex flex-col gap-2 transaction-all overflow-hidden duration-500 ${open == "two" ? "h-auto opacity-100" : "h-0 opacity-0"}`}>
                <span>Blogs</span>
                <span>Reviews</span>
                <span>Search</span>
                <span>Login</span>
                <span>FAQs</span>
                <span>Create Account</span>
              </div>
            </div>
            <div className="border-b ">
              <div onClick={() => toggles(open == "three" ? "" : "three")} className=' my-3'>
                <div className="flex items-center justify-between">
                  <div>Customer care</div>
                  <span>{open == "three" ? <FaCaretDown /> : <FaCaretUp />}</span>
                </div>
              </div>
              <div className={`flex flex-col gap-2 transaction-all overflow-hidden duration-500 ${open == "three" ? "h-auto opacity-100" : "h-0 opacity-0"}`}>
                <span>About US</span>
                <span>Contact Us</span>
                <span>Return Policy</span>
                <span>Shipping Policy</span>
                <span>Privacy Policy</span>
                <span>Terms Of Service</span>
                <span>Track Order</span>
                <span>Place Return Request</span>
              </div>
            </div>
            <div className="border-b ">
              <div onClick={() => toggles(open == "four" ? "" : "four")} className=' my-3'>
                <div className="flex items-center justify-between">
                  <div>Gate In Touch</div>
                  <span>{open == "four" ? <FaCaretDown /> : <FaCaretUp />}</span>
                </div>
              </div>
              <div className={`flex flex-col gap-2 transaction-all overflow-hidden duration-500 ${open == "four" ? "h-auto opacity-100" : "h-0 opacity-0"}`}>
                <span><strong>TECHBRO24</strong></span>
                <span>Office No. 1, 2nd Floor, Akshay Complex, Hatwara Rd, near ESI Hospital, Laxmi Nagar, Jaipur, Rajasthan 30200</span>
                <span><strong>Working Hourse</strong></span>
                <span>Opening Hours: Mon - Sat : 9.30 am - 6.30 pm, Sunday Closed</span>
                <span><strong>Call Us: +917597722920</strong></span>
              </div>
            </div>
          </div>
          {/* seaction-2 */}
          <div>
            <div className='uppercase  text-[10px] my-5'><strong className='tracking-widest '>Subscribe our Newsletter</strong></div>
            <div className="space-y-2 w-full">
              <div className="flex items-center w-full"><input type="text" placeholder='Enter email here' className='border-b w-full border-white hover:border p-1 duration-300' /><FaLongArrowAltRight /></div>
              <span>Get Updates About Latest Offers</span>
              <div className="my-3 flex gap-3 justify-center">
                <FaFacebookF size={25} />
                <FaInstagram size={25} />
                <FaLinkedinIn size={25} />
                <FaYoutube size={25} />
              </div>
            </div>
          </div>
        </div>
        <div className='text-white md:text-start text-center text-[12px] py-5 px-2'>© 2025, TechBro24. All rights reserved.</div>
      </Container>
    </div>
  )
}
