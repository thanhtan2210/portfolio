'use client'
import React, { useRef } from 'react'

// Tilts its child slightly towards the mouse (at most `max` degrees). Mouse only; off when motion is reduced.
export default function Tilt({ max = 4, className = '', children }) {
    const ref = useRef(null)
    const frame = useRef(0)

    const allowed = (e) => e.pointerType === 'mouse' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const onMove = (e) => {
        if (!allowed(e)) return
        const el = ref.current
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        cancelAnimationFrame(frame.current)
        frame.current = requestAnimationFrame(() => {
            el.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`
        })
    }
    const onLeave = () => {
        cancelAnimationFrame(frame.current)
        if (ref.current) ref.current.style.transform = ''
    }

    return (
        <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`tilt ${className}`}>
            {children}
        </div>
    )
}
