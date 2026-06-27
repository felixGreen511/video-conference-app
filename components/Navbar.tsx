import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import MobileNav from './MobileNav'
import { Show, SignInButton, UserButton } from '@clerk/nextjs'

const Navbar = () => {
  return (
    <nav className="flex flex-between fixed z-50 w-full screen bg-dark-1 px-6 py-4 lg:px-10">
        <Link href="/" className='flex items-center gap-1'>
            <Image src="/icon/logo.svg" alt='Logo' width={32} height={32} className='max-sm:size-10'/>
            <p className="text-[20px] text-white font-extrabold max-sm:hidden">XOOM</p>
        </Link>
        <div className="flex-between gap-5">
            {/* Clerk -- User State Management HERE */}
            <Show when="signed-in">
              <UserButton />
            </Show>
            <MobileNav/>
        </div>
    </nav>
  )
}

export default Navbar