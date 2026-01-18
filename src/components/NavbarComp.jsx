import React from 'react'

export default function NavbarComp() {
  return (
    <div>
        <nav className='bg-black  flex justify-between p-5 items-center sticky top-0 z-50 '>
        <div class="text-xl font-bold text-white">Trendy Tunes</div>
        <ul className='list-none font-bold  text-white flex justify-start w-3xl space-x-8'>
           <li className='hover:text-blue-600 transition'>Home</li>
           <a className='hover:text-blue-600 transition'  href="#contact">Contact Us</a>
           
        </ul>
    </nav>
    </div>
  )
}
