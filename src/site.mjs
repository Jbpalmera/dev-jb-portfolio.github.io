// Site-wide content. Edit the text here, then run `npm run build`.

export const site = {
  url: 'https://jbpalmera.github.io/dev-jb-portfolio.github.io/',
  name: 'Jb Oyanib',
  fullName: 'Jay Boy P. Oyanib',
  role: 'Full Stack Web Developer',
  title: 'Jb Oyanib | Full Stack Web Developer in the Philippines',
  description:
    'Full stack web developer in Caloocan City, Philippines. I build business websites, custom web applications and management systems for businesses, schools and organizations.',
  location: 'Caloocan City, Metro Manila, Philippines',
  email: 'devJboyanib@gmail.com',
  phone: '0956 286 1124',
  phoneHref: '+639562861124',
  whatsappNumber: '0951 332 4573',
  github: 'https://github.com/Jbpalmera',
  linkedin: 'https://www.linkedin.com/in/jay-boy-oyanib-09b304320',
  facebook: 'https://www.facebook.com/JBOYANIB',
  instagram: 'https://www.instagram.com/jboyanib_15/?hl=en',
  tiktok: 'https://www.tiktok.com/@dev_jb_oyanib',
  whatsapp: 'https://wa.me/639513324573',
  resume: 'assets/resume/Jb-Oyanib-Resume.pdf',
};

export const nav = [
  { label: 'Work', id: 'work' },
  { label: 'Services', id: 'services' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
];

export const hero = {
  heading: 'I build digital solutions that make business work better.',
  highlight: 'work better.', // underlined once the heading has appeared
  lead: 'From professional websites to customized business applications, I help organizations simplify workflows, improve operations, and turn ideas into practical digital solutions.',
  who: 'Jay Boy “Jb” Oyanib',
  role: 'Full Stack Web Developer and TESDA Certified Trainer',
  photoAlt: 'Portrait of Jb Oyanib in a navy suit and blue tie',
  facts: [
    ['Based in', 'Caloocan City, Metro Manila. Open to remote work worldwide.'],
    ['Experience', 'Freelancing since 2022, with more than 15 websites built for clients'],
    ['Certified', 'TESDA Trainer and Assessor, Web Development NC III'],
  ],
};

export const services = {
  heading: 'How I can help',
  intro:
    'Most projects start with a problem, not a list of features. These are the ones I can help you solve.',
  items: [
    {
      problem: 'People look up your business and find little, or nothing at all.',
      name: 'Business website development',
      text: 'A professional website that explains what you do, shows that you are credible, and gives visitors a clear way to inquire.',
      proof: 'eminence-va',
    },
    {
      problem: 'Work moves through paper, chat threads and spreadsheets.',
      name: 'Custom web application development',
      text: 'I turn a manual process into a web application built around the way your team already works, with the right access for each person.',
      proof: 'icct-cdjp',
    },
    {
      problem: 'Records sit in different places and reports take too long.',
      name: 'Business management systems',
      text: 'Systems for employees, inventory, reservations, enrollment and reporting, so daily operations run from one source of information.',
      proof: 'sldm-colleges',
    },
    {
      problem: 'Customers want to order online, but orders arrive by message.',
      name: 'E-commerce development',
      text: 'An online store with product management, ordering, stock monitoring and payment options such as GCash, Maya and PayPal.',
      proof: 'zzm-trading',
    },
    {
      problem: 'Your current system still works, but it is hard to change.',
      name: 'System modernization',
      text: 'I improve existing applications or move them to a current framework while keeping the functions people depend on.',
      proof: 'business-resource-manager',
    },
    {
      problem: 'You know something should be automated, but not where to start.',
      name: 'Technical consultation',
      text: 'We go through your process, identify what is worth automating, and plan the work in steps you can budget for.',
      proof: null,
    },
  ],
};

export const about = {
  heading: 'About',
  photoAlt: 'Jb Oyanib smiling, seated in a cream barong with black embroidery',
  statement:
    'I don’t just build websites. I develop digital solutions that help businesses work smarter.',
  paragraphs: [
    'I’m Jay Boy Oyanib, though most people call me Jb. I’m a full stack web developer with a degree in Computer Science. I have been freelancing since 2022 and have built more than 15 websites for clients in the Philippines and abroad, including portfolio websites, e-commerce stores and custom web applications.',
    'Much of my work is software people use as part of their day: portals where documents get reviewed, systems that hold employee or student records, and stores that have to keep track of stock. Alongside freelance work, I am the Information Technology Head of SLDM Colleges of Quezon City, and I develop business applications at Accounting Software Consultants International Inc.',
    'I also teach. I’m a TESDA certified Trainer and Assessor for Web Development NC III, and I have taught Generative AI, helping Filipino workers learn to use AI tools in their jobs. It carries over to how I work with clients. I ask about the process before I talk about technology, I explain options in plain language, and I make sure the people who will use a system understand it.',
  ],
};

export const stack = {
  heading: 'Technical stack',
  groups: [
    { name: 'Frontend', items: ['html5', 'css3', 'javascript', 'react', 'reactnative', 'bootstrap', 'tailwindcss'] },
    { name: 'Backend', items: ['php', 'laravel', 'lumen', 'codeigniter', 'nodejs', 'java'] },
    { name: 'Database', items: ['mysql', 'postgresql', 'mongodb'] },
    { name: 'Tools and integration', items: ['git', 'github', 'postman', 'rest', 'microservices', 'vscode'] },
    { name: 'IoT and hardware', items: ['arduino', 'robotics', 'repair', 'windows'] },
    { name: 'Design', items: ['figma', 'photoshop', 'canva', 'video'] },
  ],
};

// Logo file = assets/logos/<key>.svg. `logo: false` means no official logo exists.
export const tech = {
  html5: { name: 'HTML5' },
  css3: { name: 'CSS3' },
  javascript: { name: 'JavaScript' },
  react: { name: 'React.js' },
  bootstrap: { name: 'Bootstrap' },
  tailwindcss: { name: 'Tailwind CSS' },
  php: { name: 'PHP' },
  laravel: { name: 'Laravel' },
  lumen: { name: 'Lumen' },
  codeigniter: { name: 'CodeIgniter' },
  mysql: { name: 'MySQL' },
  postgresql: { name: 'PostgreSQL' },
  mongodb: { name: 'MongoDB' },
  git: { name: 'Git' },
  github: { name: 'GitHub' },
  postman: { name: 'Postman' },
  rest: { name: 'REST APIs', logo: false },
  vscode: { name: 'Visual Studio Code' },
  nodejs: { name: 'Node.js' },
  java: { name: 'Java' },
  arduino: { name: 'Arduino' },
  robotics: { name: 'Robotics', logo: false },
  reactnative: { name: 'React Native', file: 'react' },
  microservices: { name: 'Microservices', logo: false },
  repair: { name: 'Computer repair and upgrade', logo: false },
  windows: { name: 'Windows and Server 2016 setup', logo: false },
  video: { name: 'Image and video editing', logo: false },
  figma: { name: 'Figma' },
  photoshop: { name: 'Photoshop' },
  canva: { name: 'Canva' },
  python: { name: 'Python' },
  flask: { name: 'Flask' },
  redis: { name: 'Redis' },
  reverb: { name: 'Laravel Reverb', logo: false },
  mapbox: { name: 'Mapbox', logo: false },
  gohighlevel: { name: 'GoHighLevel', logo: false },
  paypal: { name: 'PayPal SDK', logo: false },
};

// `details` opens under each role, so the page stays easy to scan.
export const experience = {
  heading: 'Experience',
  roles: [
    {
      period: 'Present',
      title: 'Information Technology Head',
      org: 'SLDM Colleges of Quezon City',
      text: 'Responsible for the school’s information technology, including its website and management system.',
    },
    {
      period: '2026',
      title: 'Generative AI Trainer',
      org: 'Michigan English Assessment Inc.',
      text: 'Taught practical AI skills to help the Filipino workforce use AI tools at work.',
      details: [
        'Designed and delivered a Generative AI curriculum aligned with industry standards',
        'Trained learners on tools including ChatGPT, Gemini and Midjourney',
        'Developed prompt engineering exercises and AI workflow demonstrations',
        'Guided trainees in AI-assisted content creation and productivity',
        'Assessed learner competencies in applying Generative AI',
        'Developed the training modules used in the program',
      ],
      skills: 'Generative AI, Prompt Engineering, ChatGPT, AI Tools',
    },
    {
      period: '2024 – Present',
      title: 'Full Stack Web Developer',
      org: 'Accounting Software Consultants International Inc. (ASCII Solutions)',
      text: 'Developing and maintaining business websites and web applications, including the Business Resource Manager and the Human Resource Information System.',
      details: [
        'Design and implement responsive web applications using modern frameworks',
        'Refactor and replicate features from legacy systems on updated platforms',
        'Work with cross-functional teams to define, design and release new features',
        'Optimize applications for speed and scalability',
        'Implement security and data protection protocols',
        'Migrated the legacy BRM system to Laravel and introduced automated testing',
      ],
      skills: 'Laravel, React.js, MySQL, JavaScript, Bootstrap, RESTful APIs',
    },
    {
      period: '2022 – Present',
      title: 'Freelance Full Stack Web Developer',
      org: 'Clients in the Philippines and abroad',
      text: 'Building websites and web applications for clients in different industries, from first requirements to deployment.',
      details: [
        'Consult with clients to determine project requirements and scope',
        'Design and develop custom web applications based on client needs',
        'Implement e-commerce solutions with payment gateway integration',
        'Provide ongoing maintenance and support for deployed applications',
        'Optimize websites for search engines and performance',
        'Built more than 15 websites, including Eminence VA Solutions, Marj Laynesa Catering and ZZM Trading',
      ],
      skills: 'HTML/CSS, JavaScript, PHP, Laravel, React.js, Payment APIs, MySQL',
    },
    {
      period: 'Dec 2025 – Feb 2026',
      title: 'JDVP Trainer',
      org: 'SLDM Colleges of Quezon City',
      text: 'Delivered TESDA competency-based training in Computer Systems Servicing NC II and Web Development NC III under the Joint Delivery Voucher Program.',
      details: [
        'Delivered competency-based training for Computer Systems Servicing NC II',
        'Facilitated the Web Development NC III curriculum aligned with TESDA standards',
        'Assessed trainees and prepared them for national certification exams',
        'Developed lesson plans, training materials and assessment tools',
        'Guided students through hands-on lab activities and real web projects',
      ],
      skills: 'HTML/CSS/JS, PHP, Computer Hardware, TESDA CBC, Network Administration',
    },
    {
      period: '2025',
      title: 'Part-time IT Instructor',
      org: 'Bestlink College of the Philippines',
      text: 'Taught web development and gave technical support to students and faculty members.',
      details: [
        'Taught web development concepts and best practices',
        'Trained students on web development tools and frameworks',
        'Designed and developed responsive, user-friendly websites',
        'Introduced new technologies and tools to students',
        'Helped students build responsive websites from scratch',
      ],
      skills: 'HTML/CSS, JavaScript, PHP',
    },
    {
      period: 'Oct – Dec 2024',
      title: 'Web Developer and IoT Integration Specialist',
      org: 'NTEK System',
      text: 'Developed web applications with IoT integration for library management.',
      details: [
        'Integrated an IoT-based library system with a web application interface',
        'Developed real-time dashboards for system monitoring and book tracking',
        'Created API endpoints for communication between hardware and software',
        'Implemented user authentication and authorization',
        'Provided technical documentation and user training',
      ],
      skills: 'PHP, JavaScript, Arduino, API Integration, WebSockets, MySQL',
    },
    {
      period: '2023 – 2024',
      title: 'Computer Technician Helper',
      org: 'Home service',
      text: 'Computer and laptop repair, upgrades and operating system setup.',
    },
    {
      period: 'Internship',
      title: 'Management Information System Staff',
      org: 'Immaculada Concepcion College',
      text: 'Completed a 300-hour internship with the school’s MIS office.',
    },
  ],
};

export const education = {
  heading: 'Education and training',
  items: [
    {
      period: '2020 – 2024',
      title: 'Bachelor of Science in Computer Science',
      org: 'Immaculada Concepcion College, Caloocan City',
      text: 'Graduated with special awards in programming, including Programmer of the Year 2024 and Best Embedded System for Lab Guard Pro.',
    },
    {
      period: 'June 2026',
      title: 'Trainer’s Methodology Level I',
      org: 'TESDA, Certified Trainer and Assessor of Web Development NC III',
      text: 'Competency-based training delivery, trainee assessment and evaluation, training program design, contextual learning and work-based assessment.',
    },
    {
      period: '2024',
      title: 'Computer Systems Servicing NC II',
      org: 'TESDA certification program',
      text: 'Computer hardware troubleshooting, network administration, cable management and computer system servicing.',
    },
    {
      period: '2016 – 2018',
      title: 'Senior High School, Tech-Voc ICT Strand',
      org: 'Immaculada Concepcion College, Balayan, Batangas',
      text: 'Programming fundamentals, web development basics, computer system servicing and network administration.',
    },
  ],
};

// Dates follow the printed certificates where a copy was available.
export const credentials = {
  certifications: [
    { title: 'Trainer’s Methodology Level I', org: 'TESDA', date: 'June 2026' },
    { title: 'Web Development NC III', org: 'TESDA', date: 'March 2026' },
    { title: 'Querying Fundamentals with MySQL', org: 'Data Analytics Philippines', date: 'Oct 2024' },
    { title: 'Introduction to Radio Access Network', org: 'USAID and Asia Open RAN Academy webinar', date: 'Sept 2024' },
    { title: 'Computer Programmer Assistant, Level II', org: 'Royal Institution, Singapore', date: 'July 2024' },
    { title: 'Member, Royal Institute of Information Technology', org: 'Royal Institution, Singapore', date: 'July 2024' },
    { title: 'Computer Systems Servicing NC II', org: 'TESDA', date: 'May 2024' },
    { title: 'Canva Beyond Basics', org: 'Department of Information and Communications Technology (DICT)', date: 'June 2023' },
  ],
  awards: [
    { title: 'Programmer of the Year, Batch 2024', org: 'Immaculada Concepcion College. Recognized for programming skill, problem-solving and contributions to software projects.', date: 'July 2024' },
    { title: 'Best Project Presentation', org: '1st SIMP-AAG-ICC Multidisciplinary Research Festival, for the ZZM Online Ordering and Management System.', date: 'June 2024' },
    { title: 'Rank 2, Best in Research', org: 'Immaculada Concepcion College', date: 'June 2024' },
    { title: 'IoT and Embedded System Champion', org: 'Technology Innovation Competition, for developing Lab Guard Pro.', date: 'Jan 2024' },
    { title: 'Best in Web Application Development', org: 'Tech Innovation Awards, for the web application of Lab Guard Pro.', date: 'Jan 2024' },
    { title: 'Best in IoT and Robotics Hardware', org: 'IoT Innovation Challenge, for the hardware design and sensor integration of Lab Guard Pro.', date: 'Jan 2024' },
  ],
};

export const contact = {
  heading: 'Have a project or business challenge in mind?',
  text: 'Let’s discuss how a practical digital solution can help your business move forward.',
  hint: 'I’m available for freelance work and full-time opportunities, whether you need a landing page, a full web application or AI training for your team. A short description of what you want to improve is enough to start.',
};
