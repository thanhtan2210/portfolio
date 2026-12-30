'use client'
import Link from 'next/link'
import React, { ViewTransition } from 'react'
import Reveal from '@/app/components/motion/Reveal'
import { projects } from '@/assets/projects'
import FlowDiagram from '@/app/components/FlowDiagram'
import ResultChart from '@/app/components/ResultChart'
import StatTiles from '@/app/components/StatTiles'
import ComparisonBars from '@/app/components/ComparisonBars'
import FeatureGrid from '@/app/components/FeatureGrid'
import Gallery from '@/app/components/Gallery'
import Icon from '@/app/components/Icon'
import SubpageHeader from '@/app/components/SubpageHeader'
import { TechGrid } from '@/app/components/TechLogo'
import { ProjectButton } from '@/app/components/ProjectBlock'

const Section = ({ id, title, lead, children }) => (
    <Reveal as='section' id={id} className='mt-16 scroll-mt-24'>
        <h2 className='text-2xl sm:text-3xl font-Ovo'>{title}</h2>
        {lead && <p className='mt-2 max-w-3xl text-gray-600 dark:text-white/70'>{lead}</p>}
        <div className='mt-6'>{children}</div>
    </Reveal>
)

const OVERVIEW = [
    { key: 'what', label: 'What it does', icon: 'search' },
    { key: 'goal', label: 'End goal', icon: 'flag' },
    { key: 'users', label: 'Who uses it', icon: 'users' },
    { key: 'reuse', label: 'Who can reuse it', icon: 'recycle' },
]

const TOC = [
    ['overview', 'Overview'],
    ['flow', 'Architecture'],
    ['results', 'Results'],
    ['assessment', 'Strengths & weaknesses'],
    ['features', 'Key features'],
    ['tech', 'Technologies'],
    ['demo', 'Demo'],
]

const ProjectDetailsClient = ({ project }) => {
    const i = projects.findIndex((p) => p.slug === project.slug)
    const prev = projects[(i - 1 + projects.length) % projects.length]
    const next = projects[(i + 1) % projects.length]

    return (
        <>
            <SubpageHeader links={[{ href: '/', label: 'Home' }, { href: '/projects', label: 'All projects' }]} />
            <main className='px-[6%] lg:px-[12%] pt-28 pb-20'>
                {/* Title */}
                <header className='max-w-4xl'>
                    <ul className='flex flex-wrap gap-2 mb-4 text-xs'>
                        <li className='flex items-center gap-1.5 px-3 py-1 rounded-full bg-black text-white dark:bg-white dark:text-black'>
                            <Icon name='clock' className='w-3.5 h-3.5' />{project.period}
                        </li>
                        <li className='px-3 py-1 rounded-full border border-gray-400 dark:border-white/50'>{project.role}</li>
                        {project.categories.map((c) => (
                            <li key={c} className='px-3 py-1 rounded-full border border-gray-300 text-gray-600 dark:border-white/30 dark:text-white/70'>{c}</li>
                        ))}
                    </ul>
                    <ViewTransition name={`title-${project.slug}`}><h1 className='text-3xl md:text-5xl font-Ovo leading-tight'>{project.title}</h1></ViewTransition>
                    <p className='mt-4 text-lg text-gray-700 dark:text-white/80'>{project.description}</p>
                    <div className='flex flex-wrap gap-3 mt-6'>
                        <ProjectButton href={project.link}>GitHub</ProjectButton>
                        {project.demoLink && <ProjectButton href={project.demoLink}>Live demo</ProjectButton>}
                    </div>
                </header>

                <nav aria-label='On this page' className='mt-10 flex flex-wrap gap-2 text-sm'>
                    {TOC.map(([id, label]) => (
                        <a key={id} href={`#${id}`} className='px-3 py-1 rounded-full border border-gray-300 hover:border-black hover:bg-lime-100 dark:border-white/30 dark:hover:border-white dark:hover:bg-white/10 transition'>{label}</a>
                    ))}
                </nav>

                <Section id='overview' title='Overview'>
                    <ul className='grid sm:grid-cols-2 gap-4'>
                        {OVERVIEW.map(({ key, label, icon }) => (
                            <li key={key} className='flex gap-4 rounded-2xl border border-gray-300 dark:border-white/30 p-5'>
                                <span className='grid place-items-center shrink-0 w-10 h-10 rounded-xl bg-lime-200 text-black'>
                                    <Icon name={icon} />
                                </span>
                                <div>
                                    <h3 className='font-semibold'>{label}</h3>
                                    <p className='mt-1 leading-relaxed text-gray-700 dark:text-white/80'>{project.overview[key]}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                    {project.myPart && (
                        <p className='mt-4 rounded-2xl border-l-4 border-[#2a78d6] bg-blue-50 dark:bg-white/5 px-5 py-4 leading-relaxed'>{project.myPart}</p>
                    )}
                </Section>

                <Section id='flow' title='Architecture' lead='Hover or tap a step to light up the path that feeds it; hover an arrow to see what travels on it.'>
                    <FlowDiagram flow={project.flow} />
                </Section>

                <Section id='results' title='Results'>
                    <StatTiles stats={project.stats} />
                    <div className='mt-6'>
                        <ComparisonBars plain={project.plain} />
                    </div>
                    {project.chart ? (
                        <div className='mt-6 grid lg:grid-cols-5 gap-8 items-start'>
                            <div className='lg:col-span-3 min-w-0'>
                                <ResultChart chart={project.chart} />
                            </div>
                            <p className='lg:col-span-2 text-gray-700 dark:text-white/80 leading-relaxed'>{project.impact}</p>
                        </div>
                    ) : (
                        <p className='mt-6 max-w-3xl text-gray-700 dark:text-white/80 leading-relaxed'>{project.impact}</p>
                    )}
                </Section>

                <Section id='assessment' title='Strengths & weaknesses'>
                    <div className='grid md:grid-cols-2 gap-6'>
                        <div className='rounded-2xl border border-emerald-300 bg-emerald-50/60 dark:border-emerald-400/40 dark:bg-emerald-400/5 p-5'>
                            <h3 className='flex items-center gap-2 font-semibold text-emerald-800 dark:text-emerald-300'><Icon name='check' />What works well</h3>
                            <ul className='mt-3 space-y-2'>
                                {project.strengths.map((s) => (
                                    <li key={s} className='flex gap-2 leading-relaxed text-gray-800 dark:text-white/85'><span aria-hidden='true' className='mt-2.5 w-1.5 h-1.5 shrink-0 rounded-full bg-emerald-600' />{s}</li>
                                ))}
                            </ul>
                        </div>
                        <div className='rounded-2xl border border-amber-300 bg-amber-50/60 dark:border-amber-400/40 dark:bg-amber-400/5 p-5'>
                            <h3 className='flex items-center gap-2 font-semibold text-amber-800 dark:text-amber-300'><Icon name='flag' />Not solved yet</h3>
                            <ul className='mt-3 space-y-2'>
                                {project.weaknesses.map((s) => (
                                    <li key={s} className='flex gap-2 leading-relaxed text-gray-800 dark:text-white/85'><span aria-hidden='true' className='mt-2.5 w-1.5 h-1.5 shrink-0 rounded-full bg-amber-600' />{s}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </Section>

                <Section id='features' title='Key features'>
                    <FeatureGrid features={project.features} />
                </Section>

                <Section id='tech' title='Technologies'>
                    <TechGrid technologies={project.technologies} />
                </Section>

                <Section id='demo' title='Demo'>
                    <Gallery items={project.gallery} title={project.title} />
                    <div className='flex flex-wrap gap-3 mt-6'>
                        <ProjectButton href={project.link}>Source on GitHub</ProjectButton>
                        {project.demoLink && <ProjectButton href={project.demoLink}>Open the live demo</ProjectButton>}
                    </div>
                </Section>

                <nav aria-label='More projects' className='mt-20 grid sm:grid-cols-2 gap-4'>
                    {[['Previous', prev], ['Next', next]].map(([label, p]) => (
                        <Link key={label} href={`/work/${p.slug}`} className={`group rounded-2xl p-[2px] bg-gray-300 dark:bg-white/30 hover:rgb-ring transition ${label === 'Next' ? 'sm:text-right' : ''}`}>
                            <span className='block h-full rounded-[14px] bg-white dark:bg-darkTheme px-5 py-4'>
                                <span className='block text-xs text-gray-500 dark:text-white/60'>{label} project</span>
                                <span className='block mt-1 font-semibold'>{p.title}</span>
                            </span>
                        </Link>
                    ))}
                </nav>
            </main>
        </>
    )
}

export default ProjectDetailsClient
