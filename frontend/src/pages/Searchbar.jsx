import React from 'react'
import { IoSearchSharp } from 'react-icons/io5'
import { TiDelete } from 'react-icons/ti'

export default function Searchbar({ setActive }) {
    return (
        <div className=' w-full bg-white py-5 flex justify-center'>
            <div className="w-[90%] items-center text-[20px] rounded flex bg-gray-200  justify-center">
                <IoSearchSharp />
                <input type="text" placeholder='Search' className='w-[90%] outline-none  rounded  p-3 ' />
                <TiDelete className='cursor-pointer' onClick={() => setActive(false)} />
            </div>
        </div>
    )
}
