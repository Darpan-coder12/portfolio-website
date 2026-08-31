import { ThinkingItem, ProjectItem, ExperienceRole, BackgroundData } from '../types';

export const PERSONAL_INFO = {
  name: 'Darpan Kotagire',
  primaryIdentity: 'Strategy + Product + Business',
  supportingCapabilities: 'Analytics + Technology',
  location: 'Pune, India',
  email: 'kotagiredarpan@gmail.com',
  linkedInUrl: 'https://www.linkedin.com/in/darpan-k-b767ab31b/',
  resumeUrl: 'https://drive.google.com/file/d/166HpmNMBJueLTGNy1te1PT7vExVf3h5Q/view?usp=sharing', // DOC-01
  profilePhotoUrl: 'https://drive.google.com/file/d/1UiPmM4yk8F36admzZ6OsIneZCPcJafpz/view?usp=sharing', // IMG-01
  shortBio: 'I enjoy understanding how businesses work, why products succeed, and how better decisions can be made — bringing together strategy, product thinking, and analysis.',
  keyPositioning: 'Strategy and management consulting-oriented thinking with a strong product management orientation.',
};

export const THINKING_REGISTRY: ThinkingItem[] = [
  {
    id: 'THINK-01',
    title: 'Why GAP Lost Its Place in Fashion',
    linkedInUrl: 'https://www.linkedin.com/posts/darpan-k-b767ab31b_business-01-gap-was-once-everywhere-activity-7475419984018489344-W9Gm',
    thumbnailUrl: 'https://drive.google.com/file/d/1Dnhlx4N7BQGQT6wUumvsxUEf5HtYQwEV/view?usp=sharing',
    category: 'Business Strategy',
    readTime: '3 min read',
  },
  {
    id: 'THINK-02',
    title: 'Why Walmart Failed in Germany',
    linkedInUrl: 'https://www.linkedin.com/posts/darpan-k-b767ab31b_business-02-walmart-didnt-lose-over-activity-7477613164646522880-Ht9g',
    thumbnailUrl: 'https://drive.google.com/file/d/1omy3SMuIoN9AiiQIJz22BOGP6L4Jmgu7/view?usp=sharing',
    category: 'Market Entry & Failure Analysis',
    readTime: '4 min read',
  },
  {
    id: 'THINK-03',
    title: 'Why Google+ Could Not Build a Community',
    linkedInUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7478311527360651264/',
    thumbnailUrl: 'https://drive.google.com/file/d/14hmsNGNhAzhIq11ugktA3ah0n1BwRktv/view?usp=sharing',
    category: 'Product & Social Networks',
    readTime: '3 min read',
  },
  {
    id: 'THINK-04',
    title: 'When Regulation Becomes a Growth Engine',
    linkedInUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7488092194017492992/',
    thumbnailUrl: 'https://drive.google.com/file/d/1IU9QAW3ETKgLbO6uRs18sRnu8JExLNDH/view?usp=sharing',
    category: 'Macro & Policy Strategy',
    readTime: '4 min read',
  },
  {
    id: 'THINK-05',
    title: 'FMCG\'s New Competitive Advantage: Customer Data',
    linkedInUrl: 'https://www.linkedin.com/posts/darpan-k-b767ab31b_fmcg-quickcommerce-businessstrategy-activity-7488454611016654848-0-xF',
    thumbnailUrl: 'https://drive.google.com/file/d/1OOTfkr7AwQWWeSqh5qlHkoScBdnvlgoJ/view?usp=sharing',
    category: 'FMCG & Quick Commerce',
    readTime: '3 min read',
  },
  {
    id: 'THINK-06',
    title: 'Toyota\'s EV Strategy Starts With the Battery',
    linkedInUrl: 'https://www.linkedin.com/posts/darpan-k-b767ab31b_toyota-ev-hybrid-activity-7489179365642014720-MXOP',
    thumbnailUrl: 'https://drive.google.com/file/d/1Ip5Obpohr5FfAYW9zvjjnwWb9CU174xD/view?usp=sharing',
    category: 'Automotive & CleanTech',
    readTime: '4 min read',
  },
  {
    id: 'THINK-07',
    title: 'Why Japan Is Betting on Hybrids',
    linkedInUrl: 'https://www.linkedin.com/posts/darpan-k-b767ab31b_japan-toyota-hybrid-activity-7490628932308852737-iFaM',
    thumbnailUrl: 'https://drive.google.com/file/d/1Y6pxH4PwigMBRUyZYPje_jpgEAQR8hF4/view?usp=sharing',
    category: 'Industrial Policy & Strategy',
    readTime: '3 min read',
  },
  {
    id: 'THINK-08',
    title: 'India\'s Logistics Problem Was an Information Problem',
    linkedInUrl: 'https://www.linkedin.com/posts/darpan-k-b767ab31b_ulip-logistics-supplychain-activity-7489904130816335872-l3SI',
    thumbnailUrl: 'https://drive.google.com/file/d/1l9iNp6bE22KIbfpDqEc0oT84JV0bu3qL/view?usp=sharing',
    category: 'Supply Chain & Infrastructure',
    readTime: '4 min read',
  },
  {
    id: 'THINK-09',
    title: 'The API Layer Behind India\'s Logistics Network',
    linkedInUrl: 'https://www.linkedin.com/posts/darpan-k-b767ab31b_productmanagement-api-productstrategy-activity-7490991297290379264-6LT8',
    thumbnailUrl: 'https://drive.google.com/file/d/1s9leB8GvJMP7xHX-VBxlIr2qfJym3sA3/view?usp=sharing',
    category: 'API & Platform Strategy',
    readTime: '3 min read',
  },
  {
    id: 'THINK-10',
    title: 'How Changi Turned Consulting Into Capability',
    linkedInUrl: 'https://www.linkedin.com/posts/darpan-k-b767ab31b_managementconsulting-accenture-changiairport-activity-7491353688423272449-Ka4z',
    thumbnailUrl: 'https://drive.google.com/file/d/1FVFQjVUkUrcKl4DeH9LHND68dPG0y7RR/view?usp=sharing',
    category: 'Management Consulting',
    readTime: '4 min read',
  },
  {
    id: 'THINK-11',
    title: 'Winning the Interface Isn\'t Winning the Business',
    linkedInUrl: 'https://www.linkedin.com/posts/darpan-k-b767ab31b_businessstrategy-businessmodel-productmanagement-activity-7491716074586144768-HlwS',
    thumbnailUrl: 'https://drive.google.com/file/d/1qat6ogttHsoWN1LYxS6bp2s9KtDiZ6MO/view?usp=sharing',
    category: 'Business Model Strategy',
    readTime: '3 min read',
  },
  {
    id: 'THINK-12',
    title: 'Spotify Won by Making Discovery Personal',
    linkedInUrl: 'https://www.linkedin.com/posts/darpan-k-b767ab31b_productmanagement-spotify-discoverweekly-activity-7492440876426784768-BRQ0',
    thumbnailUrl: 'https://drive.google.com/file/d/1cRyPIyBHyDDgYwrv4pN-aD_xtEqlQJTC/view?usp=sharing',
    category: 'Product Growth & Personalization',
    readTime: '4 min read',
  },
];

export const WORK_PROJECTS: ProjectItem[] = [
  {
    id: 'easedata',
    title: 'EaseData',
    description: 'A Python-based database management system built with MySQL and a command-line interface (CLI). The project focuses on making core database creation, connection, management and interaction possible through a simple CLI-based system. It supports CRUD operations and password-based authentication for controlled access. Core MySQL functionality was implemented for creating and managing databases and table structures.',
    technology: ['Python', 'MySQL', 'CLI'],
    evidenceType: 'flow-diagram',
    flowSteps: [
      { title: 'User Input', subtitle: 'CLI Interface' },
      { title: 'Authentication', subtitle: 'Password Verification' },
      { title: 'Python Application', subtitle: 'Core Business Logic' },
      { title: 'MySQL Database', subtitle: 'Schema & Storage Engine' },
      { title: 'CRUD Operations', subtitle: 'Database Management' }
    ]
  },
  {
    id: 'power-bi-sales',
    title: 'Power BI E-commerce Sales Analysis',
    description: 'An interactive Power BI dashboard built to analyse e-commerce sales data and turn raw sales information into useful business insights. The dashboard uses interactive drill-downs, filters and slicers to allow users to explore the data from different perspectives. Power Query was used for data transformation and DAX was used to create calculated measures.',
    technology: ['Microsoft Power BI'],
    evidenceType: 'video',
    evidenceUrl: 'https://drive.google.com/file/d/1doBsZmlMIpTpIMCptZ0KZgUEPdw4YPKx/view?usp=sharing',
  },
  {
    id: 'learnify-mockup',
    title: 'Learnify — Gamified Learning App',
    description: 'A product-management project for Learnify, an EdTech learning app for middle-school students. The core problem was high early-stage drop-off: approximately 70% of users stopped after completing only three lessons. Feedback indicated that the existing gamified rewards were not motivating enough. The proposed solution introduced a more engaging reward and competition system built around Peer Challenges, progress-based badges and periodic leaderboards.\n\nThe experience includes:\n• Peer Challenges\n• Badges whose relevance/value varies with progress\n• Peer-circle ranking, Country-wide ranking, and Global ranking\n• Points earned through lessons and non-lesson activities such as quizzes and tournaments\n• Weekly/seasonal leaderboard resets while badges and achievements remain permanent\n\nThe project also includes the UX journey and interactive mockup for the redesigned experience.',
    technology: ['Product Strategy', 'UX/UI Design', 'Prototyping'],
    evidenceType: 'prototype',
    evidenceUrl: 'https://learnify-mockup.vercel.app/',
  },
  {
    id: 'customer-grading-tool',
    title: 'Customer Grading & Blacklisting Tool',
    description: 'A business-oriented .exe application designed to grade customers into A/B/C categories and flag higher-risk customers using rule-based logic and fuzzy matching. The tool was designed to be configurable rather than hard-coded. A .txt configuration system allows grading criteria and column mappings to be changed without modifying the core application code, making the tool more flexible and scalable.',
    technology: ['Python', '.exe Application', 'Rule-based Logic', 'Fuzzy Matching', 'Configuration-driven Processing'],
    evidenceType: 'nda-flow-diagram',
    ndaNote: 'This project is covered by an NDA. Core proprietary code and customer data are omitted. Displayed below is the non-confidential system architecture logic flow.',
    flowSteps: [
      { title: 'Customer Data', subtitle: 'Raw Input Datasets' },
      { title: 'Data Processing', subtitle: 'Fuzzy Matching Engine' },
      { title: 'Grading Rules', subtitle: 'Configurable .txt Engine' },
      { title: 'A/B/C Grade + Risk Flag', subtitle: 'Risk Profiling Output' },
      { title: 'Business Decision', subtitle: 'Leadership Action' }
    ]
  }
];

export const KEY_METRICS = [
  {
    metric: '₹100 Cr → ₹125 Cr',
    label: 'Sales Revenue Impact',
    context: 'Corporate Sales Strategy',
    description: 'Contributed to sales strategy expansion at DMS Consulting'
  },
  {
    metric: '30 hrs/wk',
    label: 'Leadership Workload',
    context: 'Process Efficiency',
    description: 'Reduced from ~50 hrs/wk via operational restructuring'
  },
  {
    metric: '5–7 Hours',
    label: 'QA Cycle Time',
    context: 'Manufacturing QA Tool',
    description: 'Cut process time down from 7–9 business days'
  },
  {
    metric: '35–40 Days',
    label: 'Delivery Timelines',
    context: 'Workflow Optimization',
    description: 'Reduced delivery cycle down from 49 days'
  }
];

export const EXPERIENCE_DATA: ExperienceRole = {
  company: 'DMS Strategy & Management Consulting',
  role: 'Strategy & Management Consultant',
  dates: 'October 2025 – May 2026',
  location: 'Pune, India',
  coreTheme: 'Business problem → Strategy → Data → Technology/AI → Process improvement → Measurable business outcome',
  highlights: [
    {
      category: 'Strategy & Business Transformation',
      items: [
        'Worked on business strategy, corporate strategy and business transformation initiatives.',
        'Contributed to a sales strategy that helped increase sales from ₹100 Cr to ₹125 Cr.',
        'Worked on process improvement and operational efficiency initiatives.',
        'Helped reduce leadership workload from approximately 50 hours/week to 30 hours/week.',
        'Helped reduce delivery timelines from 49 days to approximately 35–40 days.'
      ]
    },
    {
      category: 'AI Strategy & Automation',
      items: [
        'Worked on AI strategy and implementation for business use cases.',
        'Explored and implemented Agentic AI and AI workflows.',
        'Identified business processes where AI/software could reduce manual effort and improve efficiency.'
      ]
    },
    {
      category: 'Software / Business Tools',
      items: [
        'Built software/application solutions for business processes rather than purely technical projects.',
        'Built a QA software solution for a manufacturing firm, reducing a process from approximately 7–9 business days to 5–7 hours.',
        'Built a Reorder Point Tool to help prevent overstocking/understocking and improve working-capital efficiency.',
        'Worked on dashboard automation, data analysis and data structuring.',
        'Built .exe-based micro-applications for business users.'
      ]
    }
  ]
};

export const BACKGROUND_DATA: BackgroundData = {
  education: {
    institution: 'Pune Institute of Computer Technology (PICT), Pune',
    degree: 'Bachelor of Engineering — Computer Engineering',
    gradYear: 'Graduated: 2025',
    location: 'Pune, India'
  },
  leadership: {
    title: 'Operations & Marketing Head',
    organization: 'PICT Debate Society',
    highlights: [
      'Led a 20-member team across operational planning, sponsorships, and event execution.',
      'Organized Intra-Paricharcha 2024 with 80+ active participants.',
      'Managed cross-functional workflows between marketing, operations, and external partner outreach.'
    ]
  },
  speakingMUN: [
    { event: 'DTMUN', award: 'High Commendation (2nd Place)' },
    { event: 'PICT MUN AdLib', award: 'Best Speaker (1st Place)' },
    { event: 'AIT MUN', award: 'Special Mention (3rd Place)' }
  ],
  skills: [
    {
      category: 'Strategy & Business',
      items: [
        'Business strategy',
        'Strategy Consulting',
        'Business analysis',
        'Product thinking',
        'Product Vision & Strategy',
        'MVP Development',
        'A/B Testing',
        'Stakeholder Management',
        'Agile',
        'PRDs'
      ]
    },
    {
      category: 'Analytics',
      items: [
        'MySQL',
        'Microsoft Power BI',
        'Python',
        'Data Analysis'
      ]
    },
    {
      category: 'Technology (Conceptual)',
      description: 'Understanding how software and technology systems work at a conceptual level. Focus on technology architecture, logic flows, component interactions, and AI/tech stacks for strategic business impact.',
      items: [
        'Applied Software Logic',
        'System Architecture & Flow Analysis',
        'AI Workflows & Business Implications',
        'Data Structuring & Tooling',
        'C++',
        'OOP',
        'REST APIs',
        'Operating Systems (O.S)',
        'DBMS',
        'Computer Networks',
        'Microsoft Copilot',
        'Microsoft 365',
        'Microsoft Excel',
        'Figma',
        'Notion',
        'Zoho Projects',
        'Jira'
      ]
    }
  ]
};
