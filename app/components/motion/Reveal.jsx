'use client'
import React from 'react'
import useInView from './useInView'

// Fades and lifts its content in the first time it scrolls into view. `delay` (ms) staggers items in a grid.
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
    const [ref, inView] = useInView()
    return (
        <Tag ref={ref} className={`reveal ${inView ? 'is-in' : ''} ${className}`} style={{ '--reveal-delay': `${delay}ms` }} {...rest}>
            {children}
        </Tag>
    )
}
