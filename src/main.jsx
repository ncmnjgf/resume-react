import { StrictMode } from 'react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import SignInPage from './auth/sign-in/index.jsx'
import Home from './home/index.jsx'
import App from './App.jsx'
import { ClerkProvider } from '@clerk/clerk-react'
import DashBoard from './dashboard/index.jsx'
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
const router=createBrowserRouter([

  {
    element:<App/>,
    children:[
      {
        path:'/dashboard',
        element:<DashBoard/>
      },

    ]
  },
    {
    path:'/',
    element:<Home/>
  },
  {
    path:'/auth/sign-in',
    element:<SignInPage/>
  },

])
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOut='/'>
      <RouterProvider router={router} />
    </ClerkProvider>
  </React.StrictMode>,
)
