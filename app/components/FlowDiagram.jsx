'use client'
import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import Icon from './Icon'

// Interactive architecture flow.
// Hover, focus or tap a step: every path that feeds it lights up in moving RGB colours and the panel explains it.
// Hover or tap an arrow: that hop lights up and the panel says what travels on it.
// "Play" walks through the steps in data order. Wide screens flow left to right, narrow screens top to bottom.

function useWidth(ref) {
    const [width, setWidth] = useState(0)
    useEffect(() => {
        const el = ref.current
        if (!el) return
        const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)))
        ro.observe(el)
        return () => ro.disconnect()
    }, [ref])
    return width
}

function useReducedMotion() {
    const [reduced, setReduced] = useState(false)
    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
        setReduced(mq.matches)
        const on = (e) => setReduced(e.matches)
        mq.addEventListener('change', on)
        return () => mq.removeEventListener('change', on)
    }, [])
    return reduced
}

// Order of the steps for "Play": sources first, then along the edges.
function dataOrder(nodes, edges) {
    const indeg = Object.fromEntries(nodes.map((n) => [n.id, 0]))
    edges.forEach((e) => { indeg[e.to] += 1 })
    const queue = nodes.filter((n) => indeg[n.id] === 0).map((n) => n.id)
    const order = []
    while (queue.length) {
        const id = queue.shift()
        order.push(id)
        edges.filter((e) => e.from === id).forEach((e) => {
            indeg[e.to] -= 1
            if (indeg[e.to] === 0) queue.push(e.to)
        })
    }
    return order.length === nodes.length ? order : nodes.map((n) => n.id)
}

function upstream(id, edges) {
    const seen = new Set([id])
    const stack = [id]
    while (stack.length) {
        const cur = stack.pop()
        edges.forEach((e) => {
            if (e.to === cur && !seen.has(e.from)) { seen.add(e.from); stack.push(e.from) }
        })
    }
    return seen
}

const NODE_H = 78

function layout(nodes, width) {
    const cols = Math.max(...nodes.map((n) => n.col)) + 1
    const rows = Math.max(...nodes.map((n) => n.row)) + 1
    // Left to right when every column gets at least 128px; otherwise the flow runs downwards.
    const horizontal = width / cols >= 128
    const across = horizontal ? cols : rows
    const cellW = width / across
    const nodeW = Math.min(cellW - (horizontal ? 36 : 20), horizontal ? 184 : 280)
    const pitch = horizontal ? 128 : 124
    const pos = {}
    nodes.forEach((n) => {
        const u = n.col, v = n.row // u runs along the flow, v across it
        const cx = horizontal ? cellW * (u + 0.5) : cellW * (v + 0.5)
        const cy = horizontal ? pitch * (v + 0.5) : pitch * (u + 0.5)
        pos[n.id] = { cx, cy, u, v }
    })
    const height = (horizontal ? rows : cols) * pitch
    return { pos, nodeW, height, horizontal }
}

function edgePath(a, b, nodeW, horizontal) {
    const hw = nodeW / 2, hh = NODE_H / 2
    if (a.u !== b.u) {
        // Leaves the end of A along the flow, enters the start of B.
        const dir = b.u > a.u ? 1 : -1
        if (horizontal) {
            const x1 = a.cx + dir * hw, y1 = a.cy, x2 = b.cx - dir * hw, y2 = b.cy
            const k = Math.abs(x2 - x1) * 0.5
            return `M${x1},${y1} C${x1 + dir * k},${y1} ${x2 - dir * k},${y2} ${x2},${y2}`
        }
        const x1 = a.cx, y1 = a.cy + dir * hh, x2 = b.cx, y2 = b.cy - dir * hh
        const k = Math.abs(y2 - y1) * 0.5
        return `M${x1},${y1} C${x1},${y1 + dir * k} ${x2},${y2 - dir * k} ${x2},${y2}`
    }
    // Same step along the flow: the edge crosses between the two lanes.
    const dir = b.v > a.v ? 1 : -1
    if (horizontal) {
        const x = a.cx, y1 = a.cy + dir * hh, y2 = b.cy - dir * hh
        return `M${x},${y1} L${x},${y2}`
    }
    const y = a.cy, x1 = a.cx + dir * hw, x2 = b.cx - dir * hw
    return `M${x1},${y} L${x2},${y}`
}

const FlowDiagram = ({ flow, title = 'How data moves through the project' }) => {
    const { nodes, edges } = flow
    const ref = useRef(null)
    const width = useWidth(ref)
    const reduced = useReducedMotion()
    const uid = useId().replace(/:/g, '')
    const [active, setActive] = useState(null) // { type: 'node', id } | { type: 'edge', index }
    const [playing, setPlaying] = useState(false)
    const order = useMemo(() => dataOrder(nodes, edges), [nodes, edges])
    const byId = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes])

    useEffect(() => {
        if (!playing) return
        let i = 0
        setActive({ type: 'node', id: order[0] })
        const t = setInterval(() => {
            i += 1
            if (i >= order.length) { setPlaying(false); return }
            setActive({ type: 'node', id: order[i] })
        }, 1700)
        return () => clearInterval(t)
    }, [playing, order])

    const lit = useMemo(() => {
        if (!active) return null
        if (active.type === 'edge') {
            const e = edges[active.index]
            return { nodes: new Set([e.from, e.to]), edges: new Set([active.index]) }
        }
        const s = upstream(active.id, edges)
        return { nodes: s, edges: new Set(edges.map((e, i) => (s.has(e.from) && s.has(e.to) ? i : -1)).filter((i) => i >= 0)) }
    }, [active, edges])

    const { pos, nodeW, height, horizontal } = width ? layout(nodes, width) : { pos: {}, nodeW: 0, height: 260, horizontal: true }

    const stopPlay = () => setPlaying(false)
    const hoverNode = (id) => () => { stopPlay(); setActive({ type: 'node', id }) }
    const hoverEdge = (index) => () => { stopPlay(); setActive({ type: 'edge', index }) }
    const leave = (e) => { if (!e || e.pointerType === 'mouse') setActive(null) }

    const panel = (() => {
        if (!active) {
            return {
                heading: 'Hover or tap a step',
                body: 'The path that feeds it lights up from the source. Arrows say what travels between steps, or press Play to follow the data from start to end.',
            }
        }
        if (active.type === 'edge') {
            const e = edges[active.index]
            return { heading: `${byId[e.from].title} → ${byId[e.to].title}`, body: `Carries: ${e.label}.` }
        }
        const n = byId[active.id]
        const ins = edges.filter((e) => e.to === n.id)
        const outs = edges.filter((e) => e.from === n.id)
        return {
            heading: n.title,
            body: n.detail,
            ins: ins.map((e) => `${byId[e.from].title} (${e.label})`),
            outs: outs.map((e) => `${byId[e.to].title} (${e.label})`),
            step: order.indexOf(n.id) + 1,
        }
    })()

    return (
        <figure className='rounded-2xl border border-gray-300 dark:border-white/30 bg-gradient-to-br from-white to-gray-50 dark:from-darkTheme dark:to-darkHover/40 p-4 sm:p-6'>
            <div className='flex flex-wrap items-center justify-between gap-3 mb-4'>
                <figcaption className='font-semibold'>{title}</figcaption>
                <button
                    type='button'
                    onClick={() => (playing ? setPlaying(false) : setPlaying(true))}
                    className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-black text-sm bg-white text-black shadow-[2px_2px_0_#000] hover:bg-lime-300 transition dark:border-white dark:shadow-[2px_2px_0_#fff]'
                    aria-pressed={playing}
                >
                    <Icon name={playing ? 'pause' : 'play'} className='w-4 h-4' />
                    {playing ? 'Pause' : 'Play the flow'}
                </button>
            </div>

            <div ref={ref} className='relative w-full' style={{ height }} onPointerLeave={leave}>
                {width > 0 && (
                    <>
                        <svg className='absolute inset-0 w-full h-full overflow-visible' aria-hidden='true'>
                            <defs>
                                <linearGradient id={`rgb-${uid}`} gradientUnits='userSpaceOnUse' x1='0' y1='0' x2='360' y2='0' spreadMethod='repeat'>
                                    {/* Light theme: blue, teal, violet. Dark theme: full RGB. Set through CSS so the theme switch applies at once. */}
                                    {[['0', '#2563eb', '#ff0055'], ['0.17', '#0891b2', '#ff8a00'], ['0.34', '#0d9488', '#ffe600'], ['0.5', '#4f46e5', '#00e676'], ['0.67', '#7c3aed', '#00b8ff'], ['0.84', '#4f46e5', '#8a2bff'], ['1', '#2563eb', '#ff0055']].map(([o, light, dark]) => (
                                        <stop key={o} offset={o} className='flow-stop' style={{ '--light': light, '--dark': dark }} />
                                    ))}
                                    {!reduced && <animateTransform attributeName='gradientTransform' type='translate' from='0 0' to='360 0' dur='3s' repeatCount='indefinite' />}
                                </linearGradient>
                                <filter id={`glow-${uid}`} x='-20%' y='-20%' width='140%' height='140%'>
                                    <feGaussianBlur stdDeviation='3.5' result='b' />
                                    <feMerge><feMergeNode in='b' /><feMergeNode in='SourceGraphic' /></feMerge>
                                </filter>
                                <marker id={`arrow-${uid}`} viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'>
                                    <path d='M0,0 L10,5 L0,10 z' className='fill-gray-400 dark:fill-white/50' />
                                </marker>
                            </defs>
                            {edges.map((e, i) => {
                                const d = edgePath(pos[e.from], pos[e.to], nodeW, horizontal)
                                const on = lit?.edges.has(i)
                                const dim = lit && !on
                                return (
                                    <g key={`${e.from}-${e.to}`}>
                                        <path d={d} fill='none' strokeWidth='2' markerEnd={`url(#arrow-${uid})`}
                                            className={`stroke-gray-400 dark:stroke-white/40 transition-opacity duration-300 ${dim ? 'opacity-25' : ''} ${!reduced && !on ? 'flow-dash' : ''}`} />
                                        {on && (
                                            <>
                                                <path d={d} fill='none' stroke={`url(#rgb-${uid})`} strokeWidth='4' strokeLinecap='round' filter={`url(#glow-${uid})`} />
                                                {!reduced && (
                                                    <circle r='4.5' fill='#fff' stroke={`url(#rgb-${uid})`} strokeWidth='2'>
                                                        <animateMotion dur='1.8s' repeatCount='indefinite' path={d} />
                                                    </circle>
                                                )}
                                            </>
                                        )}
                                        {/* Wide invisible stroke: easier to hover and tap. */}
                                        <path d={d} fill='none' stroke='transparent' strokeWidth='16' className='cursor-pointer' style={{ pointerEvents: 'stroke' }}
                                            onPointerEnter={hoverEdge(i)} onClick={hoverEdge(i)} />
                                    </g>
                                )
                            })}
                        </svg>

                        {nodes.map((n) => {
                            const p = pos[n.id]
                            const on = lit?.nodes.has(n.id)
                            const isFocus = active?.type === 'node' && active.id === n.id
                            const dim = lit && !on
                            return (
                                <button
                                    key={n.id}
                                    type='button'
                                    onPointerEnter={hoverNode(n.id)}
                                    onFocus={hoverNode(n.id)}
                                    onBlur={() => setActive(null)}
                                    onClick={hoverNode(n.id)}
                                    aria-label={`${n.title}: ${n.note}`}
                                    className={`absolute rounded-xl p-[2px] text-left transition duration-300 ${on ? 'rgb-ring' : 'bg-gray-300 dark:bg-white/30'} ${isFocus ? 'scale-[1.04] rgb-glow' : ''} ${dim ? 'opacity-40' : ''}`}
                                    style={{ left: p.cx - nodeW / 2, top: p.cy - NODE_H / 2, width: nodeW, height: NODE_H }}
                                >
                                    <span className='flex h-full items-center gap-2 rounded-[10px] bg-white px-2.5 dark:bg-darkTheme'>
                                        <span className={`grid place-items-center shrink-0 w-7 h-7 rounded-lg ${on ? 'bg-black text-white dark:bg-white dark:text-black' : 'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-white/80'}`}>
                                            <Icon name={n.icon} className='w-4 h-4' />
                                        </span>
                                        <span className='min-w-0'>
                                            <span className='block text-[12.5px] font-semibold leading-tight [overflow-wrap:normal]'>{n.title}</span>
                                            <span className='block mt-0.5 text-[11px] leading-tight text-gray-600 dark:text-white/65 [overflow-wrap:anywhere]'>{n.note}</span>
                                        </span>
                                    </span>
                                </button>
                            )
                        })}
                    </>
                )}
            </div>

            <div role='status' aria-live='polite' className={`mt-5 rounded-xl p-[2px] transition ${active ? 'rgb-ring' : 'bg-gray-200 dark:bg-white/20'}`}>
                <div className='rounded-[10px] bg-white dark:bg-darkTheme px-4 py-3 min-h-[92px]'>
                    <p className='font-semibold leading-snug'>
                        {panel.step && <span className='mr-2 text-xs font-normal text-gray-500 dark:text-white/60'>Step {panel.step} of {order.length}</span>}
                        {panel.heading}
                    </p>
                    <p className='mt-1 text-sm leading-relaxed text-gray-700 dark:text-white/80'>{panel.body}</p>
                    {(panel.ins?.length > 0 || panel.outs?.length > 0) && (
                        <dl className='mt-2 grid sm:grid-cols-2 gap-x-6 gap-y-1 text-xs leading-relaxed text-gray-600 dark:text-white/70'>
                            {panel.ins?.length > 0 && <div><dt className='inline font-semibold'>Gets from: </dt><dd className='inline'>{panel.ins.join('; ')}</dd></div>}
                            {panel.outs?.length > 0 && <div><dt className='inline font-semibold'>Sends to: </dt><dd className='inline'>{panel.outs.join('; ')}</dd></div>}
                        </dl>
                    )}
                </div>
            </div>

            {/* Text version of the diagram for screen readers. */}
            <ol className='sr-only'>
                {order.map((id) => <li key={id}>{byId[id].title}: {byId[id].detail}</li>)}
                {edges.map((e) => <li key={`${e.from}-${e.to}-t`}>{byId[e.from].title} to {byId[e.to].title}: {e.label}</li>)}
            </ol>
        </figure>
    )
}

export default FlowDiagram
