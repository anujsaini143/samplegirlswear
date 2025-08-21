import React from 'react'
import Header from '../pages/Header'

export default function AllpaneRoute() {
    return (
        <div>
            <Header />
            <div>
                <div className="flex items-center gap-5 p-6">
                    <a href="/homecreate"><button className='p-2 bg-blue-600 text-white rounded cursor-pointer'>Home Banner images Panel</button></a>
                   <a href="/productcreate"> <button className='p-2 bg-blue-600 text-white rounded cursor-pointer'>Product Admin Panel</button></a>
                </div>
            </div>
        </div>
    )
}
