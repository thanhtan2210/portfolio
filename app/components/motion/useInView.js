'use client'
import { useEffect, useRef, useState } from 'react'

// Becomes true once the element has scrolled into view, and stays true.
export default function useInView({ threshold = 0.15, rootMargin = '0px 0px -8% 0px' } = {}) {
    const ref = useRef(null)
    const [inView, setInView] = useState(false)
    useEffect(() => {
        const el = ref.current
        if (!el || inView) return
        if (!('IntersectionObserver' in window)) { setInView(true); return }
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) { setInView(true); io.disconnect() }
        }, { threshold, rootMargin })
        io.observe(el)
        return () => io.disconnect()
    }, [inView, threshold, rootMargin])
    return [ref, inView]
}
