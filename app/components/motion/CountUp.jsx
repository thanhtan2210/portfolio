'use client'
import React, { useEffect, useState } from 'react'
import useInView from './useInView'
import useReducedMotion from './useReducedMotion'

// Animates the first number inside a text value ("-40%", "0.859", "1,234 rows") from 0 to its real value.
// The final text is what screen readers get, and what is shown when motion is reduced.
const NUM = /-?\d[\d,]*(?:\.\d+)?/

export default function CountUp({ value, duration = 1100 }) {
    const text = String(value)
    const match = text.match(NUM)
    const raw = match ? match[0] : null
    const [ref, inView] = useInView({ threshold: 0.4 })
    const reduced = useReducedMotion()
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        if (!raw || !inView || reduced) return
        let raf
        const start = performance.now()
        const tick = (now) => {
            const t = Math.min(1, (now - start) / duration)
            setProgress(1 - Math.pow(1 - t, 3))
            if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [inView, reduced, duration, raw])

    if (!match) return <span>{text}</span>

    const decimals = raw.includes('.') ? raw.split('.')[1].length : 0
    const target = Number(raw.replace(/,/g, ''))
    const done = reduced || progress >= 1
    let shown = (target * (done ? 1 : progress)).toFixed(decimals)
    if (raw.includes(',')) shown = Number(shown).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    const before = text.slice(0, match.index)
    const after = text.slice(match.index + raw.length)

    return (
        <span ref={ref}>
            <span className='sr-only'>{text}</span>
            <span aria-hidden='true' className='tabular-nums'>{done ? text : `${before}${shown}${after}`}</span>
        </span>
    )
}
