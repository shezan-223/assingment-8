import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Components/Root/Root.jsx';
import Home from './Components/Home/Home.jsx';
import ErrorPage from './Components/ErrorPage/ErrorPage.jsx';
import AppDetails from './Components/AppDetails/AppDetails.jsx';
import About from './Components/About/About.jsx';
import Installation from './Components/Installation/Installation.jsx';


const router = createBrowserRouter([
  {
    path: "/",
   Component: Root,
   errorElement :<ErrorPage></ErrorPage>,
   children:[
     {
      index :true ,
      path:"/home" ,
      loader: () =>fetch("../appData.json"),
      Component :Home
    },
    {
      path :"/appDetails/:id",
      loader: () =>fetch("../appData.json"),
      Component:AppDetails
    },{

      path:"/about",
      
      Component :About
    },
    {
      path : "/Installation",
      Component : Installation
    }

   ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <RouterProvider router={router} />
  </StrictMode>,
)
