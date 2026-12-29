'use client'
import React, { useEffect, useState } from 'react'
import useReducedMotion from './useReducedMotion'

// Types each word, waits, deletes it and moves to the next. Screen readers get the full list once.
export default function Typewriter({ words, typeMs = 70, deleteMs = 40, holdMs = 1600 }) {
    const reduced = useReducedMotion()
    const [index, setIndex] = useState(0)
    const [length, setLength] = useState(words[0].length)
    const [deleting, setDeleting] = useState(false)

    useEffect(() => {
        if (reduced) return
        const word = words[index]
        let delay = deleting ? deleteMs : typeMs
        if (!deleting && length === word.length) delay = holdMs
        const id = setTimeout(() => {
            if (!deleting && length === word.length) setDeleting(true)
            else if (deleting && length === 0) { setDeleting(false); setIndex((index + 1) % words.length) }
            else setLength(length + (deleting ? -1 : 1))
        }, delay)
        return () => clearTimeout(id)
    }, [reduced, words, index, length, deleting, typeMs, deleteMs, holdMs])

    return (
        <>
            <span className='sr-only'>{words.join(', ')}</span>
            <span aria-hidden='true' className='typewriter'>{reduced ? words[0] : words[index].slice(0, length)}</span>
        </>
    )
}
