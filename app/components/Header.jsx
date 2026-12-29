import Image from 'next/image'
import { assets } from '@/assets/assets'
import React from 'react'

const outline = 'px-7 py-2.5 border rounded-full border-gray-500 flex items-center gap-2 bg-white text-black hover:bg-gray-100 transition'

const Header = () => {
    return (
        <header id='top' className='w-11/12 max-w-3xl text-center mx-auto pt-32 pb-12 flex flex-col items-center gap-4'>
            <Image src={assets.profile_img} alt='Phan Thanh Tan' priority className='rounded-full w-28' />
            <p className='text-xl'>Phan Thanh Tan</p>
            <h1 className='text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight'>Data Engineering & Machine Learning</h1>
            <p className='max-w-2xl mx-auto text-gray-700 dark:text-white/80'>
                Final-year Computer Science student at HCMUT, Ho Chi Minh City. I build data pipelines and ML models end to end and measure each one against a simple baseline.
            </p>
            <p className='font-medium'>Looking for a Data Engineer, Data Analyst or Machine Learning internship.</p>
            <div className='flex flex-wrap items-center justify-center gap-3 mt-3'>
                <a href='#work' className='px-7 py-2.5 border border-black rounded-full bg-black text-white hover:bg-black/80 transition dark:border-white'>View projects</a>
                <a href='/Phan_Thanh_Tan_CV.pdf' target='_blank' rel='noopener noreferrer' className={outline}>CV (PDF) <Image src={assets.download_icon} alt='' className='w-4' /></a>
                <a href='https://github.com/thanhtan2210' target='_blank' rel='noopener noreferrer' className={outline}>GitHub</a>
                <a href='https://www.linkedin.com/in/t%E1%BA%A5n-phan-thanh-8906a6261/' target='_blank' rel='noopener noreferrer' className={outline}>LinkedIn</a>
            </div>
        </header>
    )
}

export default Header
