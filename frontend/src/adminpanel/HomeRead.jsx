import React from 'react'
import Header from '../pages/Header'
import { useState } from 'react'
import { useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';

export default function HomeRead() {
  const [selectcategory, setSelectCategory] = useState('');
  const [image1, setImages] = useState([]);
  const navigate = useNavigate()
  useEffect(() => {
    const fetchApi = async () => {
      try {
        const url = selectcategory ? `http://localhost:5000/api/home?category1=${selectcategory}` : `http://localhost:5000/api/home`
        const res = await axios.get(url);
        setImages(res.data.homeData);
      } catch (err) {
        console.log('err', err.message)
      }
    };
    fetchApi();
  }, [selectcategory])
  const handleDelet = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:5000/api/home/${id}`)
      toast.success("deleted image")
    } catch (err) {
      console.log("err", err.message)
      toast.error("axios error")
    }
  }
  return (
    <div>
      <Header />
      <div className='p-6'>
        <div className='flex items-center justify-between'>
          <div>
            <label className="block font-medium mb-1">Select Categories</label>
            <div>

              <select name="category1" value={selectcategory} onChange={(e) => setSelectCategory(e.target.value)} className='outline-none border border-gray-300 p-2 rounded'>
                <option value="">All</option>
                <option value="topbanner">topbanner</option>
                <option value="TopCategoriesimages">TopCategoriesimages</option>
                <option value="SareesOfIndiabanner">SareesOfIndiabanner</option>
                <option value="TheSareeStoreimages">TheSareeStoreimages</option>
                <option value="BestsellingSareesbanner">BestsellingSareesbanner</option>
                <option value="AsSeenOnSharkTankvideo">AsSeenOnSharkTankvideo</option>
                <option value="ShopByOccasionsimages">ShopByOccasionsimages</option>
                <option value="EthnicStorebanner">EthnicStorebanner</option>
                <option value="TrendingNowbanner">TrendingNowbanner</option>
              </select>
            </div>
          </div>
          <a href="/homecreate">
            <button className="p-2 cursor-pointer rounded bg-gray-400 text-white">Back To View</button>
          </a>
        </div>
        <div className='grid my-5 lg:grid-cols-4 md:grid-cols-3 grid-cols-1 gap-5'>
          {
            image1.map((img) => {
              return (
                <div key={img._id} className='shadow rounded overflow-hidden'>
                  {
                    img.topbanner && (
                      <>
                        <img src={`http://localhost:5000/uploads/${img.topbanner}`} alt="" />
                        <div>{img.category1}</div>
                      </>
                    )
                  }
                  {
                    img.TopCategoriesimages && (
                      <>
                        <img src={`http://localhost:5000/uploads/${img.TopCategoriesimages}`} alt="" />
                        <div>{img.category1}</div>
                      </>
                    )
                  }
                  {
                    img.SareesOfIndiabanner && (
                      <>
                        <img src={`http://localhost:5000/uploads/${img.SareesOfIndiabanner}`} alt="" />
                        <div>{img.category1}</div>
                      </>
                    )
                  }
                  {
                    img.TheSareeStoreimages && (
                      <>
                        <img src={`http://localhost:5000/uploads/${img.TheSareeStoreimages}`} alt="" />
                        <div>{img.category1}</div>
                      </>
                    )
                  }
                  {
                    img.BestsellingSareesbanner && (
                      <>
                        <img src={`http://localhost:5000/uploads/${img.BestsellingSareesbanner}`} alt="" />
                        <div>{img.category1}</div>
                      </>
                    )
                  }
                  {
                    img.AsSeenOnSharkTankvideo && (
                      <>
                        <img src={`http://localhost:5000/uploads/${img.AsSeenOnSharkTankvideo}`} alt="" />
                        <div>{img.category1}</div>
                      </>
                    )
                  }
                  {
                    img.ShopByOccasionsimages && (
                      <>
                        <img src={`http://localhost:5000/uploads/${img.ShopByOccasionsimages}`} alt="" />
                        <div>{img.category1}</div>
                      </>
                    )
                  }
                  {
                    img.EthnicStorebanner && (
                      <>
                        <img src={`http://localhost:5000/uploads/${img.EthnicStorebanner}`} alt="" />
                        <div>{img.category1}</div>
                      </>
                    )
                  }
                  {
                    img.TrendingNowbanner && (
                      <>
                        <img src={`http://localhost:5000/uploads/${img.TrendingNowbanner}`} alt="" />
                        <div>{img.category1}</div>
                      </>
                    )
                  }
                  <div className='flex items-center gap-3 p-4'>
                    <button
                      onClick={() => navigate(`/edithome/${img._id}`)}
                      className='p-2 rounded bg-blue-600 cursor-pointer text-white'
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDelet(img._id)}
                      className='p-2 rounded bg-red-600 cursor-pointer text-white'
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })
          }
        </div>

      </div>
    </div>
  )
}
