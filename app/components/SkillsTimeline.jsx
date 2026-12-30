'use client'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { projects } from '@/assets/projects'
import Icon from './Icon'
import { TechBadges, TechIcon } from './TechLogo'
import Reveal from './motion/Reveal'

// Same groups as the Skills section of the CV; every item is used in at least one entry of the timeline.
const skills = [
    { group: 'Languages', items: ['Python', 'SQL', 'TypeScript', 'C#'] },
    { group: 'Data', items: ['pandas', 'DuckDB', 'Apache Kafka', 'Apache Spark', 'Delta Lake', 'PostgreSQL', 'MongoDB'] },
    { group: 'Machine learning', items: ['scikit-learn', 'XGBoost', 'LightGBM', 'PyTorch', 'MLflow', 'Optuna'] },
    { group: 'Delivery', items: ['FastAPI', 'Next.js', 'React', 'Docker', 'Streamlit', 'GitHub Actions', 'MQTT'] },
]

// Names used in project data that mean the same skill.
const ALIAS = {
    'kafka': 'apache kafka',
    'spark structured streaming': 'apache spark',
    'docker compose': 'docker',
    '.net': 'c#',
}
const norm = (t) => ALIAS[t.toLowerCase()] ?? t.toLowerCase()

const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 }
const startOf = (period) => {
    const [m, y] = period.split(/\s+/)
    return new Date(Number(y), MONTHS[m] ?? 0)
}

const otherEntries = [
    {
        id: 'mytegami',
        kind: 'work',
        period: 'May 2025 – Aug 2025',
        title: 'Backend Developer Intern, MyTegami.win',
        subtitle: 'Remote',
        points: [
            'Designed the backend AI generation workflow of a bilingual cover-letter platform (Genkit, Gemini, TypeScript) and guided its implementation.',
            'Defined Zod schemas so that model outputs arrived in a fixed structure the product could use directly.',
            'Helped ship support for 14 languages and 5 writing tones.',
        ],
        tech: ['TypeScript', 'Genkit', 'Gemini', 'Zod'],
    },
    {
        id: 'hcmut',
        kind: 'school',
        period: 'Oct 2022 – Nov 2027',
        title: 'HCMUT, Vietnam National University HCMC',
        subtitle: 'B.Sc. Computer Science, major in Data Engineering and Big Data (expected Nov 2027)',
        points: [],
        tech: ['Python', 'SQL', 'C#'],
    },
]

const KIND_ICON = { work: 'briefcase', school: 'school', project: 'code' }

const SkillsTimeline = () => {
    const [skill, setSkill] = useState(null)
    const [open, setOpen] = useState(null)
    const listRef = useRef(null)

    // The coloured line fills down the timeline as it scrolls past the middle of the screen.
    useEffect(() => {
        const list = listRef.current
        if (!list) return
        let raf = 0
        const update = () => {
            const r = list.getBoundingClientRect()
            const mid = window.innerHeight * 0.6
            const fill = Math.max(0, Math.min(1, (mid - r.top) / r.height))
            list.style.setProperty('--fill', fill.toFixed(3))
        }
        const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
        update()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
    }, [])

    const entries = useMemo(() => {
        const fromProjects = projects.map((p) => ({
            id: p.slug,
            kind: 'project',
            period: p.period,
            title: p.title,
            subtitle: p.role,
            points: [p.description],
            tech: p.technologies,
            image: p.bgImage,
            href: `/work/${p.slug}`,
        }))
        return [...fromProjects, ...otherEntries].sort((a, b) => startOf(b.period) - startOf(a.period))
    }, [])

    const uses = (entry, s) => entry.tech.some((t) => norm(t) === norm(s))
    const usedBy = (s) => entries.filter((e) => uses(e, s)).length

    return (
        <section id='skills' className='w-full px-[6%] lg:px-[12%] py-10 scroll-mt-20'>
            <h4 className='text-center mb-2 text-lg font-Ovo'>Skills & experience</h4>
            <h2 className='text-center text-4xl sm:text-5xl'>What I work with</h2>
            <p className='text-center max-w-2xl mx-auto mt-4 text-gray-700 dark:text-white/80'>
                Hover a skill to light up where I used it. Hover or tap an entry to open it.
            </p>

            <div className='grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-16 mt-14 mb-10'>
                <div className='lg:sticky lg:top-24 self-start'>
                    <h3 className='text-2xl font-semibold mb-6'>Skills</h3>
                    <dl className='space-y-6'>
                        {skills.map(({ group, items }) => (
                            <div key={group}>
                                <dt className='font-semibold mb-2 text-gray-700 dark:text-white/90'>{group}</dt>
                                <dd>
                                    <ul className='flex flex-wrap gap-2'>
                                        {items.map((s) => (
                                            <li key={s}>
                                                <button type='button'
                                                    onPointerEnter={() => setSkill(s)} onPointerLeave={() => setSkill(null)}
                                                    onFocus={() => setSkill(s)} onBlur={() => setSkill(null)}
                                                    onClick={() => setSkill(skill === s ? null : s)}
                                                    className={`rounded-full p-[2px] transition ${skill === s ? 'rgb-ring' : 'bg-gray-300 dark:bg-white/30'}`}>
                                                    <span className='flex items-center gap-1.5 rounded-full bg-white dark:bg-darkTheme pl-1 pr-3 py-0.5 text-sm leading-6'>
                                                        <TechIcon name={s} size='w-5 h-5' />
                                                        {s}
                                                        <span className='text-xs text-gray-500 dark:text-white/50'>{usedBy(s)}</span>
                                                    </span>
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </dd>
                            </div>
                        ))}
                    </dl>
                    <p className='mt-6 text-xs text-gray-500 dark:text-white/60'>The small number is how many timeline entries use the skill.</p>
                </div>

                <div>
                    <h3 className='text-2xl font-semibold mb-6'>Timeline</h3>
                    <ol ref={listRef} className='relative'>
                        <span aria-hidden='true' className='absolute left-[19px] top-2 bottom-2 w-[2px] bg-gray-300 dark:bg-white/25' />
                        <span aria-hidden='true' className='timeline-fill absolute left-[19px] top-2 bottom-2 w-[2px]' />
                        {entries.map((e) => {
                            const match = skill && uses(e, skill)
                            const dim = skill && !match
                            const isOpen = open === e.id || match
                            return (
                                <Reveal as='li' key={e.id} className={`relative pl-14 pb-6 last:pb-0 transition duration-300 ${dim ? 'opacity-35' : ''}`}
                                    onPointerEnter={() => setOpen(e.id)} onPointerLeave={(ev) => { if (ev.pointerType === 'mouse') setOpen(null) }}>
                                    <span aria-hidden='true' className={`absolute left-0 top-1 grid place-items-center w-10 h-10 rounded-full p-[2px] transition ${isOpen ? 'rgb-ring rgb-glow' : 'bg-gray-300 dark:bg-white/30'}`}>
                                        <span className='grid place-items-center w-full h-full rounded-full bg-white dark:bg-darkTheme'>
                                            <Icon name={KIND_ICON[e.kind]} className='w-[18px] h-[18px]' />
                                        </span>
                                    </span>
                                    <div className={`rounded-2xl p-[2px] transition duration-300 ${isOpen ? 'rgb-ring' : 'bg-gray-200 dark:bg-white/15'}`}>
                                        <div className='rounded-[14px] bg-white dark:bg-darkTheme px-5 py-4'>
                                            <button type='button' onClick={() => setOpen(open === e.id ? null : e.id)} aria-expanded={isOpen} className='w-full text-left'>
                                                <p className='text-sm text-gray-600 dark:text-white/70'>{e.period}</p>
                                                <h4 className='font-semibold leading-snug mt-0.5'>{e.title}</h4>
                                                <p className='text-sm text-gray-600 dark:text-white/70'>{e.subtitle}</p>
                                            </button>
                                            <div className={`grid transition-all duration-500 ${isOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'}`}>
                                                <div className='overflow-hidden'>
                                                    <div className={e.image ? 'grid sm:grid-cols-[1fr_190px] gap-4 items-start' : ''}>
                                                        <div>
                                                            {e.points.length > 0 && (
                                                                <ul className='list-disc pl-5 space-y-1 text-gray-700 leading-relaxed dark:text-white/80'>
                                                                    {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                                                                </ul>
                                                            )}
                                                            <TechBadges technologies={e.tech} className='mt-3' />
                                                            {e.href && (
                                                                <Link href={e.href} className='inline-block mt-3 text-sm underline underline-offset-2 hover:text-black dark:hover:text-white'>Project details →</Link>
                                                            )}
                                                        </div>
                                                        {e.image && (
                                                            // eslint-disable-next-line @next/next/no-img-element
                                                            <img src={e.image} alt='' loading='lazy' className='w-full aspect-[16/10] object-cover object-top rounded-lg border border-gray-200 dark:border-white/20' />
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Reveal>
                            )
                        })}
                    </ol>
                </div>
            </div>
        </section>
    )
}

export default SkillsTimeline
