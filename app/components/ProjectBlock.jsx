'use client'
import React, { ViewTransition } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import StatTiles from './StatTiles'
import Icon from './Icon'
import { TechBadges } from './TechLogo'
import Tilt from './motion/Tilt'

const buttonClass = 'inline-flex items-center gap-2 px-6 py-2 border border-black rounded-full text-sm bg-white text-black shadow-[2px_2px_0_#000] hover:bg-lime-300 transition duration-300 dark:border-white dark:shadow-[2px_2px_0_#fff]'

export const ProjectButton = ({ href, children, external = true }) => (
    external
        ? <a href={href} target='_blank' rel='noopener noreferrer' className={buttonClass}>{children}</a>
        : <Link href={href} className={buttonClass}>{children}</Link>
)

export const TechChips = ({ technologies, className = '' }) => (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
        {technologies.map((tech) => (
            <li key={tech} className='px-3 py-1 border border-gray-400 rounded-full text-sm leading-6 dark:border-white/50 dark:text-white/90'>
                {tech}
            </li>
        ))}
    </ul>
)

// Project card: screenshot, dates, two headline numbers and the main tools. The rest is on the details page.
const ProjectBlock = ({ project }) => {
    return (
        <Tilt className='h-full'>
        <article id={project.slug} className='group h-full scroll-mt-24 rounded-xl p-[2px] bg-gray-400 dark:bg-white/50 hover:rgb-ring transition duration-300'>
            <div className='flex flex-col h-full rounded-[10px] overflow-hidden bg-white dark:bg-darkTheme'>
                <Link href={`/work/${project.slug}`} tabIndex={-1} aria-hidden='true' className='relative block aspect-[16/9] overflow-hidden bg-gray-100 border-b border-gray-300 dark:bg-darkHover dark:border-white/30'>
                    <Image src={project.bgImage} alt='' fill sizes='(min-width: 768px) 40vw, 90vw' className='object-cover object-top transition duration-500 group-hover:scale-[1.03]' style={project.bgPosition ? { objectPosition: project.bgPosition } : undefined} />
                    <span className='absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 text-white text-xs'>
                        <Icon name='clock' className='w-3.5 h-3.5' />{project.period}
                    </span>
                </Link>
                <div className='flex flex-col flex-1 p-5 sm:p-6'>
                    <p className='text-xs text-gray-500 dark:text-white/60'>{project.role}</p>
                    <ViewTransition name={`title-${project.slug}`}><h3 className='mt-1 text-xl sm:text-2xl font-semibold leading-tight'>{project.title}</h3></ViewTransition>
                    <p className='mt-2 leading-relaxed text-gray-700 dark:text-white/80'>{project.description}</p>
                    <StatTiles stats={project.stats.slice(0, 2)} compact className='mt-4' />
                    <TechBadges technologies={project.technologies.slice(0, 5)} className='mt-4 mb-6' />
                    <div className='flex flex-wrap gap-3 mt-auto'>
                        <ProjectButton href={`/work/${project.slug}`} external={false}>Details</ProjectButton>
                        {project.demoLink && <ProjectButton href={project.demoLink}>Live demo</ProjectButton>}
                        <ProjectButton href={project.link}>GitHub</ProjectButton>
                    </div>
                </div>
            </div>
        </article>
        </Tilt>
    )
}

export default ProjectBlock
