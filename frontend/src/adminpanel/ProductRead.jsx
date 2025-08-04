import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import Header from '../pages/Header'
import axios from 'axios'
import Container from '../pages/Container'
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'



export default function ProductRead() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [selectCategory, setSelectedCategory] = useState('')
    const { id } = useParams();
    useEffect(() => {
        const fetchProducs = async () => {
            try {
                const url = selectCategory ? `http://localhost:5000/api/products/?category=${selectCategory}` : `http://localhost:5000/api/products`
                const res = await axios.get(url)
                setProducts(res.data)
            } catch (err) {
                console.log("axios error", err.message)
            }
        }
        fetchProducs();
    }, [selectCategory])
    const handleDeleted = async (id) => {
        try {
            const res = await axios.delete(`http://localhost:5000/api/products/${id}`)
            toast.success("Product Deleted")
        } catch (err) {
            toast.error("axios error")
        }
    }
    return (
        <>
            <Header />
            <Container>
                <div className="p-6 bg-gray-50 min-h-screen">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold mb-6 text-red-900">All Products</h2>
                        <a href="/productcreate">
                            <button className='p-2 border rounded cursor-pointer bg-gray-200'>Back to View</button>
                        </a>
                    </div>

                    <select
                        value={selectCategory}
                        className="p-2 mb-6 outline-none border rounded border-gray-300 cursor-pointer bg-white shadow-sm"
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        <option value="Saree">Saree</option>
                        <option value="SilkSaree">SilkSaree</option>
                        <option value="Kurti">Kurti</option>
                        <option value="Accessories">Accessories</option>
                        <option value="SharkTankSale">SharkTankSale</option>
                    </select>

                    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {products.map((prod) => (
                            <div key={prod._id} className="bg-white shadow rounded overflow-hidden hover:shadow-lg transition">
                                <img
                                    src={`http://localhost:5000/uploads/${prod.image}`}
                                    alt={prod.title}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-4">
                                    <h3 className="text-lg font-semibold text-gray-800">{prod.title}</h3>
                                    <p className="text-sm text-gray-600 mb-2">{prod.desc}</p>
                                    <span className="text-xs text-white bg-red-800 px-2 py-1 rounded-full">{prod.category}</span>

                                    <div className="flex items-center gap-4 mt-3">
                                        <div className="text-green-700 font-bold text-lg">₹{prod.price}</div>
                                        <div className="text-gray-500 line-through text-sm">₹{prod.oldprice}</div>
                                        <div className="text-sm text-green-600">{prod.discount}% OFF</div>
                                    </div>
                                    <div className="mt-2 text-yellow-500">★ ★ ★ ☆ ☆ {prod.rating}</div>
                                </div>
                                <div className="my-2 p-3 flex items-center gap-3">
                                    <button onClick={() => navigate(`/edit/${prod._id}`)} className='p-2 bg-blue-500 text-white cursor-pointer rounded'>Update</button>
                                    <button onClick={() => handleDeleted(prod._id)} className='p-2 bg-blue-500 text-white cursor-pointer rounded'>Delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </Container>
        </>
    )
}
