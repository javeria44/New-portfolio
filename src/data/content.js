export const profile = {
  name: 'Javeria Sajid',
  title: 'Frontend / React Developer',
  location: 'Sargodha, Pakistan',
  phone: '0328-0383362',
  email: 'javeriasajid808@gmail.com',
  github: 'https://github.com/javeria44',
  githubHandle: 'github.com/javeria44',
  linkedin: 'https://www.linkedin.com/in/javeria-sajid-397548350',
  linkedinHandle: 'linkedin.com/in/javeria-sajid',
  summary:
    "Software Engineering student (6th semester) with 1.5 years of hands-on, self-driven practice building frontend applications using React, JavaScript, and Node.js. Comfortable working across the stack with MongoDB and Python, with a solid grounding in Data Structures & Algorithms and a growing focus on Python-based AI. Active hackathon participant and continuous learner, looking to bring practical, project-tested skills to a frontend/React developer role.",
}

export const skillGroups = [
  {
    label: 'Frontend',
    items: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    label: 'Backend & Database',
    items: ['Node.js', 'Express (basics)', 'MongoDB'],
  },
  {
    label: 'Programming & CS Fundamentals',
    items: ['Python', 'Data Structures & Algorithms'],
  },
  {
    label: 'Emerging Focus',
    items: ['Python for AI', 'Machine Learning basics'],
  },
  {
    label: 'Tools & Workflow',
    items: ['Git', 'GitHub', 'VS Code', 'REST APIs'],
  },
]

// Flat skill list used by the circular, flip-on-click skill cards.
export const skills = [
  { name: 'React.js', icon: 'react', category: 'Frontend', level: 'Advanced', note: 'Component-driven UIs, hooks, and state-driven interfaces.' },
  { name: 'JavaScript', icon: 'js', category: 'Frontend', level: 'Advanced', note: 'ES6+, DOM, async logic, and clean everyday problem solving.' },
  { name: 'HTML', icon: 'html', category: 'Frontend', level: 'Advanced', note: 'Semantic, accessible markup as the base of every build.' },
  { name: 'CSS', icon: 'css', category: 'Frontend', level: 'Advanced', note: 'Layout systems, responsive design, and motion-ready styling.' },
  { name: 'Tailwind CSS', icon: 'tailwind', category: 'Frontend', level: 'Advanced', note: 'Utility-first styling for fast, consistent, scalable UI.' },
  { name: 'Node.js', icon: 'node', category: 'Backend', level: 'Intermediate', note: 'Server-side JavaScript for APIs and app logic.' },
  { name: 'Express', icon: 'express', category: 'Backend', level: 'Intermediate', note: 'Lightweight routing and REST API basics.' },
  { name: 'MongoDB', icon: 'mongodb', category: 'Backend', level: 'Intermediate', note: 'Document-based data storage for full-stack projects.' },
  { name: 'Python', icon: 'python', category: 'Programming', level: 'Intermediate', note: 'Core logic, scripting, and a growing AI/ML focus.' },
  { name: 'DSA', icon: 'dsa', category: 'Programming', level: 'Intermediate', note: 'Data structures & algorithms for efficient problem solving.' },
  { name: 'Git & GitHub', icon: 'github', category: 'Tools', level: 'Advanced', note: 'Version control, collaboration, and clean commit history.' },
  { name: 'REST APIs', icon: 'api', category: 'Tools', level: 'Intermediate', note: 'Consuming and structuring API-driven data flows.' },
  { name: 'VS Code', icon: 'vscode', category: 'Tools', level: 'Advanced', note: 'Daily driver editor, tuned for a fast dev workflow.' },
//   { name: 'Machine Learning', icon: 'ml', category: 'Emerging', level: 'Learning', note: 'Python-based ML fundamentals — an active area of growth.' },//
 ]

export const projects = [
  {
    title: 'App for Interview Prep',
    link: 'https://javeria44.github.io/app-for-interview-prep/',
    linkLabel: 'View live project',
    description:
      'A React-based web application that helps users practice and prepare for job interviews with structured question sets.',
    points: [
      'Built a React-based web application with structured question sets for interview practice.',
      'Designed a responsive, component-based UI focused on clear navigation and a distraction-free practice flow.',
      'Deployed via GitHub Pages, making the tool publicly accessible without any backend setup required.',
    ],
    stack: ['React', 'JavaScript', 'CSS', 'GitHub Pages'],
  },
]

export const certifications = [
  {
    title: 'Certificate of Participation',
    org: 'Transforming Enterprise Hackathon',
    year: '2026',
  },
]

export const hackathons = [
  {
    title: 'Transforming Enterprise Hackathon',
    year: '2026',
    role: 'Participant (Certified)',
    points: [
      'Collaborated in a timed team environment to design and prototype a solution for an enterprise-focused challenge statement.',
    ],
  },
  {
    title: 'CodeSprint LA Hackathon',
    year: '',
    role: 'Participant',
    points: [
      'Practiced rapid problem-solving and frontend implementation under competitive hackathon conditions.',
    ],
  },
]

export const education = {
  degree: 'BS Software Engineering',
  school: 'University of Sargodha',
  expected: 'Expected 2028',
}

export const languages = [
  { name: 'Urdu', level: 'Native' },
  { name: 'English', level: 'Fluent' },
  { name: 'Turkish', level: 'Basic (self-taught)' },
]
