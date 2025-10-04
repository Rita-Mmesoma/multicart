import { CarrotIcon, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const CartIcon = () => {
  return (
    <Link href={'/cart'} className='group relative'>
        <ShoppingBag className='h-5 w-5 hover:text-shop-light-purple hoverEffect' />
        <span className='absolute -top-1 -right-1 h-3.5 w-3.5 bg-shop-dark-purple text-white rounded-full text-xs font-semibold flex items-center justify-center'>0</span>
    </Link>
  )
}

export default CartIcon
