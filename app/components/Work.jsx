import { workData } from '@/assets/assets'
import React from 'react'
import ProjectBlock from './ProjectBlock'

const Work = () => {
    return (
        <section id='work' className='w-full px-[6%] lg:px-[12%] py-10 scroll-mt-20'>
            <h2 className='text-center text-4xl sm:text-5xl'>Projects</h2>
            <p className='text-center max-w-2xl mx-auto mt-4 text-gray-700 dark:text-white/80'>
                Each project is compared with a simple baseline and lists its limitations. Open the details for the method and full results.
            </p>
            <div className='grid md:grid-cols-2 gap-8 my-10'>
                {workData.map((project) => (
                    <ProjectBlock key={project.slug} project={project} />
                ))}
            </div>
        </section>
    )
}

export default Work
