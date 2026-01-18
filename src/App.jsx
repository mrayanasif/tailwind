import { useState } from 'react'
import viteLogo from '/vite.svg'
import './App.css'
import NavbarComp from './components/NavbarComp'
import HeaderComp from './components/HeaderComp'
import SectionComp from './components/SectionComp'
import ProductComp from './components/ProductComp'
import FooterComp from './components/FooterComp'
import ContactComp from './components/ContactComp'

function App() {

  return (
    <>
      {/* navbar component */}
      <NavbarComp/>

      <HeaderComp/>


      <SectionComp/>


      <ProductComp/>


     <ContactComp/>

      <FooterComp/>
    </>
  )
}

export default App
