import React from 'react';
import Header from '../pages/Header';
import { useState } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';

export default function HomeCreate() {
    const [topbanner, setTopbanner] = useState(null);
    const [topCategoriesimages, setTopCategoriesimages] = useState(null);
    const [sareesOfIndiabanner, setSareesOfIndiabanner] = useState(null);
    const [theSareeStoreimages, setTheSareeStoreimages] = useState(null);
    const [bestsellingSareesbanner, setBestsellingSareesbanner] = useState(null);
    const [asSeenOnSharkTankvideo, setAsSeenOnSharkTankvideo] = useState(null);
    const [shopByOccasionsimages, setShopByOccasionsimages] = useState(null);
    const [ethnicStorebanner, setEthnicStorebanner] = useState(null);
    const [trendingNowbanner, setTrendingNowbanner] = useState(null);
    const [category1, setCategory1] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('category1', category1)
        if (topbanner) {
            formData.append('topbanner', topbanner)
        }
        if (topCategoriesimages) {
            formData.append('TopCategoriesimages', topCategoriesimages)
        }
        if (sareesOfIndiabanner) {
            formData.append('SareesOfIndiabanner', sareesOfIndiabanner)
        }
        if (theSareeStoreimages) {
            formData.append('TheSareeStoreimages', theSareeStoreimages)
        }
        if (bestsellingSareesbanner) {
            formData.append('BestsellingSareesbanner', bestsellingSareesbanner)
        }
        if (asSeenOnSharkTankvideo) {
            formData.append('AsSeenOnSharkTankvideo', asSeenOnSharkTankvideo)
        }
        if (shopByOccasionsimages) {
            formData.append('ShopByOccasionsimages', shopByOccasionsimages)
        }
        if (ethnicStorebanner) {
            formData.append('EthnicStorebanner', ethnicStorebanner)
        }
        if (trendingNowbanner) {
            formData.append('TrendingNowbanner', trendingNowbanner)
        }

        try {
            const res = await axios.post(`http://localhost:5000/api/home`, formData);
            toast.success("Home pages Banner success")
        } catch (err) {
            console.log("err", err.message)
            toast.error("axios error")
        }
    }
    return (
        <div>
            <Header />
            <div className="grid lg:grid-cols-5 md:grid-cols-4 grid-cols-1 gap-3">

                <div className="h-screen bg-blue-600 text-white p-5">
                    <div className="font-semibold text-xl">Home Banner Images</div>
                </div>

                <div className="lg:col-span-4 md:col-span-3">
                    <div className="flex items-center justify-between px-5 py-4">
                        <h2 className="text-lg font-semibold">Upload Banners</h2>
                        <div className="flex items-center gap-3">
                            <a href="/allpaneroute">
                                <button className="p-2 cursor-pointer rounded bg-gray-400 text-white">Back To View</button>
                            </a>
                            <a href="/homeread">
                                <button className="p-2 cursor-pointer rounded bg-gray-400 text-white">Update</button>
                            </a>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4 px-5 grid md:grid-cols-2 grid-cols-1 gap-3">

                        <div>
                            <label className="block font-medium mb-1">Select Category</label>
                            <select
                                name="category1"
                                value={category1}
                                onChange={(e) => setCategory1(e.target.value)}
                                className="w-full border border-gray-300 p-2 rounded"
                            >
                                <option value="">--Select Category--</option>
                                <option value="topbanner">Top Banner</option>
                                <option value="TopCategoriesimages">Top Categories Images</option>
                                <option value="SareesOfIndiabanner">Sarees Of India Banner</option>
                                <option value="TheSareeStoreimages">The Saree Store Images</option>
                                <option value="BestsellingSareesbanner">Bestselling Sarees Banner</option>
                                <option value="AsSeenOnSharkTankvideo">As Seen On Shark Tank (Video)</option>
                                <option value="ShopByOccasionsimages">Shop By Occasions Images</option>
                                <option value="EthnicStorebanner">Ethnic Store Banner</option>
                                <option value="TrendingNowbanner">Trending Now Banner</option>
                            </select>
                        </div>

                        {category1 === "topbanner" && (
                            <div>
                                <label className="block font-medium mb-1">Top Banner</label>
                                <input type="file" onChange={(e) => setTopbanner(e.target.files[0])} className="w-full border p-2 rounded" />
                            </div>
                        )}

                        {category1 === "TopCategoriesimages" && (
                            <div>
                                <label className="block font-medium mb-1">Top Categories Images</label>
                                <input type="file" onChange={(e) => setTopCategoriesimages(e.target.files[0])} className="w-full border p-2 rounded" />
                            </div>
                        )}

                        {category1 === "SareesOfIndiabanner" && (
                            <div>
                                <label className="block font-medium mb-1">Sarees Of India Banner</label>
                                <input type="file" onChange={(e) => setSareesOfIndiabanner(e.target.files[0])} className="w-full border p-2 rounded" />
                            </div>
                        )}

                        {category1 === "TheSareeStoreimages" && (
                            <div>
                                <label className="block font-medium mb-1">The Saree Store Images</label>
                                <input type="file" onChange={(e) => setTheSareeStoreimages(e.target.files[0])} className="w-full border p-2 rounded" />
                            </div>
                        )}

                        {category1 === "BestsellingSareesbanner" && (
                            <div>
                                <label className="block font-medium mb-1">Bestselling Sarees Banner</label>
                                <input type="file" onChange={(e) => setBestsellingSareesbanner(e.target.files[0])} className="w-full border p-2 rounded" />
                            </div>
                        )}

                        {category1 === "AsSeenOnSharkTankvideo" && (
                            <div>
                                <label className="block font-medium mb-1">As Seen On Shark Tank (Video)</label>
                                <input type="file" accept="video/*" onChange={(e) => setAsSeenOnSharkTankvideo(e.target.files[0])} className="w-full border p-2 rounded" />
                            </div>
                        )}

                        {category1 === "ShopByOccasionsimages" && (
                            <div>
                                <label className="block font-medium mb-1">Shop By Occasions Images</label>
                                <input type="file" onChange={(e) => setShopByOccasionsimages(e.target.files[0])} className="w-full border p-2 rounded" />
                            </div>
                        )}

                        {category1 === "EthnicStorebanner" && (
                            <div>
                                <label className="block font-medium mb-1">Ethnic Store Banner</label>
                                <input type="file" onChange={(e) => setEthnicStorebanner(e.target.files[0])} className="w-full border p-2 rounded" />
                            </div>
                        )}

                        {category1 === "TrendingNowbanner" && (
                            <div>
                                <label className="block font-medium mb-1">Trending Now Banner</label>
                                <input type="file" onChange={(e) => setTrendingNowbanner(e.target.files[0])} className="w-full border p-2 rounded" />
                            </div>
                        )}

                        <div>
                            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                                Submit
                            </button>
                        </div>
                    </form>

                </div>
            </div>
        </div>
    );
}
