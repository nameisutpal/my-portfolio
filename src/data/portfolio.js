/**
 * portfolio.js — site copy and links. Swap placeholder URLs when you’re ready to go live.
 */

/** Placeholder social URLs — replace with your real profiles */
const PLACEHOLDER = {
  youtubeMain: 'https://www.youtube.com/@BuildWithUtpal',
  youtubeEducation: 'https://www.youtube.com/@utpalexplains',
  youtubeTechnology: 'https://www.youtube.com/@BuildWithUtpal',
  email: 'utpalkant797@gmail.com',
  github: 'https://github.com/nameisutpal',
  
  liveDemo: 'https://my-portfolio-eta-sandy-6tmova8mfl.vercel.app/',
  linkedin: 'https://www.linkedin.com/in/utpal-kant-tiwary/',
}

/** Static files in Vite `public/` — add `resume.pdf` and optionally set `profilePhoto` */
export const assets = {
  resumePdf: '/resume.pdf',
  profilePhoto: '/profile.png',
}

export const site = {
  name: 'Utpal Kant',
  tagline: 'MCA @ IGNOU · BCA @ BHU · Web · AI & data · Educator-creator',
  location: 'India',
}

export const links = {
  youtube: PLACEHOLDER.youtubeMain,
  youtubeEducation: PLACEHOLDER.youtubeEducation,
  youtubeTechnology: PLACEHOLDER.youtubeTechnology,
  email: `mailto:${PLACEHOLDER.email}?subject=${encodeURIComponent('Portfolio inquiry')}`,
  github: PLACEHOLDER.github,
  linkedin: PLACEHOLDER.linkedin,
}

export const hero = {
  eyebrow: 'Hi, I’m',
  /** Main headline — keep punchy */
  headline: 'Developer, creator, learner.',
  /** One-line positioning */
  subline: 'I ship thoughtful web UI, study AI & data in public, and teach on YouTube.',
  /** Short scannable identity — no long paragraphs */
  bullets: [
    'MCA @ IGNOU · BCA @ Banaras Hindu University',
    'React & frontend engineering',
    'AI-assisted tools & data science (actively leveling up)',
    'Educational creator · teaching · research interests',
  ],
}

export const currentFocusMeta = {
  eyebrow: 'Right now',
  title: 'Current focus',
  subtitle:
    'A snapshot of what I’m practicing and shipping—tight scope, high craft, continuous iteration.',
}

export const currentFocusItems = [
  {
    kicker: 'Build',
    title: 'React development',
    blurb: 'Component architecture, responsive UI, and performance-aware interfaces.',
  },
  {
    kicker: 'Workflow',
    title: 'AI-assisted tools',
    blurb: 'Faster iteration with judgment—prompting, automation, and safe defaults.',
  },
  {
    kicker: 'Study',
    title: 'Data science learning',
    blurb: 'Statistics intuition, visualization, and turning messy inputs into clear stories.',
  },
  {
    kicker: 'Publish',
    title: 'Educational content',
    blurb: 'YouTube explainers that respect the viewer’s time and attention.',
  },
  {
    kicker: 'Craft',
    title: 'Frontend engineering',
    blurb: 'Accessibility, motion, and the details that separate good from great.',
  },
]

export const profile = {
  initials: 'UK',
  intro:
    'I care about craft on the screen and clarity in the classroom. Whether I’m shipping UI, studying data science, or scripting a video, the through-line is the same: learn deeply, explain simply, and keep moving forward.',
}

export const about = {
  title: 'About me',
  eyebrow: 'Background',
  subtitle:
    'From BHU foundations to IGNOU depth—teaching, building, and publishing in parallel.',
  paragraphs: [
    'I’m pursuing a Master of Computer Applications (MCA) through IGNOU while deliberately sharpening web development and the broader technology landscape. My undergraduate BCA at Banaras Hindu University gave me the habit of thinking in systems—structure before syntax, clarity before cleverness.',
    'Alongside coursework, I teach part-time and create content. Explaining ideas to others is my quality bar: if the explanation is fuzzy, the understanding isn’t there yet. I care about software and data science—and about education, geopolitics, history, geography, and the social forces that shape how we live together.',
    'On YouTube I’m growing two complementary channels: one for civic context—politics, history, geography, society, and issues that show up in the real world; another for technology—coding, web development, AI tools, data science, and learning in public as I level up.',
    'Nothing here is “finished on day one”—that’s intentional. I ship, reflect, improve, and repeat—treating every project and every upload as practice for a long-term career at the intersection of engineering, media, and ideas.',
  ],
}

export const journeyMeta = {
  eyebrow: 'Timeline',
  title: 'Journey',
  subtitle:
    'Formal education, parallel teaching, and self-driven builds—layered intentionally rather than rushed.',
}

export const journey = [
  {
    title: 'BCA — Banaras Hindu University',
    kicker: 'Foundation',
    body: 'Undergraduate work at BHU grounded me in computer applications: structured problem-solving, core CS literacy, and the discipline to keep learning after exams end.',
  },
  {
    title: 'MCA — IGNOU (in progress)',
    kicker: 'Graduate study',
    body: 'Pursuing my MCA while balancing real-world projects—distance learning that rewards consistency, documentation, and self-direction.',
  },
  {
    title: 'Part-time teaching',
    kicker: 'Parallel path',
    body: 'Supporting students in a teaching role keeps concepts honest: if I can’t explain it clearly, I go back until the mental model holds.',
  },
  {
    title: 'Web development',
    kicker: 'Hands-on craft',
    body: 'Deepening modern frontend skills—components, responsive layouts, performance, and the small UX details that separate “done” from “delightful.”',
  },
  {
    title: 'YouTube channels',
    kicker: 'Build in public',
    body: 'Two active directions: civic and contextual education on one channel; coding, AI tools, and data learning on the other—both evolving with every upload.',
  },
  {
    title: 'AI & data science',
    kicker: 'Next horizon',
    body: 'Exploring practical AI workflows, statistical intuition, and visualization—bridging curiosity with tools I can responsibly ship and teach.',
  },
]

export const skillsMeta = {
  eyebrow: 'Capability stack',
  title: 'Skills & interests',
  subtitle:
    'Grouped the way I actually work—build, analyze, then teach and publish—so the stack reads like a product org, not a keyword dump.',
}

/** Technology groupings for the Skills section */
export const skillGroups = [
  {
    title: 'Build & interface',
    blurb: 'Shipping polished web experiences with a product mindset.',
    items: [
      { name: 'React', note: 'Composable UI, state, and patterns that scale with the codebase.' },
      { name: 'JavaScript', note: 'Strong fundamentals for readable, maintainable client logic.' },
      { name: 'Tailwind CSS', note: 'Rapid iteration with consistent spacing, type, and color.' },
      { name: 'Frontend development', note: 'Layout, accessibility, motion, and micro-interactions.' },
      { name: 'Web development', note: 'Structure, tooling, and delivery from first paint to deploy.' },
    ],
  },
  {
    title: 'Data & intelligent tools',
    blurb: 'Turning signals into decisions—carefully and transparently.',
    items: [
      { name: 'Data science', note: 'Statistics, visualization, and narrative grounded in evidence.' },
      { name: 'AI tools', note: 'Practical workflows—speed without sacrificing judgment or ethics.' },
    ],
  },
  {
    title: 'Creator & classroom',
    blurb: 'Where clarity meets reach—on camera and in the room.',
    items: [
      { name: 'Content creation', note: 'Research, scripting, pacing, and retention-focused delivery.' },
      { name: 'Research', note: 'Cross-checking sources and building explainers you can trust.' },
      { name: 'Teaching', note: 'Breaking complex topics into steps learners can actually apply.' },
    ],
  },
]

export const creator = {
  eyebrow: 'Creator',
  title: 'YouTube: two lanes, one standard',
  lead:
    'Both channels are live initiatives—content calendars evolve, production gets sharper, and the library keeps growing. Here’s what each lane is built to deliver.',
  channels: [
    {
      title: 'Education & the world we share',
      description:
        'Deep dives and explainers across politics, history, geography, society, and the issues that show up in headlines and in everyday life—framed for curious viewers who want context, not noise.',
      tags: ['Politics', 'History', 'Geography', 'Society', 'Current affairs'],
      href: PLACEHOLDER.youtubeEducation,
      cta: 'Open education channel',
    },
    {
      title: 'Technology & build-in-public',
      description:
        'Coding walkthroughs, web development notes, AI tools that actually save time, and data-science learning logs—transparent progress for anyone studying alongside me.',
      tags: ['Coding', 'Web dev', 'AI tools', 'Data science', 'Learn in public'],
      href: PLACEHOLDER.youtubeTechnology,
      cta: 'Open tech channel',
    },
  ],
}

export const projectsMeta = {
  eyebrow: 'Selected work',
  title: 'Projects',
  subtitle:
    'Selected builds across Windows utilities, games, AI tooling, web apps, analytics, and education.',
}

/**
 * thumbnail: drives gradient + icon treatment in Projects.jsx
 * github / live: placeholder URLs — replace per repository and deployment
 */
export const projects = [
  {
    title: 'SafeSpace PC Cleaner',
    category: 'Windows utility',
    status: 'Microsoft Store certification pending',
    description:
      'A free, local-first storage review utility for Windows. Review exact duplicates, large files and files by modification date; choose supported quarantine, verified cross-drive moves and restoration with local recovery receipts. 85 source regression tests passed (one Windows privilege-related skip). Public installation is pending certification and final Windows testing.',
    tags: ['Windows', 'Python', 'File safety', 'Software QA'],
    thumbnail: 'data',
    image: '/safespace-dashboard.png',
    imageAlt: 'SafeSpace v0.2.3 test-build dashboard before scanning any folders',
    github: 'https://github.com/nameisutpal/SafeSpace-PC-Cleaner-Releases',
    githubLabel: 'Release info',
    live: 'https://safespace-pc-cleaner-utpal.vercel.app/',
    liveLabel: 'Project website',
  },
  {
    title: 'Bangle Bazaar',
    category: 'Android game',
    status: 'Private development build',
    description:
      'A landscape Android puzzle and story game built in Godot. Customers place bangle orders, players solve colour-sorting puzzles and travel to the bazaar. The project emphasizes progression, save compatibility, mobile UX and iteration through playtesting. Current builds are private tests; not yet available on Google Play.',
    tags: ['Godot', 'GDScript', 'Android', 'Game QA'],
    thumbnail: 'game',
    live: 'https://www.linkedin.com/posts/utpal-kant-tiwary_godot-gameplaydevelopment-gamesystems-share-7541806742028894208-SwYS/',
    liveLabel: 'Development log',
  },
  {
    title: 'AI Learning Dashboard',
    category: 'AI Tools',
    status: 'Restricted preview - Vercel sign-in required',
    description:
      'Modern productivity and learning dashboard with study tracking, AI-assisted workflows, analytics cards, and responsive UI.',
    tags: ['React', 'Tailwind', 'AI UI', 'Dashboard'],
    thumbnail: 'ai',
    github: PLACEHOLDER.github,
    live: 'https://ai-learning-dashboard-3dun53o9b-nameisutpals-projects.vercel.app/login',
    liveLabel: 'Open dashboard',
  },
  {
    title: 'School Management System',
    category: 'Web Apps',
    description:
      'Responsive frontend dashboard for school administration with student management, attendance UI, and analytics sections.',
    tags: ['React', 'Tailwind', 'Forms', 'Admin UI'],
    thumbnail: 'web',
    github: PLACEHOLDER.github,
    live: PLACEHOLDER.liveDemo,
  },
  {
    title: 'YouTube Script AI Tool',
    category: 'Creator Tools',
    description:
      'AI-powered content helper for generating YouTube ideas, hooks, titles, and structured script outlines.',
    tags: ['AI', 'React', 'OpenAI', 'Content'],
    thumbnail: 'data',
    github: PLACEHOLDER.github,
    live: PLACEHOLDER.liveDemo,
  },
  {
    title: 'Modern Portfolio Website',
    category: 'Portfolio',
    description:
      'Developer portfolio built with React, Tailwind CSS, and Vite featuring animations, responsive layouts, and creator-focused branding.',
    tags: ['React', 'Vite', 'Tailwind', 'Portfolio'],
    thumbnail: 'education',
    github: PLACEHOLDER.github,
    live: PLACEHOLDER.liveDemo,
  },
]

export const contact = {
  title: 'Let’s build something thoughtful',
  subtitle:
    'Open to collaborations, guest conversations, thoughtful sponsorships, and opportunities that sit at the intersection of education, technology, and media. Drop a note—tell me what you’re working on and the timeline you have in mind.',
  emailDisplay: PLACEHOLDER.email,
}
