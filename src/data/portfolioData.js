export const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Profiles', href: '#profiles' },
  { label: 'Milestones', href: '#milestones' },
  { label: 'Contact', href: '#contact' },
];

export const heroData = {
  monogram: 'FN',
  navName: 'Farhan Nawazish',
  name: 'Md Farhan Nawazish',
  status: 'Open to SWE / Full-Stack Internships',
  role: 'Full-Stack Developer · MERN & AI/ML',
  bio: 'Computer Science (AI & ML) undergrad at Quad AI building reliable, user-centric software with React, Node.js, Express, MongoDB, and SQL. Focused on clean architecture, fast interfaces, and real-world impact.',
  email: 'mdfarhannawazish@gmail.com',
  location: 'Patna, Bihar',
  resumeUrl: '/Md_Farhan_Nawazish_Resume.pdf',
};

export const projects = [
  {
    id: 'mandi-sathi',
    title: 'Mandi Sathi',
    subtitle: 'Smart Mandi Price & Farmer Assistant',
    status: 'AgriTech Hackathon · 4th Place',
    statusTone: 'mint',
    previewImage: '/projects/mandi-sathi.png',
    bullets: [
      'Secured 4th place overall at the AgriTech Bihar Hackathon with a farmer-first crop pricing solution.',
      'Surfaces local mandi rates and price trends so farmers can compare markets before selling.',
      'Built a clean, low-bandwidth mobile interface designed for fast access in rural areas.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'Tailwind CSS'],
    liveUrl: 'https://github.com/farhannawazish',
    codeUrl: 'https://github.com/farhannawazish',
    specs: {
      architecture:
        'Client-server React and Express.js application optimized for low-bandwidth rural connectivity, fetching localized crop rates and market comparisons through lightweight REST endpoints.',
      decisions: [
        'Mobile-first OTP/lightweight onboarding flow with cached rate responses for slow networks.',
        'Normalized commodity and district pricing endpoints for fast multi-mandi price comparison.',
        'High-contrast Tailwind CSS interface engineered for outdoor mobile readability.',
      ],
    },
  },
  {
    id: 'book-bound',
    title: 'Book-Bound',
    subtitle: 'Blog Publishing Community Platform',
    status: 'MERN Stack · Community',
    statusTone: 'amber',
    previewImage: '/projects/book-bound.png',
    bullets: [
      'Dual-tier access pairing frictionless public reading with token-authenticated publishing tools.',
      'Relational Mongoose schemas linking authors, posts, multi-level nested comments, and engagement.',
      'JWT-based session verification and bcrypt password hashing isolating private authoring routes.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    liveUrl: 'https://github.com/farhannawazish/book-bound',
    codeUrl: 'https://github.com/farhannawazish/book-bound',
    specs: {
      architecture:
        'Full-stack MERN community publishing platform separating frictionless public read routes from token-authenticated creator workflows backed by MongoDB.',
      decisions: [
        'JWT session verification and bcrypt password hashing to isolate private authoring endpoints.',
        'Relational Mongoose data models linking authors, posts, nested comments, and engagement metrics.',
        'Dual-tier Express middleware enforcing ownership and authentication checks on mutations.',
      ],
    },
  },
  {
    id: 'airdeck',
    title: 'AirDeck',
    subtitle: 'Digital Signage & Presentation Runtime',
    status: 'Digital Signage Platform',
    statusTone: 'amber',
    previewImage: '/projects/airdeck.png',
    bullets: [
      'Browser-based digital signage and deck workspace built for reliable display playback and control.',
      'Modular React component architecture managing slide scheduling, previews, and viewport scaling.',
      'Store-and-forward local caching keeps screens running smoothly across intermittent connections.',
    ],
    tech: ['React.js', 'JavaScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://github.com/farhannawazish',
    codeUrl: 'https://github.com/farhannawazish',
    specs: {
      architecture:
        'Offline-resilient digital signage and deck runtime utilizing a store-and-forward sync model so distributed display clients stay operational even during network drops.',
      decisions: [
        'Store-and-forward browser caching via LocalStorage to persist active decks across disconnects.',
        'Deterministic slide scheduling engine with keyboard navigation and responsive viewport scaling.',
        'Lightweight state diffing and modular React components for crisp, low-overhead rendering.',
      ],
    },
  },
  {
    id: 'tasktrack',
    title: 'TaskTrack',
    subtitle: 'Full-Stack Task & Productivity Manager',
    status: 'Full-Stack Productivity',
    statusTone: 'mint',
    previewImage: '/projects/tasktrack.png',
    bullets: [
      'Full lifecycle task manager to create, update, categorize, prioritize, and batch-delete tasks.',
      'Modular Express.js REST API supporting async mutations, filtering queries, and clean error handling.',
      'Adaptive mobile-first UI built with Tailwind CSS and React hooks for cross-device sync.',
    ],
    tech: ['MongoDB Atlas', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS'],
    liveUrl: 'https://to-do-app-w4gv.onrender.com/',
    codeUrl: 'https://github.com/farhannawazish/to-do-app',
    specs: {
      architecture:
        'Full-stack MERN productivity workspace backed by MongoDB Atlas and a modular Express.js REST API for real-time task lifecycle tracking across desktop and mobile.',
      decisions: [
        'RESTful Express.js API supporting async CRUD mutations, priority filtering, and batch deletion.',
        'Mongoose schema validation paired with standardized JSON error responses.',
        'Responsive Tailwind CSS UI synchronized via React hooks (useState, useEffect).',
      ],
    },
  },
];

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['React.js', 'Tailwind CSS', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Vite'],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Auth'],
  },
  {
    id: 'database-cloud',
    title: 'Database & Cloud',
    items: ['MongoDB Atlas', 'Mongoose', 'Vercel', 'Render'],
  },
  {
    id: 'tools-linux',
    title: 'Tools & Linux',
    items: ['Git', 'GitHub', 'Postman', 'Linux (Ubuntu)', 'C++', 'Python', 'SQL'],
  },
];

export const profiles = [
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    category: 'PROFESSIONAL NETWORK',
    handle: '@farhannawazish',
    highlight: 'B.Tech CSE (AI & ML) undergrad open to SWE and Full-Stack internship roles.',
    url: 'https://www.linkedin.com/in/farhannawazish/',
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    category: 'DSA PRACTICE',
    handle: '@farhannawazish',
    highlight: 'Solving algorithmic problems across arrays, trees, graphs, and dynamic programming.',
    url: 'https://leetcode.com/u/farhannawazish/',
  },
  {
    id: 'github',
    platform: 'GitHub',
    category: 'OPEN SOURCE & PROJECTS',
    handle: '@farhannawazish',
    highlight: 'Shipping full-stack MERN applications, REST APIs, and responsive React interfaces.',
    url: 'https://github.com/farhannawazish',
  },
  {
    id: 'codechef',
    platform: 'CodeChef',
    category: 'COMPETITIVE PROGRAMMING',
    handle: '@farhannawazish',
    highlight: 'Competing in timed contests with a focus on complexity analysis and clean logic.',
    url: 'https://www.codechef.com/users/farhannawazish',
  },
];

export const milestones = [
  {
    id: 'btech-cse',
    title: 'B.Tech CSE (AI & ML)',
    organization: 'National Education Policy (NEP) Tech Institute, Patna, India',
    period: 'Inaugural Batch',
    tag: 'Education',
    description:
      'Pursuing undergraduate Computer Science & Engineering (AI & ML) in Patna, India as part of the Inaugural Batch.',
  },
  {
    id: 'agritech-bihar',
    title: 'AgriTech Bihar Hackathon',
    organization: 'Project: Mandi Sathi',
    period: '4th Place Overall',
    tag: 'Achievement',
    description:
      '4th Place Overall & 3rd in Online Evaluation Round for building Mandi Sathi, a farmer-focused crop pricing platform.',
  },
  {
    id: 'cisco-js',
    title: 'Cisco JavaScript Essentials',
    organization: 'Cisco Networking Academy',
    period: 'Certification',
    tag: 'Certification',
    description:
      'Certified in Modern JavaScript & Core Programming Fundamentals, covering ES6+ syntax, logic, and problem solving.',
  },
];
