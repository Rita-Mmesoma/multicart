'use client'
import { AlignLeft } from 'lucide-react'
import React, { useState } from 'react'
import SideMenu from './SideMenu'

const MobileMenu = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  return (
    <>
      <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className='md:hidden'>
            <AlignLeft className='hover:text-darkColor hoverEffect cursor-pointer ' />
      </button>

      {/* sidebar */}
      <div className='md:hidden'>
        <SideMenu
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)} 
        />
      </div>
      {/* className={`${isSidebarOpen ? 'flex': 'hidden'} md:hidden`} */}
    </>
  )
}

export default MobileMenu
