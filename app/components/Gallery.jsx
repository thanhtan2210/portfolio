'use client'
import React, { useCallback, useEffect, useState } from 'react'

// Screenshots and GIFs: a large view that advances by itself (paused on hover), thumbnails, and a full-screen view on click.
const Gallery = ({ items, title }) => {
    const [index, setIndex] = useState(0)
    const [paused, setPaused] = useState(false)
    const [open, setOpen] = useState(false)
    const n = items.length
    const go = useCallback((d) => setIndex((i) => (i + d + n) % n), [n])

    useEffect(() => {
        if (paused || open || n < 2) return
        // GIFs get longer so they can play through.
        const t = setTimeout(() => go(1), items[index].src.endsWith('.gif') ? 9000 : 4500)
        return () => clearTimeout(t)
    }, [index, paused, open, n, go, items])

    useEffect(() => {
        if (!open) return
        const onKey = (e) => {
            if (e.key === 'Escape') setOpen(false)
            if (e.key === 'ArrowRight') go(1)
            if (e.key === 'ArrowLeft') go(-1)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open, go])

    if (!n) return null
    const item = items[index]
    const arrow = 'absolute top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 rounded-full bg-white/90 text-black border border-black shadow-[2px_2px_0_#000] hover:bg-lime-300 transition'

    return (
        <div onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
            <div className='relative rounded-xl overflow-hidden border border-gray-300 bg-gray-100 dark:border-white/30 dark:bg-darkHover'>
                <button type='button' onClick={() => setOpen(true)} className='block w-full cursor-zoom-in' aria-label={`Open ${item.caption} full screen`}>
                    {/* Plain img: GIFs must stay animated, and the files are already sized for the web. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img key={item.src} src={item.src} alt={item.caption} className='w-full h-[260px] sm:h-[420px] object-contain' />
                </button>
                {n > 1 && (
                    <>
                        <button type='button' onClick={() => go(-1)} className={`${arrow} left-3`} aria-label='Previous image'>‹</button>
                        <button type='button' onClick={() => go(1)} className={`${arrow} right-3`} aria-label='Next image'>›</button>
                    </>
                )}
                {item.src.endsWith('.gif') && <span className='absolute top-3 left-3 px-2 py-0.5 rounded-full bg-black text-white text-xs'>GIF</span>}
            </div>
            <p className='mt-2 text-sm text-gray-600 dark:text-white/70'>{index + 1} / {n} · {item.caption}</p>
            {n > 1 && (
                <ul className='mt-3 flex gap-3 overflow-x-auto pb-2'>
                    {items.map((it, i) => (
                        <li key={it.src} className='shrink-0'>
                            <button type='button' onClick={() => setIndex(i)} aria-label={`Show ${it.caption}`} aria-current={i === index}
                                className={`block rounded-lg p-[2px] transition ${i === index ? 'rgb-ring' : 'bg-gray-300 dark:bg-white/30 opacity-70 hover:opacity-100'}`}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={it.src} alt='' loading='lazy' className='block w-28 h-16 object-cover rounded-md bg-white' />
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            {open && (
                <div role='dialog' aria-modal='true' aria-label={title} className='fixed inset-0 z-[100] bg-black/85 flex flex-col items-center justify-center p-4' onClick={() => setOpen(false)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.src} alt={item.caption} className='max-w-full max-h-[85vh] object-contain rounded-lg bg-white' onClick={(e) => e.stopPropagation()} />
                    <p className='mt-3 text-white text-sm'>{item.caption} · Esc to close, ← → to browse</p>
                </div>
            )}
        </div>
    )
}

export default Gallery
