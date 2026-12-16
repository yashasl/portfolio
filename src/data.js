// All page content lives here, so updating the site never means touching layout code.

export const profile = {
  name: 'Yashas L',
  firstName: 'Yashas',
  email: 'yashasl2006@gmail.com',
  location: 'Bengaluru, Karnataka',
  linkedin: 'https://www.linkedin.com/in/yashas-l-799407331/',
  github: 'https://github.com/yashasl',
  roles: ['CSE Student', 'Full-Stack Developer', 'Open Source'],
  lead:
    'I build full-stack web apps and AI-powered tools, from MERN dashboards to RAG pipelines and real-time collaborative systems. Currently studying Computer Science at Don Bosco Institute of Technology, Bengaluru.',
  about:
    "I'm a Computer Science and Engineering student (batch of 2028) at Don Bosco Institute of Technology. I like building things end to end: React front ends, Node and Python back ends, and the data layer underneath. Lately I've been working on retrieval-augmented generation, and on SyncPad, a real-time collaborative editor with a CRDT I wrote from scratch. I'm a founding core member of the Open Source Student Club at DBIT and run Linux as my daily driver.",
}

export const navLinks = ['Home', 'About', 'Skills', 'Experience', 'Project', 'Achievements', 'Education', 'Contact']

export const stats = [
  { value: 9.47, decimals: 2, label: 'CGPA, B.E. CSE' },
  { value: 9, suffix: '+', label: 'Hackathons competed' },
  { value: 2, label: 'Podium finishes' },
  { value: 15, suffix: '+', label: 'Repos on GitHub' },
]

export const info = [
  { icon: 'user', label: 'Name', value: 'Yashas L' },
  { icon: 'mail', label: 'Email', value: 'yashasl2006@gmail.com' },
  { icon: 'pin', label: 'Location', value: 'Bengaluru, Karnataka' },
  { icon: 'cap', label: 'Education', value: 'B.E. CSE (2024–2028), DBIT' },
  { icon: 'bars', label: 'CGPA', value: '9.47 / 10' },
  { icon: 'globe', label: 'Community', value: 'Founding Core Member, OSSC' },
]

export const skillGroups = [
  {
    title: 'Languages',
    items: [
      ['Java', 'Jv', '#E76F00'],
      ['Python', 'Py', '#3776AB'],
      ['C', 'C', '#5C6BC0'],
      ['JavaScript', 'JS', '#F7DF1E', '#111'],
      ['TypeScript', 'TS', '#3178C6'],
    ],
  },
  {
    title: 'Web',
    items: [
      ['HTML5', '5', '#E34F26'],
      ['CSS3', '3', '#1572B6'],
      ['React.js', '⚛', '#20232A', '#61DAFB'],
      ['Node.js', 'N', '#539E43'],
      ['Express.js', 'Ex', '#222'],
      ['MERN Stack', 'M', '#F5A800'],
    ],
  },
  {
    title: 'Backend & Data',
    items: [
      ['Flask', 'Fl', '#111'],
      ['FastAPI', 'Fa', '#009688'],
      ['MongoDB', 'Mg', '#47A248'],
      ['PostgreSQL', 'PG', '#336791'],
      ['SQL', 'SQ', '#00758F'],
      ['Pinecone', 'Pc', '#1C17FF'],
    ],
  },
  {
    title: 'Concepts & Tools',
    items: [
      ['RAG & Semantic Retrieval', 'AI', '#7C3AED'],
      ['CRDTs & WebSockets', '⇄', '#0EA5E9'],
      ['OOP', '{}', '#F59E0B'],
      ['Git & GitHub', 'Gt', '#F05032'],
      ['Docker', 'Dk', '#2496ED'],
      ['Linux', '🐧', '#294172'],
    ],
  },
]

export const experience = [
  {
    icon: 'briefcase',
    title: 'Web Developer Intern',
    tag: 'Stipend-based',
    org: 'LearnDepth Academy',
    when: 'Feb 2026 – Mar 2026',
    points: [
      'Built web application features on the MERN stack and responsive UI components in React.js.',
      'Designed REST APIs with Node.js and Express.js, and handled MongoDB data and CRUD operations.',
    ],
  },
  {
    icon: 'team',
    title: 'Founding Core Member',
    org: 'Open Source Student Club (OSSC), DBIT',
    when: 'Ongoing',
    points: [
      "Worked with the club's core team to build PCMS, a campus maintenance platform, and OpenQz, the college quiz website.",
    ],
    links: [
      ['PCMS live', 'https://pcms.webuildnow.in/'],
      ['OpenQz live', 'https://openqz.webuildnow.in/'],
    ],
  },
]

export const project = {
  name: 'SyncPad',
  repo: 'https://github.com/yashasl/SyncPad',
  summary:
    'A real-time collaborative plain-text editor, like a minimal Google Docs. Everyone with the link edits the same document live, and edits made offline merge cleanly when the connection comes back.',
  features: [
    ['CRDT written from scratch (RGA):', 'every replica converges to the same text whatever order edits arrive in, checked by randomized tests across 3 and 5 replicas.'],
    ['Collaboration UX:', 'live named cursors, presence chips, comment threads anchored to text, per-user undo/redo, and version history with restore.'],
    ['Fast on big documents:', 'block-cached ordering cut a keystroke on a 100,000-character doc from about 22 ms to about 0.2 ms.'],
    ['Hardened by default:', 'protocol validation, Origin checks, rate and size limits, CSP headers and non-root read-only containers, each with a test.'],
  ],
  metrics: [
    ['~0.2 ms', 'per keystroke @100k chars'],
    ['110×', 'faster after optimization'],
    ['0', 'CRDT libraries used'],
  ],
  stack: ['TypeScript', 'React + Vite', 'Node.js', 'WebSockets', 'PostgreSQL', 'Docker', 'Nginx', 'Vitest'],
}

export const achievements = [
  {
    kind: 'gold',
    rank: '1st',
    icon: 'trophy',
    title: 'Winner, IEEE Signal Processing Hackathon',
    text: 'Took first place at Signal Quest, the IEEE Signal Processing Society hackathon at CMRIT.',
  },
  {
    kind: 'bronze',
    rank: '3rd',
    icon: 'medal',
    title: '3rd Place, Vignanotsava 2025',
    text: 'Interdisciplinary Science and Innovation Fest, placing third with an IoT-based radar system.',
  },
]

export const education = [
  { icon: 'cap', title: 'B.E. Computer Science and Engineering', place: 'Don Bosco Institute of Technology, Bengaluru · 2024 – 2028', score: '9.47', unit: 'CGPA' },
  { icon: 'book', title: 'Class 12 (2nd PUC)', place: 'Mangalore Independent PU College · 2022 – 2024', score: '93.17%', unit: 'Percentage' },
  { icon: 'book', title: 'Class 10 (SSLC)', place: 'Royal Public School · 2021 – 2022', score: '96.64%', unit: 'Percentage' },
]
