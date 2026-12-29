import Image from 'next/image'
import Link from 'next/link'
import { assets } from '@/assets/assets'
import Reveal from './motion/Reveal'
import React from 'react'
import Icon from './Icon'

// Each habit links to the project that shows it.
const habits = [
    {
        icon: 'target',
        title: 'Compare with a simple baseline',
        text: 'A model only counts if it beats the obvious guess, such as "same hour last week" or "always no rain".',
        proof: { label: 'NYC taxi: 40% lower error than last week\'s count', href: '/work/nyc-taxi-demand-forecasting' },
    },
    {
        icon: 'search',
        title: 'Suspect leakage when results look too good',
        text: 'A score that is too good is a bug until proven otherwise.',
        proof: { label: 'Churn: a reported 0.999 AUC was really 0.859', href: '/work/automl-churn-prediction' },
    },
    {
        icon: 'flag',
        title: 'Say what does not work',
        text: 'Every project lists its weak points next to its results.',
        proof: { label: 'Rainline: heavy rain is still often missed', href: '/work/rainfall-forecast-calibration' },
    },
]

const films = ['Interstellar', 'Dune', 'Anime']

const About = () => {
    return (
        <section id='about' className='w-full px-[6%] lg:px-[12%] py-10 scroll-mt-20'>
            <Reveal><h2 className='text-center text-4xl sm:text-5xl'>About me</h2></Reveal>

            <Reveal><div className='flex w-full flex-col lg:flex-row items-center gap-12 lg:gap-16 mt-12'>
                <Image src={assets.user_image} alt='Phan Thanh Tan' className='w-56 sm:w-64 rounded-3xl' />
                <div className='flex-1'>
                    <p>
                        I like the whole path from raw data to something people can use: collecting it, checking it, modelling it and putting it in an app. My projects use public data and list their limitations next to their results. In 2025 I also worked as a backend intern on an AI cover-letter product.
                    </p>
                    <div className='mt-6 rounded-2xl border border-gray-300 dark:border-white/30 p-5'>
                        <h3 className='flex items-center gap-2 font-semibold'><Icon name='play' className='w-4 h-4' />Outside code</h3>
                        <p className='mt-1 text-gray-700 dark:text-white/80 leading-relaxed'>
                            I like science-fiction films and anime.
                        </p>
                        <ul className='mt-3 flex flex-wrap gap-2'>
                            {films.map((f) => (
                                <li key={f} className='px-3 py-1 rounded-full bg-gray-100 text-sm dark:bg-white/10'>{f}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div></Reveal>

            <Reveal><h3 className='mt-16 text-2xl font-semibold'>How I work</h3>
            <ul className='mt-6 grid md:grid-cols-3 gap-4'>
                {habits.map((h) => (
                    <li key={h.title} className='rounded-2xl p-[2px] bg-gray-300 dark:bg-white/30 hover:rgb-ring transition duration-300'>
                        <div className='flex flex-col h-full rounded-[14px] bg-white dark:bg-darkTheme p-5'>
                            <span className='grid place-items-center w-11 h-11 rounded-xl bg-black text-white dark:bg-white dark:text-black'>
                                <Icon name={h.icon} className='w-6 h-6' />
                            </span>
                            <h4 className='mt-4 font-semibold leading-snug'>{h.title}</h4>
                            <p className='mt-1 text-sm leading-relaxed text-gray-700 dark:text-white/80'>{h.text}</p>
                            <Link href={h.proof.href} className='mt-auto pt-4 text-sm underline underline-offset-2 hover:text-black dark:hover:text-white'>
                                {h.proof.label} →
                            </Link>
                        </div>
                    </li>
                ))}
            </ul></Reveal>

            <h3 className='mt-16 text-2xl font-semibold'>Currently researching</h3>
            <Reveal><div className='mt-6 rounded-2xl border border-gray-300 dark:border-white/30 p-5 sm:p-6 flex flex-col sm:flex-row gap-5'>
                <span className='grid place-items-center shrink-0 w-11 h-11 rounded-xl bg-lime-200 text-black'>
                    <Icon name='layers' className='w-6 h-6' />
                </span>
                <div>
                    <p className='text-sm text-gray-600 dark:text-white/70'>Jun 2026 – present · independent research · private repository</p>
                    <h4 className='mt-1 font-semibold'>Gradient conflicts in continual multi-task learning</h4>
                    <p className='mt-2 leading-relaxed text-gray-700 dark:text-white/80'>
                        When a model keeps learning new tasks, the update for the new data, the replay of old data and the protection of old knowledge (EWC) can pull in different directions. I am studying how these updates interact, on Continual MultiMNIST-5 and Online Retail II-6.
                    </p>
                    <p className='mt-2 text-sm leading-relaxed text-gray-600 dark:text-white/70'>
                        The pipeline is ready: checksummed datasets, leakage checks, an analysis plan registered in advance, and a test set that opens only after training. The experiments have not started, so there are no results yet.
                    </p>
                </div>
            </div></Reveal>
        </section>
    )
}

export default About
