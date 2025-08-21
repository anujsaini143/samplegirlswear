import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Header from './Header';

export default function Detailspage() {
    const [products, setProducts] = useState(null);
    const [open, setOpen] = useState("");
    const { id } = useParams();
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProducts(res.data);
                setOpen(`http://localhost:5000/uploads/${res.data.image}`);
            } catch (err) {
                console.error("axios error", err);
            }
        };
        fetchProduct();
    }, [id]);

    if (!products) return <div className="text-center py-20 text-xl font-semibold text-gray-600">Loading Product...</div>;
    const images = [
        `http://localhost:5000/uploads/${products.image2}`,
        `http://localhost:5000/uploads/${products.image}`,
        `http://localhost:5000/uploads/${products.image2}`,
        `http://localhost:5000/uploads/${products.image}`
    ]
    return (
        <>
            <Header />
            <div className="max-w-7xl mx-auto md:px-4 mt-6">
                <div className="grid md:grid-cols-2 gap-3 bg-white md:p-6 rounded">
                    <div className="space-y-4">
                        <img src={open} alt={products.title} className=" rounded object-cover "
                        />
                        <div className='flex items-center gap-2 overflow-x-auto'>
                            {images.map((image, index) => (
                                <img key={index} src={image} alt={`Product Image ${index + 1}`}
                                    className={`w-20 cursor-pointer rounded`}
                                    onClick={() => setOpen(image)}
                                />
                            ))
                            }
                        </div>
                    </div>

                    <div className="space-y-4 p-4 md:p-0">
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{products.title}</h1>

                        <div className="flex items-center space-x-2">
                            <span className="bg-green-600 text-white text-sm px-2 rounded">4.4★</span>
                            <span className="text-gray-600 text-sm">(5,646 Ratings & 699 Reviews)</span>
                            <span className="text-blue-500 font-semibold text-sm">Assured</span>
                        </div>

                        <h2 className="text-green-600 font-medium text-lg">Extra ₹4000 off</h2>

                        <div className="flex items-center space-x-4">
                            <span className="text-red-600 text-2xl font-bold">₹{products.price}</span>
                            <span className="line-through text-gray-500 text-lg">₹{products.oldprice}</span>
                            <span className="text-green-600 font-medium text-sm">{products.discount}% off</span>
                        </div>

                        <p className="text-sm text-gray-500">+ ₹69 Protect Promise Fee <span className="text-blue-500">Learn more</span></p>
                        <p className="text-sm text-gray-600">Secure delivery by <strong>8 Aug, Friday</strong></p>

                        <div className="border-t border-gray-200 pt-4 mt-4 space-y-2">
                            <h3 className="text-lg font-semibold">Available offers</h3>
                            <ul className="text-sm text-gray-700 space-y-1">
                                <li>🔖 Bank Offer: 5% cashback on Flipkart Axis Bank Credit Card up to ₹4,000</li>
                                <li>🔖 Bank Offer: 5% cashback on Axis Bank Flipkart Debit Card up to ₹750</li>
                                <li>🔖 Bank Offer: ₹30 Instant Cashback on BHIM UPI (Min ₹199)</li>
                                <li>🔖 Special Price: ₹4000 off (included)</li>
                            </ul>
                        </div>

                        <div className="border-t border-gray-200 pt-4 mt-4">
                            <h3 className="text-lg font-semibold text-gray-800 mb-2">Highlights</h3>
                            <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                                <li>India’s First with 7550 mAh Battery</li>
                                <li>22.5W Reverse Charging</li>
                                <li>Segment’s Most Powerful Phone</li>
                                <li>2.1Mn+ Antutu Score</li>
                                <li>Snapdragon 8s Gen4</li>
                                <li>Metal Middle Frame</li>
                                <li>Dual Glass Design</li>
                            </ul>
                        </div>

                        <div className="border-t border-gray-200 pt-4 mt-4 flex flex-col md:flex-row gap-4">
                            <button className="bg-orange-500 cursor-pointer hover:bg-orange-600 text-white py-3 px-6 rounded-md font-semibold w-full md:w-auto">ADD TO CART</button>
                            <button className="bg-red-600 cursor-pointer hover:bg-red-700 text-white py-3 px-6 rounded-md font-semibold w-full md:w-auto">BUY NOW</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
