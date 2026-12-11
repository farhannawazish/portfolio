export const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Profiles', href: '#profiles' },
  { label: 'Milestones', href: '#milestones' },
  { label: 'Contact', href: '#contact' },
];

export const heroData = {
  brand: 'Farhan Nawazish',
  name: 'Md Farhan Nawazish',
  status: 'Open to SWE / Full-Stack Internships',
  role: 'Full-Stack Developer · MERN & AI/ML',
  bio: 'Computer Science (AI & ML) undergrad at Quad AI building reliable, user-centric software with React, Node.js, Express, MongoDB, and SQL. Focused on clean architecture, fast interfaces, and real-world impact.',
  email: 'mdfarhannawazish@gmail.com',
  location: 'Patna, India',
  resumeUrl: '/Md_Farhan_Nawazish_Resume.pdf',
  quickInfo: [
    { label: 'Location', value: 'Patna, India' },
    { label: 'Focus', value: 'MERN Stack & AI/ML' },
    { label: 'Latest', value: '4th Place · AgriTech Bihar' },
  ],
};

export const projects = [
  {
    id: 'mandi-sathi',
    title: 'Mandi Sathi',
    subtitle: 'Smart Mandi Price & Farmer Assistant',
    status: 'AgriTech Hackathon · 4th Place',
    statusTone: 'mint',
    previewImage: '/projects/mandi-sathi.png',
    summary: 'Farmer-first mandi pricing platform helping compare local crop rates on low-bandwidth mobile.',
    tech: ['React', 'Node.js', 'Express', 'Tailwind CSS'],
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
    summary: 'MERN community blog platform with public reading, nested comments, and JWT-secured publishing.',
    tech: ['React', 'Node.js', 'MongoDB', 'JWT'],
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
    summary: 'Offline-resilient digital signage deck runtime with store-and-forward caching and scheduling.',
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'Vite'],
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
    summary: 'MERN task manager with priority filtering, batch actions, and modular Express REST APIs.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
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
