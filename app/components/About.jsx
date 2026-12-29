import Image from 'next/image'
import { assets, infoList } from '@/assets/assets'
import React from 'react'

const About = ({ isDarkMode }) => {
    return (
        <section id='about' className='w-full px-[6%] lg:px-[12%] py-10 scroll-mt-20'>
            <h2 className='text-center text-4xl sm:text-5xl'>About me</h2>
            <div className='flex w-full flex-col lg:flex-row items-center gap-12 lg:gap-16 mt-12'>
                <Image src={assets.user_image} alt='Phan Thanh Tan' className='w-56 sm:w-64 rounded-3xl' />
                <div className='flex-1'>
                    <p className='mb-8'>
                        I like the whole path from raw data to something people can use: collecting it, checking it, modelling it and putting it in an app. My projects use public data and list their limitations next to their results. In 2025 I also worked as a backend intern on an AI cover-letter product.
                    </p>
                    <ul className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
                        {infoList.map(({ icon, iconDark, title, description }) => (
                            <li className='border border-gray-400 rounded-xl p-5 dark:border-white/50' key={title}>
                                <Image src={isDarkMode ? iconDark : icon} alt='' className='w-6' />
                                <h3 className='mt-3 mb-1 font-semibold'>{title}</h3>
                                <p className='text-gray-600 text-sm dark:text-white/80'>{description}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default About
