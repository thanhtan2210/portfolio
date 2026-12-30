'use client'
import { useEffect, useRef } from 'react'

// A ring that follows the mouse and grows over links and buttons. The normal cursor stays visible,
// so nothing gets harder to click. Only for a fine pointer (mouse) and when motion is not reduced.
export default function Cursor() {
    const ringRef = useRef(null)
    const dotRef = useRef(null)

    useEffect(() => {
        const fine = window.matchMedia('(pointer: fine)').matches
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (!fine || reduced) return
        const ring = ringRef.current, dot = dotRef.current
        const target = { x: -100, y: -100 }, pos = { x: -100, y: -100 }
        let raf = 0

        const loop = () => {
            pos.x += (target.x - pos.x) * 0.2
            pos.y += (target.y - pos.y) * 0.2
            ring.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`
            raf = requestAnimationFrame(loop)
        }
        const onMove = (e) => {
            if (e.pointerType !== 'mouse') return
            target.x = e.clientX; target.y = e.clientY
            dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
            ring.dataset.visible = dot.dataset.visible = 'true'
            const hot = e.target.closest?.('a, button, [role="button"], input, textarea, select, label')
            ring.dataset.hot = hot ? 'true' : 'false'
        }
        const onDown = () => { ring.dataset.down = 'true' }
        const onUp = () => { ring.dataset.down = 'false' }
        const onLeave = () => { ring.dataset.visible = dot.dataset.visible = 'false' }

        raf = requestAnimationFrame(loop)
        window.addEventListener('pointermove', onMove)
        window.addEventListener('pointerdown', onDown)
        window.addEventListener('pointerup', onUp)
        document.addEventListener('pointerleave', onLeave)
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener('pointermove', onMove)
            window.removeEventListener('pointerdown', onDown)
            window.removeEventListener('pointerup', onUp)
            document.removeEventListener('pointerleave', onLeave)
        }
    }, [])

    return (
        <>
            <div ref={ringRef} aria-hidden='true' className='cursor-ring' data-visible='false' />
            <div ref={dotRef} aria-hidden='true' className='cursor-dot' data-visible='false' />
        </>
    )
}
