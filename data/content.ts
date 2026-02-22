export const siteConfig = {
  name: 'Dhuriya Ankit Subhash',
  description: 'Full-stack Developer & Engineer',
  social: [
    { name: 'GitHub', url: 'https://github.com/DhuriyaAnkit', icon: 'github' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/dhuriya-ankit-subhash-51b6a618b/', icon: 'linkedin' },
    { name: 'Twitter', url: 'https://x.com/home', icon: 'twitter' },
    { name: 'Email', url: 'mailto:ankitdhuriya@gmail.com', icon: 'mail' },
  ],
};

export const hero = {
  title: 'Dhuriya Ankit Subhash',
  subtitle: 'Full-stack Developer & Engineer',
  bio: 'Full-Stack Developer and Software Engineering student passionate about building scalable web and AI-driven applications using modern technologies like React, Next.js, and cloud platforms.',
  image: '/image/profile.jpg',
  cta: [
    { text: 'View Work', href: '#projects', variant: 'primary' },
    { text: 'Get In Touch', href: '#contact', variant: 'secondary' },
  ],
};

export const about = {
  title: 'About Me',
  content: `I am a Computer Science Engineering student with a strong interest in full-stack development and artificial intelligence. I have experience building scalable web applications and real-world projects using technologies such as HTML5, Tailwind CSS, React js, Next.js, and modern databases.

I enjoy solving problems through technology and continuously improving my skills in software development, system design, and cloud-based solutions. My goal is to develop impactful applications while growing as a software engineer in a challenging environment.`,
};

export const education = [
  {
    id: 1,
    institution: 'Chandigarh University ',
    degree: 'Bachelor of Engineering',
    field: 'Computer Science and Engineering',
    year: '2021-2025',
    description: '8.29/10.0',
  },
  {
    id: 2,
    institution: 'Gyan Bharati Hindi High Secondary School',
    degree: 'Intermediate (12th)',
    field: 'GSEB',
    year: 'May, 2021',
    description: '61.83 %',
  },
  {
    id: 3,
    institution: 'Gyan Bharati Hindi High School',
    degree: 'Matriculation (10th)',
    field: 'GSEB',
    year: 'May, 2018',
    description: '74.5 %',
  },
];

export const experience = [
  {
    id: 1,
    company: 'Edunet Foundation (AICTE × IBM)',
    position: 'AI & Cloud Technology Intern',
    period: 'Sept 2025 – Oct 2025',
    description: [
      'Gained hands-on experience in machine learning model development, data Preprocessing, and AI workflows using IBM Cloud services.',
      ' Worked with cloud deployment pipelines, container-based environments, and AI-driven application integration during the 4-week internship.'], 
    technologies: ['Python', 'Machine Learning', 'IBM Cloud', 'Data Preprocessing', 'Cloud Deployment']
  },
  {
    id: 2,
    company: 'CodSoft',
    position: 'Web Development',
    period: 'Jul 2025 – Aug 2025',
    description: ['Completed a 4-week Web Development Internship, delivering 3+ responsive web projects using HTML, CSS, and JavaScript, with version control managed on GitHub.',
    'Built and deployed 3 functional web applications (portfolio website, landing page, calculator), improving UI responsiveness and frontend logic.'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Git', 'Responsive Design']

  },
  {
    id: 3,
    company: 'Outlier.ai ',
    position: 'Prompt Engineer',
    period: 'Dec 2024 – Mar 2025',
    description: ['Evaluated and debugged AI-generated code in Python, R, and C++, improving model accuracy and reducing errors by 15%.',
      'Optimized LLM outputs using Reinforcement Learning techniques and structured technical feedback.'],
    technologies: ['Python', 'C++', 'R', 'LLMs', 'Debugging', 'AI Optimization']
  },
];

export const projects = [
  {
    id: 1,
    title: 'Real-Time Blood Management System',
    description: ' Developed a secure, responsive platform for 400+ users, integrating email authentication with geolocation-based search. By optimizing backend logic for real-time blood bank updates, I streamlined donor-receiver connections and significantly enhanced accessibility.',
    image: '/image/rtbms.jpeg',
    technologies: ['Python', 'ReactJS', 'NodeJS', 'JavaScript', 'HTML/CSS', 'Bootstrap', 'MySQL', 'Google Maps API'],
    link: 'https://real-time-blood-management-system-s.vercel.app/',
    featured: true,
  },
  {
    id: 2,
    title: 'Face Authentication Attendance',
    description: 'Built an AI-powered platform for creative image manipulation, achieving 90% accuracy in image segmentation with deep learning models, enhancing user accessibility and experience.',
    image: '/image/fas.jpeg',
    technologies: ['Python', 'Open CV', 'NumPy', 'Face recognised Library', 'HOG'],
    link: 'https://github.com/DhuriyaAnkit/Face-Authentication-Attendance-System',
    featured: true,
  },
  {
    id: 3,
    title: 'Lernix',
    description: 'Developed Lernix, an AI course platform with features like user authentication, dashboard, wishlist, and course purchase system, delivering a smooth and scalable user experience.',
    image: '/image/lernix.jpeg',
    technologies: ['Next.js', 'React.js', 'TypeScript', 'Supabase (PostgreSQL)', 'Stripe API', 'Tailwind CSS', 'Git', 'Vercel'],
    link: 'https://lernix-five.vercel.app/',
  },
  {
    id: 4,
    title: 'KALPCHITRA.AI',
    description: 'Built an AI-powered platform for creative image manipulation, achieving 90% accuracy in image segmentation with deep learning models, enhancing user accessibility and experience.',
    image: '/image/kc.jpeg',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'Docker'],
    link: 'https://kalpa-chitra-ai.vercel.app/',
  },
];

export const publications = [
  {
    id: 1,
    title: 'A Comparative Analysis of Machine Learning Models for Fake News Detection',
    publication: 'IEEE',
    year: '18 April 2024',
    link: 'https://ieeexplore.ieee.org/document/10425817',
  },
  {
    id: 2,
    title: 'Attention on Emotions: A Vision Transformer Approach to Advancing Facial Expression Recognition',
    publication: 'IEEE',
    year: '22 August 2024',
    link: 'https://ieeexplore.ieee.org/document/10625569',
  },
  {
    id: 3,
    title: 'Multi-Version Analysis of YOLO: A Deep Dive into YOLOv5, YOLOv7, and YOLOv9 for Face and Person Detection',
    publication: 'IEEE',
    year: '29 April 2025',
    link: 'https://ieeexplore.ieee.org/document/10974137',
  },
];

export const skills = [
  {
    category: 'Programming Languages',
    items: ['Python', 'JavaScript', 'C++', 'SQL', 'HTML', 'CSS'],
  },
  {
    category: 'Web & API Development',
    items: ['RESTful APIs', 'React', 'HTTP/HTTPS', 'Client–Server Architecture'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL (Supabase)', 'MySQL', 'MongoDB', 'Database Design & Query Optimization'],
  },
  {
    category: 'Version Control & Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Mac OS', 'Power BI', 'Tableau', 'Jupyter Notebook', 'Android Studio', 'VMware'],
  },
    {
    category: 'Cloud & Deployment',
    items: ['Vercel', 'Supabase', 'Google Cloud Platform (Basics)'],
  },
];

// export const gallery = [
//   {
//     id: 1,
//     title: 'Portfolio Showcase',
//     description: 'Collection of my recent work and projects',
//     image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop',
//     category: 'Work',
//   },
//   {
//     id: 2,
//     title: 'Conference Speaking',
//     description: 'Tech talk at International Web Developer Conference',
//     image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=500&fit=crop',
//     category: 'Speaking',
//   },
//   {
//     id: 3,
//     title: 'Team Collaboration',
//     description: 'Working with amazing development team',
//     image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=500&fit=crop',
//     category: 'Team',
//   },
//   {
//     id: 4,
//     title: 'Office Setup',
//     description: 'My workspace and development environment',
//     image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop',
//     category: 'Work',
//   },
//   {
//     id: 5,
//     title: 'Hackathon Winner',
//     description: 'First place at Annual Dev Hackathon',
//     image: 'https://images.unsplash.com/photo-1460925895917-aec73dc49cf3?w=500&h=500&fit=crop',
//     category: 'Achievement',
//   },
//   {
//     id: 6,
//     title: 'Open Source Contribution',
//     description: 'Contributing to community projects',
//     image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=500&fit=crop',
//     category: 'Community',
//   },
// ];

export const contact = {
  title: 'Get In Touch',
  description: 'Have a project in mind? Feel free to reach out to discuss opportunities.',
  email: 'ankitdhuriya281@gmail.com',
  phone: '+91 7802078116',
  methods: [
    { label: 'Email', value: 'ankitdhuriya281@gmail.com' },
    { label: 'Phone', value: '+91 7802078116' },
    { label: 'LinkedIn', value: 'linkedin.com/in/dhuriya-ankit-subhash-51b6a618b/' },
    { label: 'GitHub', value: 'github.com/DhuriyaAnkit' },
  ],
};
