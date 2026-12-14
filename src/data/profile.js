/**
 * Single source of truth for the hero.
 */
export const profile = {
  firstName: 'Aniket',
  lastName: 'Nayek',

  role: 'Full Stack · Web Developer',
  tagline: 'Freelancer · Open to work',
  location: 'New Delhi, India',

  bio: 'Front-end developer with a full-stack background — React and Tailwind on the surface, Node and MongoDB underneath. Currently at HCLTech, building interfaces that hold up in production.',

  glyphs: {
    city: 'অনিকেত',
    cityAlt: 'अनिकेत',
    page: 'कोडर',
    hello: 'नायक',
  },

  email: 'aniketnayek2837@gmail.com',

  contact: {
    email: 'aniketnayek2837@gmail.com',
    location: 'New Delhi, India',
    links: [
      {
        label: 'GitHub',
        handle: '@aniketnayek07',
        href: 'https://github.com/aniketnayek07',
        external: true,
      },
      {
        label: 'LinkedIn',
        handle: 'in/aniket-nayek06',
        href: 'https://www.linkedin.com/in/aniket-nayek06/',
        external: true,
      },
      {
        label: 'Résumé',
        handle: 'PDF — one page',
        href: '/aniket-nayek-resume.pdf',
        download: true,
      },
    ],
  },

  portrait: '/avatar-cut.png',
  portraitAlt: 'Aniket Nayek',

  nav: [
    { label: 'Home', href: '#home' },
    { label: 'Work', href: '#work' },
    { label: 'Project', href: '#project' },
    { label: 'Contact', href: '#contact' },
  ],

  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/' },
    { label: 'X', href: 'https://x.com/' },
    { label: 'Dribbble', href: 'https://dribbble.com/' },
  ],

  stats: [
    { value: '10K+', label: 'Incidents triaged' },
    { value: '98%', label: 'Documentation accuracy' },
    { value: '23%', label: 'Faster escalation' },
    { value: '200+', label: 'Students reached' },
  ],

  experience: [
    {
      period: 'Mar 2026 — Now',
      title: 'Infrastructure Analyst',
      company: 'HCLTech',
      location: 'Noida, NCR',
      points: [
        'Supported an enterprise ITSM queue handling 10,000+ incidents, including 7,000+ critical-severity cases, keeping categorisation, ownership, escalation and status updates accurate.',
        'Monitored aging and priority incidents across 8 resolver groups, held documentation at 98% accuracy and cut average escalation time by 23%.',
        'Reviewed recurring incident patterns and shared the findings with support teams to tighten troubleshooting and knowledge reuse.',
      ],
    },
    {
      period: 'Jun 2025 — Mar 2026',
      title: 'Graduate Engineer Trainee, Python',
      company: 'HCLTech',
      location: 'Noida, NCR',
      points: [
        'Identified and resolved 10+ application defects through Python development, debugging, code review and technical documentation.',
        'Built and enhanced 3+ small-scale modules with Python and SQL, managing source in Git across development and testing.',
      ],
    },
    {
      period: 'Sep 2022 — Jun 2024',
      title: 'Technical Operations',
      company: 'GDSC, TIIPS',
      location: 'Greater Noida',
      points: [
        'Worked with a 15+ member team to run coding bootcamps, hackathons and talks for 200+ students.',
        'Designed and delivered 5+ workshops on Python, SQL and introductory data analysis.',
      ],
    },
  ],

  projects: [
    {
      name: 'Foxyglove',
      stack: 'React · Tailwind · Node · Express · MongoDB',
      summary:
        'Full-stack build with authentication, role-based access and a MongoDB data layer behind a REST-style Node and Express API.',
      year: '2026',
      href: 'https://foxglove-library.onrender.com/',
    },
    {
      name: 'Event Pulse',
      stack: 'React · Tailwind · Node · Express · MongoDB',
      summary:
        'Full-stack event platform with creation, registration, tracking, authentication and role-based access, backed by a REST-style API and structured MongoDB collections.',
      year: '2025',
      href: 'https://github.com/aniketnayek07/Event-Pulse',
    },
  ],
}
