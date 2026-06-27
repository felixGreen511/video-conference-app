"use client";
import React from 'react';
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { sideBarLinks } from '@/constants';
import { cn } from '@/lib/utils';


const MobileNav = () => {
    const pathname = usePathname();
  return (
    <section className="w-full max-w-[204px]">
<Sheet>
  <SheetTrigger asChild>
    <Image src="/icon/hamburger.svg" alt='Hamburger' height={36} width={36} className='cursor-pointer sm:hidden'/>
  </SheetTrigger>
  <SheetContent side='left' className='border-none bg-dark-1'>
    <Link href="/" className='flex items-center gap-1'>
        <Image src="/icon/logo.svg" alt='Logo' width={32} height={32} className='max-sm:size-10'/>
        <p className="text-[20px] text-white font-extrabold">XOOM</p>
    </Link>
    <div className="flex h-[calc(100vh-72px)] flex-col justify-between overflow-y-auto">
        <SheetClose asChild>
        <section className="flex gap-0 h-full flex-col pt-16 text-white">
                {sideBarLinks.map((link) => {
                    const isActive = pathname === link.route;
                return (
                <SheetClose asChild key={link.route}>
                    <Link href={link.route} key={link.label} className={cn('flex gap-4 item-center p-4 rounded-lg w-full max-w-60', {'bg-green-1': isActive})}>
                        <Image src={link.imageUrl} alt={link.label} width={20} height={20}/>
                        <p className="font-semibold">{link.label}</p>
                    </Link>
                </SheetClose>
                )
            })}
        </section>
        </SheetClose>
    </div>
  </SheetContent>
</Sheet>
    </section>
  )
}

export default MobileNav