 import { cn } from '@/lib/utils'
import Link from 'next/link'
import React from 'react'

const Logo = ({className}: {className?:string}) => {
  return (
    <Link href={'/'}>
        <h2 className={cn('text-2xl text-shop-btn-dark-purple font-black tracking-wider uppercase hover:text-shop-light-purple hoverEffect group font-sans', className)}>
            Multicar<span className='text-shop-light-purple group-hover:text-shop-dark-purple'>t</span>
        </h2>
    </Link>
  )
}

export default Logo
