import { featuredProjects, projects } from '@/assets/projects'
import React from 'react'
import ProjectBlock, { ProjectButton } from './ProjectBlock'
import Reveal from './motion/Reveal'

// Home page: the six featured projects (the same repositories are pinned on GitHub). All projects are on /projects.
const Work = () => {
    return (
        <section id='work' className='w-full px-[6%] lg:px-[12%] py-10 scroll-mt-20'>
            <Reveal><h2 className='text-center text-4xl sm:text-5xl'>Featured projects</h2></Reveal>
            <p className='text-center max-w-2xl mx-auto mt-4 text-gray-700 dark:text-white/80'>
                Each project is compared with a simple baseline and lists its limitations. Open the details for the architecture, results and a demo.
            </p>
            <div className='grid md:grid-cols-2 gap-8 my-10'>
                {featuredProjects.slice(0, 6).map((project, i) => (
                    <Reveal key={project.slug} delay={(i % 2) * 90}><ProjectBlock project={project} /></Reveal>
                ))}
            </div>
            <div className='flex justify-center'>
                <ProjectButton href='/projects' external={false}>See all {projects.length} projects →</ProjectButton>
            </div>
        </section>
    )
}

export default Work
