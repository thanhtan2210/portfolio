'use client'
import React, { useEffect, useRef } from 'react'

// Background for the hero: drifting points joined by thin lines when close, like a small network graph.
// Points move away from the mouse. Drawing stops when the hero is off screen or the tab is hidden,
// and a single still frame is drawn when motion is reduced.
export default function DataField({ className = '' }) {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        let w = 0, h = 0, dpr = 1, points = [], raf = 0, visible = true
        const mouse = { x: -9999, y: -9999 }
        const LINK = 120

        const colours = () => document.documentElement.classList.contains('dark')
            ? { dot: 'rgba(255,255,255,0.55)', line: [0, 184, 255] }
            : { dot: 'rgba(37,99,235,0.45)', line: [79, 70, 229] }

        const resize = () => {
            const r = canvas.getBoundingClientRect()
            dpr = Math.min(window.devicePixelRatio || 1, 2)
            w = r.width; h = r.height
            canvas.width = w * dpr; canvas.height = h * dpr
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            const count = Math.round(Math.min(90, (w * h) / 14000))
            // Fixed pseudo-random sequence so the layout is the same on every visit.
            let seed = 7
            const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
            points = Array.from({ length: count }, () => ({
                x: rand() * w, y: rand() * h,
                vx: (rand() - 0.5) * 0.35, vy: (rand() - 0.5) * 0.35,
            }))
        }

        const draw = () => {
            const c = colours()
            ctx.clearRect(0, 0, w, h)
            for (let i = 0; i < points.length; i++) {
                const p = points[i]
                for (let j = i + 1; j < points.length; j++) {
                    const q = points[j]
                    const d = Math.hypot(p.x - q.x, p.y - q.y)
                    if (d < LINK) {
                        ctx.strokeStyle = `rgba(${c.line.join(',')},${(1 - d / LINK) * 0.35})`
                        ctx.lineWidth = 1
                        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke()
                    }
                }
            }
            ctx.fillStyle = c.dot
            for (const p of points) { ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2); ctx.fill() }
        }

        const step = () => {
            for (const p of points) {
                const dx = p.x - mouse.x, dy = p.y - mouse.y
                const d = Math.hypot(dx, dy)
                if (d < 110 && d > 0) { p.vx += (dx / d) * 0.06; p.vy += (dy / d) * 0.06 }
                p.vx *= 0.985; p.vy *= 0.985
                const speed = Math.hypot(p.vx, p.vy)
                if (speed < 0.12) { p.vx *= 1.05; p.vy *= 1.05 }
                p.x += p.vx; p.y += p.vy
                if (p.x < 0 || p.x > w) p.vx *= -1
                if (p.y < 0 || p.y > h) p.vy *= -1
            }
            draw()
            raf = requestAnimationFrame(step)
        }

        const start = () => { cancelAnimationFrame(raf); if (!reduced && visible && !document.hidden) raf = requestAnimationFrame(step) }
        const onMove = (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
        const onOut = () => { mouse.x = mouse.y = -9999 }
        const onResize = () => { resize(); draw() }

        resize(); draw(); start()
        const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start() })
        io.observe(canvas)
        const themeObserver = new MutationObserver(draw)
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
        window.addEventListener('resize', onResize)
        window.addEventListener('pointermove', onMove)
        document.addEventListener('pointerleave', onOut)
        document.addEventListener('visibilitychange', start)
        return () => {
            cancelAnimationFrame(raf); io.disconnect(); themeObserver.disconnect()
            window.removeEventListener('resize', onResize)
            window.removeEventListener('pointermove', onMove)
            document.removeEventListener('pointerleave', onOut)
            document.removeEventListener('visibilitychange', start)
        }
    }, [])

    return <canvas ref={canvasRef} aria-hidden='true' className={`pointer-events-none ${className}`} />
}
