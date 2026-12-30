import React from 'react'

// Small line icons (24×24, stroke = currentColor) for flow nodes and feature cards.
const PATHS = {
    database: <><ellipse cx='12' cy='5' rx='8' ry='3' /><path d='M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6' /></>,
    shield: <><path d='M12 3 4 6v6c0 4.4 3.4 8.3 8 9 4.6-.7 8-4.6 8-9V6z' /><path d='m9 12 2 2 4-4' /></>,
    check: <><circle cx='12' cy='12' r='9' /><path d='m8 12 3 3 5-6' /></>,
    chart: <><path d='M4 20V4M4 20h16' /><path d='M8 16v-5M12 16V8M16 16v-3' /></>,
    bolt: <path d='M13 3 5 14h6l-1 7 8-11h-6z' />,
    layers: <><path d='m12 3 9 5-9 5-9-5z' /><path d='m3 13 9 5 9-5' /></>,
    clock: <><circle cx='12' cy='12' r='9' /><path d='M12 7v5l3 2' /></>,
    refresh: <><path d='M20 11a8 8 0 0 0-14-4L4 9M4 13a8 8 0 0 0 14 4l2-2' /><path d='M4 4v5h5M20 20v-5h-5' /></>,
    app: <><rect x='3' y='4' width='18' height='16' rx='2' /><path d='M3 9h18M8 4v5' /></>,
    filter: <path d='M4 5h16l-6 7v6l-4 2v-8z' />,
    workflow: <><rect x='3' y='3' width='7' height='7' rx='1.5' /><rect x='14' y='14' width='7' height='7' rx='1.5' /><path d='M10 6.5h4a3 3 0 0 1 3 3V14' /></>,
    target: <><circle cx='12' cy='12' r='9' /><circle cx='12' cy='12' r='5' /><circle cx='12' cy='12' r='1' /></>,
    lock: <><rect x='5' y='11' width='14' height='10' rx='2' /><path d='M8 11V8a4 4 0 0 1 8 0v3' /></>,
    search: <><circle cx='11' cy='11' r='6' /><path d='m20 20-4.5-4.5' /></>,
    eye: <><path d='M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z' /><circle cx='12' cy='12' r='3' /></>,
    split: <><path d='M12 3v6M12 9l-6 6M12 9l6 6' /><circle cx='6' cy='18' r='3' /><circle cx='18' cy='18' r='3' /></>,
    stream: <><path d='M3 7h12M3 12h18M3 17h9' /><path d='m18 4 3 3-3 3' /></>,
    gauge: <><path d='M4 16a8 8 0 1 1 16 0' /><path d='m12 16 4-5' /><circle cx='12' cy='16' r='1' /></>,
    cloud: <path d='M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z' />,
    box: <><path d='m12 3 8 4.5v9L12 21l-8-4.5v-9z' /><path d='m4 7.5 8 4.5 8-4.5M12 12v9' /></>,
    school: <><path d='m2 9 10-5 10 5-10 5z' /><path d='M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6' /></>,
    briefcase: <><rect x='3' y='7' width='18' height='13' rx='2' /><path d='M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18' /></>,
    code: <path d='m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16' />,
    users: <><circle cx='9' cy='8' r='3.5' /><path d='M2.5 20a6.5 6.5 0 0 1 13 0' /><path d='M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6' /></>,
    flag: <path d='M5 21V4M5 4h11l-2 4 2 4H5' />,
    recycle: <><path d='M7 19H4l3-5M17 19h3l-3-5M10 5l2-2 2 2' /><path d='M7 14 12 5l5 9M7 19h10' /></>,
    play: <path d='M7 5v14l11-7z' />,
    pause: <path d='M8 5v14M16 5v14' />,
    plus: <path d='M12 5v14M5 12h14' />,
    minus: <path d='M5 12h14' />,
}

const Icon = ({ name, className = 'w-5 h-5' }) => (
    <svg viewBox='0 0 24 24' aria-hidden='true' className={className} fill='none' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round'>
        {PATHS[name] ?? PATHS.box}
    </svg>
)

export default Icon
