/**
 * Central portfolio configuration for Gadi Nanajee.
 * Update contact links, resume path, skills, experience, and project URLs here.
 */

export const PROFILE = {
  name: 'Gadi Nanajee',
  initials: 'GN',
  role: 'Full Stack Developer',
  headline:
    'Building responsive React interfaces and growing full-stack solutions with Node.js and SQL Server.',
  careerObjective:
    'I am an entry-level Full Stack Developer with practical frontend development experience using React.js. I have worked on responsive UI development, reusable components, REST API integration, and frontend bug fixing. I am expanding my backend development skills using Node.js and SQL Server.',
  education: {
    degree: 'Master of Computer Applications (MCA)',
    graduationYear: '2025',
    college: "Vignan's Institute of Information Technology",
    cgpa: '8.0',
  },
  secondaryEducation: {
    degree: 'Bachelor of Science (B.Sc.)',
    graduationYear: '2022',
    college: 'Spaces Degree College',
    cgpa: '7.8',
  },
  certification: 'Modern Web Development – React.js Focus',
  currentHighlight: {
    role: 'Frontend Developer Intern',
    company: 'Omnibee Global Solutions',
    period: 'April 2026 – September 2026',
  },
};

/**
 * Configurable contact, social, and resume links.
 * Replace placeholder values with your live profiles and email before deploying.
 */
export const CONTACT_LINKS = {
  phone: '9182951372',
  email: 'nanigadi804@gmail.com',
  githubUrl: 'https://github.com/Nanajeegadi',
  linkedinUrl: 'https://www.linkedin.com/in/nanajee-gadi-590395319',
  // Replace public/Gadi-Nanajee-Resume.pdf with your final resume PDF file.
  resumeUrl: '/Gadi-Nanajee-Resume.pdf',
  resumeFileName: 'Gadi-Nanajee-Resume.pdf',
};

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Building responsive, accessible, and component-driven user interfaces.',
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    description: 'Developing server-side endpoints, integrating APIs, and managing relational data.',
    skills: ['Node.js', 'Express.js', 'Python', 'REST APIs', 'SQL Server', 'MongoDB'],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    description: 'Collaborating cleanly across feature branches, pull requests, and issue fixes.',
    skills: ['Git and GitHub', 'VS Code'],
  },
];

export const EXPERIENCE_LIST = [
  {
    id: 'omnibee',
    role: 'Frontend Developer Intern',
    company: 'Omnibee Global Solutions',
    period: 'April 2026 – September 2026',
    type: 'Internship',
    summary:
      'Contributed to production client web applications with a focus on responsive UI architecture, component reuse, and API integration.',
    responsibilities: [
      'Developed responsive UI components using React.js.',
      'Worked on reusable frontend components.',
      'Integrated REST APIs.',
      'Fixed UI layout and rendering issues.',
      'Worked on client projects including IB Security Systems and Driivera.',
    ],
    clientProjects: ['IB Security Systems', 'Driivera'],
    stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
  },
];

/**
 * Projects list.
 * Add your repository or deployment URLs to `githubUrl` / `liveUrl` when ready.
 * Buttons only appear on cards when a non-empty URL is provided.
 */
export const PROJECTS = [
  {
    id: 'hetero-milk-store',
    title: 'Hetero Milk Products Online Store',
    category: 'E-Commerce Web Application',
    description:
      'A dairy e-commerce platform enabling customers to browse milk and dairy products, manage their shopping cart, and complete online orders and delivery workflows.',
    highlights: [
      'Product catalog browsing with clean category and item presentation',
      'Interactive shopping cart state management',
      'Online ordering and delivery workflow integration',
      'React frontend connected with backend REST APIs',
    ],
    techStack: ['React.js', 'JavaScript', 'REST APIs', 'CSS3'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'hetero-milk-admin',
    title: 'Hetero Milk Admin Dashboard',
    category: 'Business Operations Dashboard',
    description:
      'An administrative dashboard built to streamline dairy business operations across overview metrics, orders, delivery tracking, product management, and inventory control.',
    highlights: [
      'Dedicated modules for overview, orders, delivery, products, and inventory',
      'Responsive dashboard layout adaptable across desktop and tablet screens',
      'Backend API integration for real-time operational workflows',
    ],
    techStack: ['React.js', 'REST APIs', 'Responsive UI', 'JavaScript'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'kids-learning-app',
    title: 'Kids Learning App',
    category: 'Interactive Education App',
    description:
      'An engaging, child-friendly interactive learning application covering foundational topics through visual modules, quizzes, and creative drawing activities.',
    highlights: [
      'Interactive learning modules for alphabet, numbers, and animals',
      'Built-in quizzes to reinforce early learning concepts',
      'Freehand drawing activity canvas for creative engagement',
    ],
    techStack: ['React.js', 'HTML5', 'CSS3', 'JavaScript'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: '360-health',
    title: '360 Health – AI-Driven Health Management System',
    category: 'Academic Full Stack Project',
    description:
      'An academic health management web application combining a responsive React frontend with Node.js, Python Flask, and Firebase for health tracking and wellness recommendations.',
    highlights: [
      'User authentication and health-related data processing workflows',
      'Decision-tree-based wellness recommendations and backend services',
      'Full-stack architecture across React, Node.js, Python Flask, and Firebase',
    ],
    techStack: ['React.js', 'Node.js', 'Python Flask', 'Firebase'],
    githubUrl: '',
    liveUrl: '',
  },
];
