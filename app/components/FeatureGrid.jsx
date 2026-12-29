'use client'
import React, { useState } from 'react'
import Icon from './Icon'

// Key features as cards: an icon, a short title and one sentence. Cards with a screenshot show it when opened.
const FeatureGrid = ({ features }) => {
    const [open, setOpen] = useState(null)
    return (
        <ul className='grid sm:grid-cols-2 gap-4'>
            {features.map((f, i) => {
                const isOpen = open === i
                return (
                    <li key={f.title} className={`rounded-2xl p-[2px] transition duration-300 ${isOpen ? 'rgb-ring sm:col-span-2' : 'bg-gray-300 dark:bg-white/30 hover:rgb-ring'}`}>
                        <div className='h-full rounded-[14px] bg-white dark:bg-darkTheme p-5'>
                            <div className='flex items-start gap-4'>
                                <span className='grid place-items-center shrink-0 w-11 h-11 rounded-xl bg-black text-white dark:bg-white dark:text-black'>
                                    <Icon name={f.icon} className='w-6 h-6' />
                                </span>
                                <div className='min-w-0'>
                                    <h3 className='font-semibold leading-snug'>{f.title}</h3>
                                    <p className='mt-1 text-sm leading-relaxed text-gray-700 dark:text-white/80'>{f.text}</p>
                                    {f.image && (
                                        <button type='button' onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}
                                            className='mt-2 text-sm underline underline-offset-2 hover:text-black dark:hover:text-white'>
                                            {isOpen ? 'Hide example' : 'See it in the app'}
                                        </button>
                                    )}
                                </div>
                            </div>
                            {f.image && isOpen && (
                                <div className='mt-4 rounded-xl overflow-hidden border border-gray-300 bg-gray-50 dark:border-white/30 dark:bg-darkHover'>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={f.image} alt={`Example: ${f.title}`} loading='lazy' className='w-full max-h-[460px] object-contain' />
                                </div>
                            )}
                        </div>
                    </li>
                )
            })}
        </ul>
    )
}

export default FeatureGrid
