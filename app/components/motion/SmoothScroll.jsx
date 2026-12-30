'use client'
import { useEffect } from 'react'

// Eases mouse-wheel scrolling of the page. Keyboard, scrollbar, touch and anchor links keep the browser's own
// scrolling. It steps aside for zoom (Ctrl + wheel), for elements that scroll on their own, when the page is
// locked (lightbox open), and when motion is reduced.
export default function SmoothScroll({ ease = 0.12 }) {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        if (!window.matchMedia('(pointer: fine)').matches) return
        let target = window.scrollY, current = window.scrollY, raf = 0, running = false

        const max = () => document.documentElement.scrollHeight - window.innerHeight
        const scrollsItself = (el) => {
            for (let n = el; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
                const s = getComputedStyle(n)
                if (/(auto|scroll)/.test(s.overflowY) && n.scrollHeight > n.clientHeight) return true
            }
            return false
        }
        const locked = () => getComputedStyle(document.body).overflow === 'hidden' || getComputedStyle(document.documentElement).overflow === 'hidden'

        const loop = () => {
            current += (target - current) * ease
            if (Math.abs(target - current) < 0.5) { current = target; running = false }
            window.scrollTo({ top: current, behavior: 'instant' })
            if (running) raf = requestAnimationFrame(loop)
        }
        const onWheel = (e) => {
            if (e.ctrlKey || e.defaultPrevented || locked() || scrollsItself(e.target) || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
            e.preventDefault()
            const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1
            if (!running) { current = window.scrollY; target = current }
            target = Math.max(0, Math.min(max(), target + e.deltaY * unit))
            if (!running) { running = true; raf = requestAnimationFrame(loop) }
        }
        // Any scroll we did not cause (keys, scrollbar, anchors) resets the target.
        const onScroll = () => { if (!running) { current = target = window.scrollY } }
        const stop = () => { running = false; cancelAnimationFrame(raf); current = target = window.scrollY }

        window.addEventListener('wheel', onWheel, { passive: false })
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('keydown', stop)
        window.addEventListener('pointerdown', stop)
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener('wheel', onWheel)
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('keydown', stop)
            window.removeEventListener('pointerdown', stop)
        }
    }, [ease])
    return null
}
