import React from 'react'
import { TiDelete } from 'react-icons/ti'

export default function Carts({ setActive2 }) {
    return (
        <div className='lg:w-[35%] w-[80%]  z-30 p-4 bg-white'>
            <div className="flex justify-between items-center border-b border-gray-200 py-2">
                <h1 className='font-semibold'>CART</h1>
                <TiDelete onClick={() => setActive2(false)} className='cursor-pointer' size={25} />
            </div>
            <h1 className='font-semibold md:text-[24px] text-center mt-5'>Your cart is currently empty</h1>
            <div className="my-4 uppercase flex flex-col gap-3 font-semibold text-center w-[70%] mx-auto">
                <a href="/silksareesale">
                    <div className="p-3 text-[12px] border border-gray-200 ">
                        Silk Saree Sale
                    </div>
                </a>
                <a href="/kurtaset">
                    <div className="p-3 text-[12px] border border-gray-200 ">
                        Kurta Set
                    </div>
                </a>
                <a href="/accerices">
                    <div className="p-3 text-[12px] border border-gray-200 ">
                        accerices
                    </div>
                </a>
                <a href="/saree">
                    <div className="p-3 text-[12px] border border-gray-200 ">
                        saree
                    </div>
                </a>
                <a href="sudhatigold">
                    <div className="p-3 text-[12px] border border-gray-200 ">
                        sudhati gold
                    </div>
                </a>
            </div>
        </div>
    )
}
