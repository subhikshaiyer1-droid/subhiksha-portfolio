export const PROFILE = {
  name: 'Subhiksha Iyer',
  initials: 'SI',
  headline: 'Computer Engineering Student | Aspiring Data Analyst',
  tagline: 'Turning curiosity into meaningful technology. Building with data, creativity and code.',
  location: 'Mumbai, India',
  institution: 'SIES Graduate School of Technology',
  expectedGraduation: '2028',
  email: 'subhiksha.iyer@example.com',
  emailNote: 'Placeholder email — update in src/data/portfolioData.js before publishing',
  linkedin: 'https://www.linkedin.com/in/subhiksha-iyer-02b636384/',
  github: 'https://github.com/subhikshaiyer1-droid',
  profileImage: 'images/profile.jpg',
  resumePath: 'resume.pdf',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Credentials', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_CONTENT = {
  eyebrow: 'About Me',
  title: 'Bridging engineering foundations with analytical clarity.',
  lead: 'I am a Computer Engineering undergraduate at SIES Graduate School of Technology, building a strong foundation in data analytics, business intelligence, and practical software engineering.',
  paragraphs: [
    'Before beginning my B.E. in Computer Engineering, I completed a Diploma in Electronics and Telecommunication Engineering from Vidyalankar Polytechnic with an aggregate of 75.71%. That technical grounding gave me a structured, systems-level approach to troubleshooting hardware, industrial workflows, and software logic.',
    'Today, my focus sits at the intersection of Data Analytics, Business Intelligence, Python, SQL, and modern web development. I enjoy transforming raw observations into clear, decision-ready structures—whether that means building accessible user interfaces, automating quality assurance suites, or organizing datasets for insight.',
    'Driven by continuous learning and methodical problem-solving, I am actively expanding my analytical toolkit with Excel, SQL, Power BI, and Python while seeking opportunities to contribute to real-world engineering and analytics teams.',
  ],
  highlights: [
    { label: 'Current Degree', value: 'B.E. Computer Engineering' },
    { label: 'Prior Qualification', value: 'Diploma in EXTC (75.71%)' },
    { label: 'Primary Focus', value: 'Data Analytics & Software Dev' },
    { label: 'Based In', value: 'Mumbai, India' },
  ],
};

export const EDUCATION_TIMELINE = [
  {
    id: 'be-cs',
    period: 'Expected 2028',
    status: 'Pursuing',
    degree: 'B.E. Computer Engineering',
    institution: 'SIES Graduate School of Technology',
    location: 'Nerul, Navi Mumbai',
    highlight: 'Undergraduate Engineering',
    description:
      'Focusing on core computer science fundamentals, Database Management Systems (DBMS), Data Warehousing & Mining, Computer Networks, and applied software development.',
  },
  {
    id: 'diploma-extc',
    period: 'Completed',
    status: '75.71% Aggregate',
    degree: 'Diploma in Electronics and Telecommunication Engineering',
    institution: 'Vidyalankar Polytechnic',
    location: 'Wadala, Mumbai',
    highlight: 'Aggregate: 75.71%',
    description:
      'Built a solid engineering foundation across electronics systems, industrial automation exposure, signal fundamentals, and structured technical problem-solving.',
  },
  {
    id: 'school',
    period: 'Foundation',
    status: 'Completed',
    degree: 'Secondary School Education',
    institution: 'Auxilium Convent High School',
    location: 'Maharashtra, India',
    highlight: 'Schooling',
    description:
      'Developed academic discipline, analytical curiosity, and collaborative communication skills that continue to guide my engineering journey.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for problem-solving, logic, and web interfaces',
    skills: [
      { name: 'Python', level: 'Core Language' },
      { name: 'Java', level: 'Object-Oriented' },
      { name: 'JavaScript', level: 'Web & UI Logic' },
      { name: 'HTML', level: 'Semantic Markup' },
      { name: 'CSS', level: 'Responsive Styling' },
    ],
  },
  {
    id: 'analytics',
    title: 'Data Analytics',
    subtitle: 'Spreadsheet modeling, querying, and visual reporting',
    skills: [
      { name: 'Microsoft Excel', level: 'Data Analysis' },
      { name: 'PivotTables', level: 'Data Summarization' },
      { name: 'Lookup functions', level: 'XLOOKUP / VLOOKUP' },
      { name: 'SQL', level: 'Beginner' },
      { name: 'Power BI', level: 'Beginner' },
    ],
  },
  {
    id: 'development',
    title: 'Development',
    subtitle: 'Modern frontend workflows, backend services, and version control',
    skills: [
      { name: 'React', level: 'Component UI' },
      { name: 'Vite', level: 'Build Tooling' },
      { name: 'Firebase', level: 'App Platform' },
      { name: 'Git', level: 'Version Control' },
      { name: 'GitHub', level: 'Collaboration' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Testing automation, data systems, and foundational CS domains',
    skills: [
      { name: 'Visual Studio Code', level: 'IDE' },
      { name: 'Selenium', level: 'Test Automation' },
      { name: 'TestNG', level: 'Test Framework' },
      { name: 'DBMS', level: 'Data Modeling' },
      { name: 'Data Warehousing', level: 'BI Concepts' },
      { name: 'Data Mining', level: 'Pattern Discovery' },
      { name: 'Computer Networks', level: 'Protocols & Architecture' },
    ],
  },
];

export const EXPERIENCE = [
  {
    id: 'ashida-scada',
    role: 'SCADA Systems & Automation Intern',
    company: 'ASHIDA ELECTRONICS PVT. LTD.',
    type: 'Industrial Engineering Internship',
    summary:
      'Worked with SCADA systems for industrial automation, assisting with system monitoring, HMI configuration, alarm and trend setup, and component testing.',
    responsibilities: [
      'Assisted engineers in real-time SCADA system monitoring and operational status verification.',
      'Contributed to Human-Machine Interface (HMI) screen configuration for clearer operator visibility.',
      'Configured alarm thresholds and historical trend logging to support fault tracking and diagnostics.',
      'Performed systematic component testing and validation checks to ensure hardware reliability.',
    ],
    tags: [
      'SCADA systems',
      'Industrial automation',
      'HMI configuration',
      'System monitoring',
      'Alarm and trend setup',
      'Component testing',
    ],
  },
];

export const PROJECT_CATEGORIES = ['All', 'Healthcare Concept', 'Web & QA Automation', 'Python & Systems'];

export const PROJECTS = [
  {
    id: 'cancercare-companion',
    title: 'CancerCare Companion',
    category: 'Healthcare Concept',
    status: 'Concept & Prototype',
    image: 'images/projects/cancercare.svg',
    shortDescription:
      'An application concept designed for cancer patient support, care coordination, and structured progress tracking.',
    fullDescription:
      'CancerCare Companion explores how thoughtful software design can reduce daily overwhelm for patients undergoing treatment. The project focuses on clear, compassionate progress tracking, symptom logs, and organized support workflows.',
    features: [
      'Structured patient progress and daily wellness tracking concept',
      'Calm, accessible interface focused on clarity for patients and caregivers',
      'Modular repository layout hosted openly on GitHub',
    ],
    technologies: ['Application Concept', 'UI/UX Design', 'Patient Support', 'Progress Tracking'],
    githubUrl: 'https://github.com/subhikshaiyer1-droid/cancer-companion',
    caseStudyNotes: {
      problem:
        'Patients navigating long-term oncology treatment often track medications, appointments, and symptom patterns across disconnected paper notes.',
      approach:
        'Designed a supportive companion application concept organizing recovery milestones and daily check-ins in one calm, structured interface.',
      outcome:
        'Published the concept repository on GitHub as a foundation for patient-centered digital health workflows.',
    },
  },
  {
    id: 'skyluxe-flight-booking',
    title: 'SkyLuxe Flight Booking System',
    category: 'Web & QA Automation',
    status: 'Completed with Automated QA',
    image: 'images/projects/skyluxe.svg',
    shortDescription:
      'A flight-booking web application paired with a Selenium and TestNG cross-browser regression testing suite.',
    fullDescription:
      'SkyLuxe combines a responsive flight reservation user flow with an automated quality assurance framework. Every critical path—from route lookup to booking confirmation—is validated across browsers with automated failure diagnostics.',
    features: [
      'Flight search with route and schedule selection',
      'Passenger information entry and validation',
      'Booking confirmation workflow',
      'Automated end-to-end regression testing',
      'Automatic screenshot capture on test failure',
      'Cross-browser test execution',
    ],
    technologies: ['React', 'Java', 'Selenium', 'TestNG'],
    githubUrl: 'https://github.com/subhikshaiyer1-droid',
    githubLabel: 'View GitHub Profile',
    caseStudyNotes: {
      problem:
        'Multi-step booking flows break easily across different browser engines if form validation or state transitions regress.',
      approach:
        'Built the React frontend booking experience alongside a structured Java + Selenium + TestNG test suite that runs cross-browser checks and captures failure screenshots automatically.',
      outcome:
        'Achieved repeatable regression coverage across flight search, passenger details, and confirmation screens.',
    },
  },
  {
    id: 'sies-offline-campus-nav',
    title: 'SIES GST Offline Campus Navigation',
    category: 'Python & Systems',
    status: 'Functional Build',
    image: 'images/projects/campus-nav.svg',
    shortDescription:
      'An offline-first campus navigation tool for SIES GST featuring interactive blueprints, floor switching, directional arrows, and voice guidance.',
    fullDescription:
      'Built specifically for students and visitors navigating the SIES Graduate School of Technology campus without relying on active cellular connectivity. The application maps floor layouts and delivers clear visual and spoken turn-by-turn cues.',
    features: [
      'Interactive campus blueprint visualization',
      'Multi-floor selection and room lookup',
      'Visual directional arrows along computed paths',
      'Built-in voice guidance for hands-free navigation',
      '100% offline navigation capability',
    ],
    technologies: ['Python', 'Offline Navigation', 'Voice Guidance', 'Spatial Mapping'],
    githubUrl: 'https://github.com/subhikshaiyer1-droid',
    githubLabel: 'View GitHub Profile',
    caseStudyNotes: {
      problem:
        'New students and visitors frequently struggle to locate labs, seminar halls, and departments across campus floors where indoor mobile signal is weak.',
      approach:
        'Developed a Python-based offline navigation application incorporating campus floor plans, directional arrow rendering, and text-to-speech voice prompts.',
      outcome:
        'Delivers reliable, internet-independent indoor wayfinding tailored to the SIES GST campus layout.',
    },
  },
];

export const CURRENTLY_BUILDING = [
  {
    id: 'upcoming-analytics-dashboard',
    domain: 'Data Analytics & BI',
    title: 'End-to-End Business Intelligence & SQL Case Study',
    status: 'In Development',
    description:
      'Cleaning, modeling, and querying real-world tabular datasets using Python, SQL, and Excel PivotTables, paired with an interactive Power BI KPI dashboard.',
    focusAreas: ['Python (Pandas)', 'SQL Queries', 'Excel Modeling', 'Power BI'],
  },
  {
    id: 'upcoming-ml-pipeline',
    domain: 'AI & Machine Learning',
    title: 'Exploratory Predictive Analytics Foundations',
    status: 'Planned / Learning',
    description:
      'Building foundational supervised learning workflows—data preprocessing, feature exploration, and baseline evaluation metrics—using Python.',
    focusAreas: ['Data Preprocessing', 'Exploratory Analysis', 'Predictive Modeling'],
  },
  {
    id: 'upcoming-automation-reporting',
    domain: 'Analytics Engineering',
    title: 'Automated Data Validation & Reporting Toolkit',
    status: 'Scoping',
    description:
      'Combining Python scripting with structured data quality checks to automate repetitive spreadsheet cleaning and summary reporting.',
    focusAreas: ['Python Scripting', 'Data Quality', 'Automated Reporting'],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'google-data-analytics',
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google / Coursera',
    category: 'Data Analytics',
    status: 'In Progress',
    description:
      'Covering spreadsheets, SQL querying, data cleaning, R/visualization concepts, and structured analytical thinking.',
  },
  {
    id: 'technical-certs-slot',
    title: 'Technical Certifications (SQL, Python & BI)',
    issuer: 'Verified Credentials',
    category: 'Technical Certifications',
    status: 'In Progress',
    description:
      'Dedicated space for upcoming verified credentials in SQL databases, Python for data analysis, and Power BI dashboards as assessments are completed.',
  },
  {
    id: 'hackathons-workshops',
    title: 'Hackathons & Technical Workshops',
    issuer: 'SIES GST & Community Events',
    category: 'Hackathons & Workshops',
    status: 'Ongoing Participation',
    description:
      'Active participation slot reserved for collegiate hackathons, hands-on analytics workshops, and engineering sprints.',
  },
  {
    id: 'academic-achievements',
    title: 'Diploma in EXTC — 75.71% Aggregate',
    issuer: 'Vidyalankar Polytechnic',
    category: 'Academic Achievement',
    status: 'Documented',
    description:
      'Completed Diploma in Electronics and Telecommunication Engineering with 75.71% aggregate prior to entering B.E. Computer Engineering.',
  },
];
