import React from 'react'

// Logos from Simple Icons (CC0), stored in public/tech/. The SVG is used as a mask and filled with the brand colour.
// Technologies without a logo there get a monogram tile.
const LOGOS = {
    'python': ['python', '3776AB'],
    'duckdb': ['duckdb', 'C9A400'],
    'sql': null,
    'kafka': ['apachekafka', '231F20'],
    'apache kafka': ['apachekafka', '231F20'],
    'spark structured streaming': ['apachespark', 'E25A1C'],
    'apache spark': ['apachespark', 'E25A1C'],
    'scikit-learn': ['scikitlearn', 'F7931E'],
    'mlflow': ['mlflow', '0194E2'],
    'fastapi': ['fastapi', '009688'],
    'docker': ['docker', '2496ED'],
    'docker compose': ['docker', '2496ED'],
    'next.js': ['nextdotjs', '000000'],
    'postgresql': ['postgresql', '4169E1'],
    'mongodb': ['mongodb', '47A248'],
    'streamlit': ['streamlit', 'FF4B4B'],
    'github actions': ['githubactions', '2088FF'],
    'pandas': ['pandas', '150458'],
    'sqlite': ['sqlite', '003B57'],
    'cloudflare r2': ['cloudflare', 'F38020'],
    'pytorch': ['pytorch', 'EE4C2C'],
    '.net': ['dotnet', '512BD4'],
    'c#': ['dotnet', '512BD4'],
    'mqtt': ['mqtt', '660066'],
    'react': ['react', '149ECA'],
    'typescript': ['typescript', '3178C6'],
    'git': ['git', 'F05032'],
    'gemini': ['googlegemini', '8E75B2'],
    'genkit': ['firebase', 'DD2C00'],
    'zod': ['zod', '3E67B1'],
    'kubernetes': ['kubernetes', '326CE5'],
    'prometheus': ['prometheus', 'E6522C'],
    'opentelemetry': ['opentelemetry', '425CC7'],
    'numpy': ['numpy', '4D77CF'],
    'jupyter': ['jupyter', 'F37626'],
    'tailwind css': ['tailwindcss', '06B6D4'],
}

// Monogram colours for tools without a logo.
const MONO = {
    'xgboost': ['XG', '1A9E5C'],
    'lightgbm': ['LG', '6A9C2E'],
    'optuna': ['Op', '2C5FB8'],
    'dagshub': ['DH', 'C0392B'],
    'delta lake': ['Δ', '00ADD4'],
    'sql': ['SQL', '0F766E'],
    'timm': ['tm', 'FF9D00'],
    'sklearn-crfsuite': ['CRF', '7C3AED'],
    'conformalized quantile regression': ['CQR', '9333EA'],
}

export const techInfo = (name) => {
    const key = name.toLowerCase()
    const logo = LOGOS[key]
    if (logo) return { kind: 'logo', file: `/tech/${logo[0]}.svg`, color: `#${logo[1]}` }
    const mono = MONO[key]
    const text = mono ? mono[0] : name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2)
    return { kind: 'mono', text, color: `#${mono ? mono[1] : '64748B'}` }
}

export const TechIcon = ({ name, size = 'w-8 h-8' }) => {
    const info = techInfo(name)
    return (
        <span aria-hidden='true' className={`${size} shrink-0 grid place-items-center rounded-lg bg-white ring-1 ring-black/10 dark:ring-white/20`}>
            {info.kind === 'logo'
                ? <span className='w-[62%] h-[62%]' style={{ backgroundColor: info.color, WebkitMask: `url(${info.file}) center / contain no-repeat`, mask: `url(${info.file}) center / contain no-repeat` }} />
                : <span className='text-[10px] font-bold leading-none' style={{ color: info.color }}>{info.text}</span>}
        </span>
    )
}

// Grid of logo cards; used on project pages and in the skills section.
export const TechGrid = ({ technologies, compact = false }) => (
    <ul className={`grid gap-3 ${compact ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'}`}>
        {technologies.map((tech) => (
            <li key={tech} className='group flex items-center gap-3 rounded-xl border border-gray-300 px-3 py-2 transition duration-300 hover:-translate-y-0.5 hover:border-gray-500 hover:shadow-[3px_3px_0_#000] dark:border-white/30 dark:hover:border-white/70 dark:hover:shadow-[3px_3px_0_#fff]'>
                <TechIcon name={tech} />
                <span className='text-sm leading-snug'>{tech}</span>
            </li>
        ))}
    </ul>
)

// Small chips with a logo, for cards and the timeline.
export const TechBadges = ({ technologies, className = '' }) => (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
        {technologies.map((tech) => (
            <li key={tech} className='flex items-center gap-1.5 pl-1 pr-3 py-0.5 border border-gray-300 rounded-full text-sm leading-6 dark:border-white/40 dark:text-white/90'>
                <TechIcon name={tech} size='w-5 h-5' />
                {tech}
            </li>
        ))}
    </ul>
)
