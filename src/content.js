// Every word on the site lives here. Edit this file to update the portfolio.
import nxtTrendz from './assets/nxt-trendz.webp';
import nxtWatch from './assets/nxt-watch.webp';
import passwordManager from './assets/password-manager.webp';

// The agent id is public: Nexora only answers on domains the agent allows.
export const AGENT = {
  id: 'agt_aDQXZgH9X5kB0ZHqkesuHPJo',
  script: 'https://nexora-server-3xl5.onrender.com/widget.js',
};

export const PERSON = {
  name: 'Vijay Simha Reddy',
  email: 'vijaysimha1007@gmail.com',
  phone: '+91 8184970731',
  city: 'Hyderabad, India',
  linkedin: 'https://www.linkedin.com/in/vijay-simha-reddy007/',
  github: 'https://github.com/Vijay-simha-reddy/',
  resume: '/VijaySimhaReddyDacharam.pdf',
};

export const NAV = [
  { label: 'Nexora', href: '#nexora' },
  { label: 'Projects', href: '#projects' },
  { label: 'Background', href: '#background' },
  { label: 'Contact', href: '#contact' },
];

// In an answer, text between == and == is highlighted.
export const ANSWERS = [
  {
    question: 'What have you built?',
    answer:
      'Most recently ==Nexora, a platform for creating AI agents==. Before that, a password manager with its own backend, plus a shop and a video app in React.',
    sources: [
      { label: 'Nexora', href: '#nexora' },
      { label: 'Projects', href: '#projects' },
    ],
  },
  {
    question: 'Where do you work?',
    answer:
      'I’m an ==Associate Software Engineer at InnoWorks Software Solutions==, full-time since September 2024. I build chatbots, RAG features and the interfaces around them.',
    sources: [{ label: 'Experience', href: '#background' }],
  },
  {
    question: 'Have you worked with RAG?',
    answer:
      'Yes, at work and in Nexora. ==Nexora answers from uploaded documents and cites its sources==, so you can check where a reply came from.',
    sources: [
      { label: 'Nexora', href: '#nexora' },
      { label: 'Experience', href: '#background' },
    ],
  },
  {
    question: 'How do I reach you?',
    answer:
      'Email is best: ==vijaysimha1007@gmail.com==. You can also use the form on this page, or message me on LinkedIn.',
    sources: [{ label: 'Contact', href: '#contact' }],
  },
];

export const NEXORA = {
  url: 'https://nexora-webapp-delta.vercel.app',
  film: '/media/nexora-film.mp4',
  poster: '/media/nexora-poster.webp',
  facts: [
    { term: 'Knowledge', detail: 'Answers from uploaded documents using RAG, with the sources cited.' },
    { term: 'Models', detail: 'Works with OpenAI, OpenRouter, Hugging Face and Groq.' },
    { term: 'Tools', detail: 'Connects to external tools through MCP.' },
    { term: 'Deployment', detail: 'Goes live on any website with one script tag.' },
  ],
  stack: 'Next.js, Node.js, Parse Server, MongoDB',
};

export const PROJECTS = [
  {
    name: 'Password Manager',
    summary:
      'A full-stack app for storing and organising logins. I built the sign-up and login flow, the dashboard and the API behind them.',
    stack: 'React, Node.js, Express, MongoDB, JWT, bcrypt',
    image: passwordManager,
    alt: 'Password Manager login screen',
    // The live demo returned a 500 error on 31 Dec 2026. Once it is fixed, add:
    // live: 'https://password-manager-app-one.vercel.app/',
  },
  {
    name: 'Nxt Watch',
    summary:
      'A video app modelled on YouTube, with trending and gaming categories, search, saved videos, and light and dark themes.',
    stack: 'React, Context API, React Router, REST APIs, JWT',
    image: nxtWatch,
    alt: 'Nxt Watch home page with a grid of videos',
    live: 'https://nxtwatch7vijay.ccbp.tech/login',
    demo: 'rahul / rahul@2021',
  },
  {
    name: 'Nxt Trendz',
    summary:
      'An online shop modelled on Amazon and Flipkart, with login, product filtering, product pages and a cart.',
    stack: 'React, React Router, REST APIs, JWT, Bootstrap',
    image: nxtTrendz,
    alt: 'Nxt Trendz shop home page',
    live: 'https://vijay7nxttrendz.ccbp.tech/',
    demo: 'rahul / rahul@2021',
  },
  {
    name: 'RAG chatbot',
    summary:
      'A chatbot that reads custom documents, stores them as embeddings and answers questions with the matching passages.',
    stack: 'Python, FastAPI, LangChain, OpenAI API, Pinecone',
  },
];

export const EXPERIENCE = [
  {
    title: 'Associate Software Engineer',
    place: 'InnoWorks Software Solutions',
    dates: 'Sep 2024 to now',
    points: [
      'Build chatbots and retrieval-augmented generation (RAG) features',
      'Develop interfaces with TypeScript, React Flow and StencilJS',
    ],
  },
];

export const EDUCATION = [
  { title: 'Full-stack development, CCBP 4.0 Intensive', place: 'NxtWave', dates: '2023 to 2024' },
  { title: 'B.Tech, Electronics and Communication', place: 'St. Mary’s Engineering College', dates: '2019 to 2022' },
  { title: 'Diploma, Electronics and Communication', place: 'Govt. Polytechnic, Siddipet', dates: '2016 to 2019' },
];

export const SKILLS = [
  { group: 'AI', items: 'RAG, AI agents, MCP, LangChain, OpenAI API, Hugging Face, Pinecone' },
  { group: 'Frontend', items: 'React, Next.js, TypeScript, JavaScript, React Flow, StencilJS, HTML, CSS, Tailwind CSS, Bootstrap' },
  { group: 'Backend', items: 'Node.js, Express, Python, REST APIs, JWT' },
  { group: 'Data', items: 'MongoDB, SQL, SQLite, Firebase' },
];

export const CERTIFICATES = [
  { name: 'React JS', issuer: 'NxtWave', file: '/certificates/nxtwave-react.webp' },
  { name: 'Software Engineer Intern', issuer: 'HackerRank', file: '/certificates/hackerrank-software-engineer-intern.webp' },
  { name: 'Frontend Developer (React)', issuer: 'HackerRank', file: '/certificates/hackerrank-frontend-react.webp' },
  { name: 'Python', issuer: 'HackerRank', file: '/certificates/hackerrank-python.webp' },
];
