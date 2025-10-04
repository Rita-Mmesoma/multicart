import React from 'react'
import Container from './Container'
import Logo from './Logo'
import Headermenu from './Headermenu'
import SearchBar from './Searchbar'
import CartIcon from './CartIcon'
import FavouriteBtn from './FavouriteBtn'
import SignIn from './SignIn'
import MobileMenu from './MobileMenu'


const Header = () => {
  return (
    <header className='bg-white py-5'>
        <Container className='flex items-center justify-between text-lightColor'>
           {/* logo */}
           <div className='w-auto md:w-1/3 flex items-center justify-start gap-2.5 md:gap-0'>
                <MobileMenu />
                <Logo />
           </div>

           {/* NavBtn */}
           <Headermenu />

            {/* NavAdmin */}
            <div className='w-auto md:w-1/3 flex items-center justify-end gap-5'>
                <SearchBar />
                <CartIcon />
                <FavouriteBtn />
                <SignIn />
            </div>
        </Container>
    </header>
)}

export default Header
