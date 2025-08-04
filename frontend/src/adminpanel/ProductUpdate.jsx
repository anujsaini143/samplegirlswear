import React from 'react'
import Container from '../pages/Container'
import { useState } from 'react'
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router';
import axios from 'axios';
import Header from '../pages/Header';

export default function ProductUpdate() {
    const [title1, setTitle1] = useState('');
    const [price1, setPrice1] = useState('');
    const [oldprice1, setOldprice1] = useState('');
    const [desc1, setDesc1] = useState('');
    const [categorys, setCategory] = useState('');
    const [rating1, setRating1] = useState('');
    const [discount1, setDiscount1] = useState('');
    const [image1, setImage1] = useState(null);
    const [image21, setImage21] = useState(null);
    const navigate = useNavigate();
    const { id } = useParams()

    const handleSubmit = async (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append('title', title1)
        formData.append('price', price1)
        formData.append('oldprice', oldprice1)
        formData.append('desc', desc1)
        formData.append('category', categorys)
        formData.append('rating', rating1)
        formData.append('discount', discount1)
        formData.append('image', image1)
        formData.append('image2', image21) 
        try {
            const res = await axios.put(`http://localhost:5000/api/products/${id}`, formData)
            toast.success("Updated products !")
        } catch (err) {
            toast.error('Axios Error')
        }
    }
    return (
        <div className='w-full'>
            <Header />
            <Container>
                <div className="grid lg:grid-cols-4 md:grid-cols-3 gap-3 grid-cols-1">
                    <div className='bg-red-950 text-white p-5 font-bold text-lg'>
                        <div> Update Product</div>
                    </div>
                    <div className='lg:col-span-3 md:col-span-2'>
                        <div className="flex px-6 items-center justify-between">
                            <div> Update Product</div>
                            <a href="/productread">
                                <button className='p-2 border rounded cursor-pointer bg-gray-200'>Back to View</button>
                            </a>
                        </div>
                        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-4">

                            <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Title</label>
                                    <input type="text" name="title" value={title1} onChange={(e) => setTitle1(e.target.value)} className="w-full border p-2 rounded border-gray-300 outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Price</label>
                                    <input type="number" name="price" value={price1} onChange={(e) => setPrice1(e.target.value)} className="w-full border p-2 rounded border-gray-300 outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Old Price</label>
                                    <input type="number" name="oldprice" value={oldprice1} onChange={(e) => setOldprice1(e.target.value)} className="w-full border p-2 rounded border-gray-300 outline-none" />
                                </div>



                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Discount (%)</label>
                                    <input type="number" name="discount" value={discount1} onChange={(e) => setDiscount1(e.target.value)} className="w-full border p-2 rounded border-gray-300 outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Rating (1-5)</label>
                                    <input type="number" name="rating" value={rating1} onChange={(e) => setRating1(e.target.value)} step="0.1" max="5" min="0" className="w-full border p-2 rounded border-gray-300 outline-none" />
                                </div>


                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Category</label>
                                    <select
                                        name="category"
                                        value={categorys}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="w-full border p-2 rounded border-gray-300 outline-none"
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
                                    <textarea name="desc" rows="4" value={desc1} onChange={(e) => setDesc1(e.target.value)} className="w-full border p-2 rounded border-gray-300 outline-none resize-none"></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Image 1</label>
                                    <input type="file" name="image" onChange={(e) => setImage1(e.target.files[0])} accept="image/*" className="w-full p-2 border rounded border-gray-300" />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Image 2</label>
                                    <input type="file" name="image2" onChange={(e) => setImage21(e.target.files[0])} accept="image/*" className="w-full p-2 border rounded border-gray-300" />
                                </div>
                            </div>
                            <button onClick={() => navigate("/productread")}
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
