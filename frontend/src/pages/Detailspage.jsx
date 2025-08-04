import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Header from './Header';

export default function Detailspage() {
    const [products, setProducts] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProducts(res.data);
            } catch (err) {
                console.error("axios error", err);
            }
        };
        fetchProduct();
    }, [id]);

    if (!products) return <div className="text-center py-20 text-xl font-semibold text-gray-600">Loading Product...</div>;

    return (
        <>
            <Header />
            <div className=" max-w-6xl mx-auto mt-4">
                <div className="grid md:grid-cols-2 gap-10 items-start bg-white  rounded-xl">
                   
                    <div className="rounded-lg overflow-hidden">
                        <img
                            src={`http://localhost:5000/uploads/${products.image}`}
                            alt={products.title}
                            className="w-full h-auto object-cover hover:scale-105 transition duration-300"
                        />
                    </div>
 
                    <div className="space-y-4 p-6">
                        <h1 className="text-3xl font-bold line-clamp-1 text-gray-800">{products.title}</h1>

                        <div className="flex items-center space-x-4">
                            <span className="text-gray-400 line-through text-lg">₹{products.oldprice}</span>
                            <span className="text-red-600 text-2xl font-semibold">₹{products.price}</span>
                            <span className="bg-red-100 text-red-700 text-sm px-2 py-1 rounded-full">
                                {products.discount}% OFF
                            </span>
                        </div>

                        <div className="flex items-center space-x-2 text-yellow-500 text-lg">
                            {"★".repeat(Math.floor(products.rating || 0))}
                            {"☆".repeat(5 - Math.floor(products.rating || 0))}
                            <span className="text-gray-600 text-sm ml-2">({products.rating} rating)</span>
                        </div>

                        <p className="text-gray-700 leading-relaxed">{products.desc}</p>

                        <a href="/addtocart">
                            <button className="mt-4 bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-lg font-semibold shadow-lg">
                                ADD TO CART
                            </button>
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}
