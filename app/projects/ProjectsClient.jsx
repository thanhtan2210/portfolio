'use client'
import React, { useMemo, useState } from 'react'
import { projects } from '@/assets/projects'
import ProjectBlock from '@/app/components/ProjectBlock'
import SubpageHeader from '@/app/components/SubpageHeader'

const ALL = 'All'

export default function ProjectsClient() {
    const categories = useMemo(() => [ALL, ...new Set(projects.flatMap((p) => p.categories))], [])
    const [filter, setFilter] = useState(ALL)
    const shown = filter === ALL ? projects : projects.filter((p) => p.categories.includes(filter))
    const count = (c) => (c === ALL ? projects.length : projects.filter((p) => p.categories.includes(c)).length)

    return (
        <>
            <SubpageHeader links={[{ href: '/', label: 'Home' }, { href: '/#contact', label: 'Contact' }]} />
            <main className='px-[6%] lg:px-[12%] pt-28 pb-20'>
                <h1 className='text-center text-4xl sm:text-5xl font-Ovo'>All projects</h1>
                <p className='text-center max-w-2xl mx-auto mt-4 text-gray-700 dark:text-white/80'>
                    Solo work, course projects and team projects. Team projects say which part was mine.
                </p>
                <div role='group' aria-label='Filter by area' className='mt-8 flex flex-wrap justify-center gap-2'>
                    {categories.map((c) => (
                        <button key={c} type='button' onClick={() => setFilter(c)} aria-pressed={filter === c}
                            className={`px-4 py-1.5 rounded-full border text-sm transition ${filter === c ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white' : 'border-gray-400 hover:border-black dark:border-white/40 dark:hover:border-white'}`}>
                            {c} <span className='opacity-60'>({count(c)})</span>
                        </button>
                    ))}
                </div>
                <div className='grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-10'>
                    {shown.map((project, i) => (
                        <div key={`${filter}-${project.slug}`} className='card-in' style={{ '--d': `${i * 60}ms` }}><ProjectBlock project={project} /></div>
                    ))}
                </div>
            </main>
        </>
    )
}
