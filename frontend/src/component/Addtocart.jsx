import React, { useState } from 'react'
import { TiDelete } from 'react-icons/ti'

export default function Addtocart() {
    const [count, setCount] = useState(false);
    const decres = () => {
        if (count >= 1) {
            setCount(open - 1)
        }
    }
    return (
        <>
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
                                <button onClick={decres}>-</button>
                                <span>{count}</span>
                                <button onClick={() => setCount(count + 1)}>+</button>
                            </span>
                        </div>
                        <div className="flex  justify-between md:gap-8 gap-2">
                            <span className='text-[12px] md:text-[18px]'><strong>Total $ {count * 599}</strong></span>
                            <TiDelete size={25} className='cursor-pointer' onClick={() => (setOpen(false), setActive2(true))} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
