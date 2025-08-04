import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from './pages/Home'
import Saree from './component/Saree'
import SilkSareeSale from './component/SilkSareeSale'
import Kurtaset from './component/Kurtaset'
import Accerices from './component/Accerices'
import SudhatiGold from './component/SudhatiGold'
import SarkTankSale from './component/SarkTankSale'
import Detailspage from './pages/Detailspage'
import ProductCreate from './adminpanel/ProductCreate'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ProductRead from './adminpanel/ProductRead'
import ProductUpdate from './adminpanel/ProductUpdate'
import Addtocart from './component/Addtocart'

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />
    },
    {
      path: 'addtocart',
      element: <Addtocart />
    },
    {
      path: "/saree",
      element: <Saree />
    },
    {
      path: "/silksareesale",
      element: <SilkSareeSale />
    },
    {
      path: "/kurtaset",
      element: <Kurtaset />
    },
    {
      path: "/accerices",
      element: <Accerices />
    },
    {
      path: "/sudhatigold",
      element: <SudhatiGold />
    },
    {
      path: "/sarktanksale",
      element: <SarkTankSale />
    },
    {
      path: "/detailspage/:id",
      element: <Detailspage />
    }
    ,
    {
      path: '/productcreate',
      element: <ProductCreate />
    },
    {
      path: '/productread',
      element: <ProductRead />
    },
    {
      path: '/edit/:id',
      element: <ProductUpdate />
    }
  ])


  return (
    <>
      <ToastContainer position='top-right' autoClose={3000} />
      <RouterProvider router={router} />
    </>
  )
}
