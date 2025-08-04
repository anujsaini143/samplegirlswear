import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { IoLogoWhatsapp } from 'react-icons/io5'
import { TiDelete } from 'react-icons/ti'
import { toast } from 'react-toastify'

export default function TogleCart({ setActive1 }) {
    const [user, setUser] = useState('')
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.post(`http://localhost:5000/api/user`, { mobile: user })
            toast.success("Login Successfully!")
            setUser('')
        } catch (err) {
            toast.error("axios failed")
        }
    }
    return (
        <>
            <div className='flex gap-1'>
                <div className='lg:w-[800px] flex md:gap-3 gap-4 flex-col relative md:flex-row justify-evenly items-center  p-4 rounded bg-[rgba(9,49,116,1)] mx-auto w-full'>
                    <div>
                        <div className='text-white'>
                            <TiDelete size={25} onClick={() => setActive1(false)} className='cursor-pointer absolute top-2 left-[90%] flex md:hidden text-white' />
                            <h1 className='font-semibold text-[40px]' style={{ fontFamily: 'Times New Roman, Times, serif' }}>TechBro24</h1>
                            <h1 className='font-semibold lg:text-[22px]'>Login now to avail best offers! </h1>
                        </div>
                    </div>
                    <div className='bg-white rounded'>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-3 p-10 items-center">
                            <h1 className='font-semibold text-[20px]'> Login Now!</h1>
                            <input type="mobile" value={user} onChange={(e) => setUser(e.target.value)} placeholder='Enter Mobil Number' className='p-2 w-full outline-none border border-gray-300 rounded' />
                            <div className='flex items-center gap-2'>
                                <input type="checkbox" /><span className='text-[12px]'>Notify Me With Offers & Updates</span>
                            </div>
                            <div className='md:flex hidden items-center justify-center gap-2 p-2 rounded border border-green-500  w-full'>
                                <IoLogoWhatsapp className='text-green-700' />
                                <span className=''>Notify Me With Offers & Updates</span>
                            </div>
                            <button type='submit' onClick={()=>setActive1(false)} className='flex items-center bg-black justify-center gap-2 p-2 rounded w-full text-white'>Submit</button>
                            <div className='text-[12px] text-center'>I accept that I have read & understood your <br /> Privacy Policy and T&Cs. </div>
                        </form>
                    </div>
                </div>
                <TiDelete size={25} onClick={() => setActive1(false)} className='cursor-pointer md:flex hidden text-white' />
            </div>
        </>
    )
}
