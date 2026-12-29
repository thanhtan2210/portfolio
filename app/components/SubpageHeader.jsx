'use client'
import Link from 'next/link'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { assets } from '@/assets/assets'

// Top bar for pages other than the home page: links back and the same dark-mode switch (stored in localStorage).
const SubpageHeader = ({ links = [] }) => {
    const [dark, setDark] = useState(false)
    useEffect(() => { setDark(localStorage.theme === 'dark') }, [])
    useEffect(() => {
        document.documentElement.classList.toggle('dark', dark)
        localStorage.theme = dark ? 'dark' : ''
    }, [dark])
    return (
        <nav className='fixed top-0 inset-x-0 z-50 px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between bg-white/90 backdrop-blur shadow-sm dark:bg-darkTheme/90 dark:shadow-white/20'>
            <Link href='/' className='font-ovo text-xl sm:text-2xl whitespace-nowrap'>Phan Thanh Tan</Link>
            <div className='flex items-center gap-4 sm:gap-8 text-sm sm:text-base whitespace-nowrap'>
                {links.map(({ href, label }) => (
                    <Link key={href} href={href} className='text-gray-700 hover:text-black dark:text-white/80 dark:hover:text-white transition'>{label}</Link>
                ))}
                <button aria-label='Toggle dark mode' onClick={() => setDark((d) => !d)}>
                    <Image src={dark ? assets.sun_icon : assets.moon_icon} alt='' className='w-6' />
                </button>
            </div>
        </nav>
    )
}

export default SubpageHeader
