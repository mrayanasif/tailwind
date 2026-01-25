import React from 'react'
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import HeaderComp from './components/HeaderComp'
import ContactComp from './components/ContactComp'
import LoginComp from './components/LoginComp'
import NavbarComp from './components/NavbarComp'

// 1. Create a Layout component to wrap your pages
const Layout = () => (
  <>
    <NavbarComp /> {/* Navbar stays here and never re-renders */}
    <Outlet />     {/* This is where Header, Contact, or Login will appear */}
  </>
);

export default function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />, // Wrap everything in the Layout
      children: [
        {
          path: '/',
          element: <HeaderComp />
        },
        {
          path: '/contact',
          element: <ContactComp />
        },
        {
          path: '/login',
          element: <LoginComp />
        }
      ]
    }
  ]);

  return <RouterProvider router={router} />;
}