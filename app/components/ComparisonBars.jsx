'use client'
import React, { useEffect, useRef, useState } from 'react'

// Plain-language result: one sentence and a few bars that grow when they scroll into view.
export const ROLE_BG = {
    main: 'bg-[#2a78d6] dark:bg-[#3987e5]',
    baseline: 'bg-[#b4b2a9] dark:bg-[#6f6e69]',
    alt: 'bg-[#1baa8c] dark:bg-[#2cc4a3]',
    alt2: 'bg-[#e0a526] dark:bg-[#f0b93f]',
    warn: 'bg-[#d9534f] dark:bg-[#ef6a66]',
}

function useInView(ref) {
    const [seen, setSeen] = useState(false)
    useEffect(() => {
        const el = ref.current
        if (!el || seen) return
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSeen(true) }, { threshold: 0.3 })
        io.observe(el)
        return () => io.disconnect()
    }, [ref, seen])
    return seen
}

const fmt = (v, digits) => v.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })

const ComparisonBars = ({ plain }) => {
    const ref = useRef(null)
    const seen = useInView(ref)
    const min = plain.min ?? 0
    const max = plain.max ?? Math.max(...plain.bars.map((b) => b.value))
    const digits = plain.digits ?? 1
    const hint = { higher: 'Higher is better', lower: 'Lower is better', target: 'Closer to the target is better' }[plain.better]
    return (
        <div ref={ref} className='rounded-2xl border border-gray-300 dark:border-white/30 p-5 sm:p-6'>
            <p className='text-lg leading-relaxed'>{plain.headline}</p>
            <ul className='mt-5 space-y-3'>
                {plain.bars.map((b) => {
                    const pct = Math.max(2, ((b.value - min) / (max - min)) * 100)
                    return (
                        <li key={b.name} className='grid grid-cols-[minmax(0,9.5rem)_1fr] sm:grid-cols-[12rem_1fr] items-center gap-3'>
                            <span className={`text-sm leading-snug ${b.role === 'main' ? 'font-semibold' : 'text-gray-700 dark:text-white/80'}`}>{b.name}</span>
                            <span className='relative h-7 rounded-md bg-gray-100 dark:bg-white/10 overflow-hidden'>
                                {seen && <span className={`grow-bar absolute inset-y-0 left-0 rounded-md ${ROLE_BG[b.role]}`} style={{ width: `${pct}%` }} />}
                                <span className='absolute inset-y-0 right-2 flex items-center text-sm font-semibold tabular-nums'>{fmt(b.value, digits)}{plain.unit}</span>
                            </span>
                        </li>
                    )
                })}
            </ul>
            {(hint || plain.note) && (
                <p className='mt-4 text-xs leading-relaxed text-gray-600 dark:text-white/70'>
                    {hint}{hint && plain.note ? '. ' : ''}{plain.note}
                </p>
            )}
        </div>
    )
}

export default ComparisonBars
