import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import StatTiles from './StatTiles'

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

// Home-page card: the screenshot, two headline numbers and the main tools. The rest is on the details page.
const ProjectBlock = ({ project }) => {
    return (
        <article id={project.slug} className='scroll-mt-24 flex flex-col border border-gray-400 rounded-xl overflow-hidden dark:border-white/50'>
            <Link href={`/work/${project.slug}`} tabIndex={-1} aria-hidden='true' className='relative block aspect-[16/9] bg-gray-100 border-b border-gray-300 dark:bg-darkHover dark:border-white/30'>
                <Image src={project.bgImage} alt='' fill sizes='(min-width: 768px) 40vw, 90vw' className='object-cover object-top' />
            </Link>
            <div className='flex flex-col flex-1 p-5 sm:p-6'>
                <h3 className='text-xl sm:text-2xl font-semibold leading-tight'>{project.title}</h3>
                <p className='mt-2 leading-relaxed text-gray-700 dark:text-white/80'>{project.description}</p>
                <StatTiles stats={project.stats.slice(0, 2)} compact className='mt-4' />
                <TechChips technologies={project.technologies.slice(0, 5)} className='mt-4 mb-6' />
                <div className='flex flex-wrap gap-3 mt-auto'>
                    <ProjectButton href={`/work/${project.slug}`} external={false}>Details</ProjectButton>
                    {project.demoLink && <ProjectButton href={project.demoLink}>Live demo</ProjectButton>}
                    <ProjectButton href={project.link}>GitHub</ProjectButton>
                </div>
            </div>
        </article>
    )
}

export default ProjectBlock
