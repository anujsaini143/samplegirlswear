import React from 'react'
import Container from '../pages/Container'
import Header from '../pages/Header'
import { useState } from 'react'
import { useEffect } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';


export default function ProductCreate() {
    const [title1, setTitle1] = useState('')
    const [price1, setPrice1] = useState('')
    const [oldprice1, setOldprice1] = useState('')
    const [discount1, setDiscount1] = useState('')
    const [rating1, setRating1] = useState('')
    const [desc1, setDesc1] = useState('')
    const [image1, setImage1] = useState(null)
    const [image21, setImage21] = useState(null)
    const [categorys, setCategory] = useState('')
    const handleSubmit = async (e) => {

        e.preventDefault()
        const formData = new FormData();
        formData.append('title', title1)
        formData.append('price', price1)
        formData.append('oldprice', oldprice1)
        formData.append('discount', discount1)
        formData.append('rating', rating1)
        formData.append('desc', desc1)
        formData.append('image', image1)
        formData.append('image2', image21)
        formData.append('category', categorys)
        try {
            const res = await axios.post(`http://localhost:5000/api/products`, formData)
            toast.success("Product Create !")
            // console.log("api", res.data)
            setTitle1('')
            setPrice1('')
            setOldprice1('')
            setDiscount1('')
            setRating1('')
            setDesc1('')
            setImage1('')
            setImage21('')
            setCategory('')
        } catch (err) {
            toast.error("axios Failed")
        }
    }
    return (
        <div className='w-full'>
            <Header />
            <Container>
                <div className="grid lg:grid-cols-4 md:grid-cols-3 gap-3 grid-cols-1">
                    <div className='bg-red-950 text-white p-5 font-bold text-lg'>
                        <div>Add Category Wise Products</div>
                        <a href="/productread">
                            <button className=' border my-4 p-2 hover:bg-white hover:text-black cursor-pointer duration-500 text-white rounded'>Click Update Product</button>
                        </a>
                    </div>
                    <div className='lg:col-span-3 md:col-span-2'>
                        <div className="flex items-center justify-end px-5">
                            <a href="/allpaneroute"><button className='p-2 bg-gray-400 rounded text-white cursor-pointer'>View To Back</button></a>
                        </div>
                        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-4">

                            <div className="grid md:grid-cols-2 grid-cols-1  gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Title</label>
                                    <input type="text" name="title" value={title1} onChange={(e) => setTitle1(e.target.value)} className="w-full border outline-none border-gray-300 p-2 rounded" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Price</label>
                                    <input type="text" name="price" value={price1} onChange={(e) => setPrice1(e.target.value)} className="w-full border outline-none border-gray-300 p-2 rounded" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Old Price</label>
                                    <input type="text" name="oldprice" value={oldprice1} onChange={(e) => setOldprice1(e.target.value)} className="w-full border outline-none border-gray-300 p-2 rounded" />
                                </div>



                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Discount (%)</label>
                                    <input type="number" name="discount" value={discount1} onChange={(e) => setDiscount1(e.target.value)} className="w-full border outline-none border-gray-300 p-2 rounded" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Rating (1-5)</label>
                                    <input type="number" name="rating" value={rating1} onChange={(e) => setRating1(e.target.value)} step="0.1" max="5" min="0" className="w-full border outline-none border-gray-300 p-2 rounded" />
                                </div>


                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Category</label>
                                    <select
                                        name="category"
                                        value={categorys}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="w-full border outline-none border-gray-300 p-2 rounded"
                                        required
                                    >
                                        <option value="" disabled>
                                            -- Select Category --
                                        </option>
                                        <option value="Saree">Saree</option>
                                        <option value="SilkSaree">SilkSaree</option>
                                        <option value="Kurti">Kurti</option>
                                        <option value="Accessories">Accessories</option>
                                        <option value="SharkTankSale">SharkTankSale</option>
                                    </select>
                                </div>


                                <div className='md:col-span-2'>
                                    <label className="block text-sm font-medium text-gray-700">Description</label>
                                    <textarea name="desc" rows="4" value={desc1} onChange={(e) => setDesc1(e.target.value)} className="w-full border outline-none border-gray-300 p-2 rounded resize-none"></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Image 1</label>
                                    <input type="file" name="image" onChange={(e) => setImage1(e.target.files[0])} accept="image/*" className="w-full border p-2 rounded border-gray-300" />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Image 2</label>
                                    <input type="file" name="image2" onChange={(e) => setImage21(e.target.files[0])} accept="image/*" className="w-full border p-2 rounded border-gray-300" />
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="bg-red-800 cursor-pointer text-white py-2 px-6 rounded hover:bg-red-700 transition"
                            >
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            </Container>
        </div>
    )
}
