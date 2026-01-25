import React from 'react'
import SectionComp from './SectionComp'
import ProductComp from './ProductComp'
import FooterComp from './FooterComp'
export default function HeaderComp() {
  return (
    <div>

      <header className=' h-150  w-full'>
        <img src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&q=80&w=2070" 
          className='w-full h-full object-cover'/>
        <div className='absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-white'>
            <h1 class="text-6xl font-bold mb-4 tracking-tight">The Winter Era</h1>
            <p class="text-lg mb-8">Premium quality. Affordable Prices.</p>
            <button class="bg-white text-black px-8 py-3 font-semibold hover:bg-gray-200 transition">View More</button>
        </div>
    </header>
    <ProductComp/>
    <SectionComp/>
    <FooterComp/>
    </div>
  )
}
