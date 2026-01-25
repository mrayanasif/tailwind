import React from 'react'
import { Link } from 'react-router-dom';
export default function NavbarComp() {
  return (
    <div>
        <nav className='bg-black  flex justify-between p-5 items-center sticky top-0 z-50 '>
        <div class="text-xl font-bold text-white">Trendy Tunes</div>
        <ul className='list-none font-bold  text-white flex justify-start w-3xl space-x-8'>
           <Link to="/">Home</Link>
           <Link to="/contact">Contact Us</Link>
           <Link to="/login">Login</Link>
           
        </ul>
    </nav>
    </div>
  )
}
