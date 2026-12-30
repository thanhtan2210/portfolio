'use client'
import React from 'react'
import Cursor from './Cursor'
import SmoothScroll from './SmoothScroll'

// Site-wide motion that is not tied to one section.
export default function MotionLayer() {
    return (<><SmoothScroll /><Cursor /></>)
}
