export const PROFILE = {
  name: 'Mohd Fahad Ahmed',
  firstName: 'Mohd Fahad',
  lastName: 'Ahmed',
  shortMark: 'MFA',
  roles: ['Software Engineer', 'Backend Developer', 'AI & ML Systems'],
  location: 'Hyderabad, India',
  coordinates: '17.3850° N  78.4867° E',
  email: 'Shamsimran179@gmail.com',
  phone: '+91 9177810290',
  linkedin: 'https://www.linkedin.com/in/mohd-fahad-ahmed-91396b263',
  linkedinLabel: 'linkedin.com/in/mohd-fahad-ahmed-91396b263',
  github: 'https://github.com/fahadimran031',
  githubLabel: 'github.com/fahadimran031',
  summary:
    'Computer Science engineering graduate with SDE internship experience building backend services, REST APIs, and AI-powered applications. National hackathon winner taking systems from model training and interpretability to microservices integration and edge deployment.',
  aboutNarrative: [
    'I build software at the intersection of backend architecture and applied machine learning—systems where models do not stay inside notebooks, but run behind clean REST APIs, resilient databases, and observable services.',
    'At Astra, an early-stage startup of under 30 people, I took an XGBoost investment recommendation engine from initial logic design and SHAP interpretability all the way to Flask REST APIs in production alongside expense-tracking workflows.',
    'Outside startup engineering, I led VigiLens—a deep-learning CCTV intruder detection system—to a national hackathon win, then scaled it while leading a team during my internship at Teleparadigm Networks. Across RAG pipelines, computer vision, and full-stack platforms, I care about systems that hold up under real constraints.'
  ],
  aboutHighlights: [
    { label: 'Academic Standing', value: '8.31 / 10.0 CGPA', detail: 'B.E. CSE · NGIT, Hyderabad' },
    { label: 'University Rank', value: 'Top 11%', detail: 'Osmania University SGPA clearance' },
    { label: 'Recognition', value: 'National Winner', detail: 'Hackathon win with VigiLens AI' },
    { label: 'Startup Role', value: 'Tech Lead', detail: 'Astra Fintech (<30 employees)' }
  ]
};

export const CHAPTERS = [
  { id: 'hero', index: '01', label: 'Index' },
  { id: 'work', index: '02', label: 'Selected Work' },
  { id: 'about', index: '03', label: 'Perspective' },
  { id: 'experience', index: '04', label: 'Timeline' },
  { id: 'skills', index: '05', label: 'Capabilities' },
  { id: 'contact', index: '06', label: 'Contact' }
];

export const PROJECTS = [
  {
    id: 'chef-guru',
    number: '01',
    name: 'Chef Guru',
    subtitle: 'AI-Powered Recipe Recommendation & RAG Microservices',
    category: 'RAG / Fine-Tuning / Microservices',
    visualType: 'rag-pipeline',
    summary:
      'An AI-powered ingredient-to-recipe recommendation platform combining Retrieval-Augmented Generation, QLoRA fine-tuning, semantic vector search, and contextual reranking across a monitored microservices stack.',
    contribution:
      'Fine-tuned Phi-3-mini-4k-instruct with QLoRA on RecipeNLG, built semantic retrieval and reranking pipelines with ChromaDB and Sentence Transformers, and engineered the full Flask, Spring Boot, Redis, MongoDB, Nginx, and React deployment on Raspberry Pi 5.',
    achievements: [
      'Achieved 0.91 BERTScore F1 and 4.3/5 human usability on RecipeNLG evaluations.',
      'Integrated Gemini-powered multilingual recipe support across 20 languages.',
      'Deployed full microservices stack with JWT auth on Raspberry Pi 5 monitored via Prometheus and Grafana.'
    ],
    metrics: [
      { label: 'BERTScore F1', value: '0.91' },
      { label: 'Human Usability', value: '4.3 / 5' },
      { label: 'Languages', value: '20' }
    ],
    technologies: [
      'Python',
      'Flask',
      'Spring Boot',
      'React',
      'Phi-3',
      'DistilBERT',
      'QLoRA',
      'RAG',
      'ChromaDB',
      'Sentence Transformers',
      'Gemini',
      'MongoDB',
      'Redis',
      'Nginx',
      'Prometheus',
      'Grafana'
    ],
    githubUrl: 'https://github.com/fahadimran031'
  },
  {
    id: 'vigilens',
    number: '02',
    name: 'VigiLens',
    subtitle: 'Real-Time AI Security & Surveillance Platform',
    category: 'Computer Vision / National Hackathon Winner',
    visualType: 'vision-grid',
    summary:
      'An intelligent CCTV surveillance and intruder detection platform leveraging computer vision and deep learning to detect suspicious activity in live camera feeds and dispatch automated alerts.',
    contribution:
      'Built and led the CNN/YOLO detection architecture to a national-level hackathon victory, then enhanced the platform and led a development team during an internship at Teleparadigm Networks to scale it into a production-ready surveillance system.',
    achievements: [
      'Won a national-level hackathon and scaled into a production-ready surveillance platform.',
      'Enhanced during internship at Teleparadigm Networks while leading team development.',
      'Reduced false positives and optimized CCTV/IP stream processing for low-latency, continuous multi-feed monitoring.'
    ],
    metrics: [
      { label: 'Recognition', value: 'National Winner' },
      { label: 'Industry Phase', value: 'Teleparadigm' },
      { label: 'Stream Mode', value: 'Multi-Feed IP' }
    ],
    technologies: [
      'Python',
      'Flask',
      'OpenCV',
      'TensorFlow / Keras',
      'CNN',
      'YOLO',
      'React',
      'Docker'
    ],
    githubUrl: 'https://github.com/fahadimran031'
  },
  {
    id: 'cosmex',
    number: '03',
    name: 'Cosmex',
    subtitle: 'AI-Driven 3D Space Exploration & Infotainment',
    category: 'Interactive 3D / RAG / Backend',
    visualType: 'orbital-system',
    summary:
      'An interactive space-themed infotainment platform merging an interactive 3D solar system, educational experiences, and space games with an AI-powered RAG chatbot grounded in live NASA data.',
    contribution:
      'Architected the full-stack RAG pipeline with LangChain and NASA APIs alongside a Java Spring Boot backend backed by PostgreSQL JSONB storage and a Three.js celestial frontend.',
    achievements: [
      'Unified real-time NASA APIs with LangChain RAG for grounded aerospace Q&A.',
      'Modeled structured and semi-structured space telemetry inside PostgreSQL JSONB.',
      'Built interactive 3D solar system navigation and educational modules in React and Three.js.'
    ],
    metrics: [
      { label: 'Core Engine', value: 'Spring + RAG' },
      { label: 'Data Store', value: 'PostgreSQL JSONB' },
      { label: 'Spatial UI', value: 'Three.js' }
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Python',
      'LangChain',
      'RAG',
      'PostgreSQL (JSONB)',
      'React',
      'Three.js',
      'NASA APIs'
    ],
    githubUrl: 'https://github.com/fahadimran031'
  },
  {
    id: 'medical-ocr',
    number: '04',
    name: 'Medical OCR System',
    subtitle: 'Clinical Report Extraction & Diagnostic Structuring',
    category: 'Document AI / OCR / Healthcare',
    visualType: 'ocr-matrix',
    summary:
      'An intelligent medical document processing solution combining transformer-based OCR and multimodal AI to extract laboratory metrics, parse complex clinical reports, and produce structured health insights.',
    contribution:
      'Engineered the Flask document-processing backend integrating Donut OCR-free document understanding, Tesseract text extraction, and Gemini reasoning for structured lab metric interpretation.',
    achievements: [
      'Combined Donut and Tesseract pipelines to capture structured lab parameters from varied report layouts.',
      'Used Gemini to translate raw extracted values into clear, structured health insights.',
      'Exposed clean Flask processing endpoints ready for clinical workflow integration.'
    ],
    metrics: [
      { label: 'OCR Stack', value: 'Donut + Tesseract' },
      { label: 'Interpretation', value: 'Gemini AI' },
      { label: 'API Layer', value: 'Python / Flask' }
    ],
    technologies: ['Python', 'Flask', 'Donut', 'Tesseract', 'Gemini'],
    githubUrl: 'https://github.com/fahadimran031'
  },
  {
    id: 'nethra',
    number: '05',
    name: 'Nethra (AutoAttend)',
    subtitle: 'Automated Facial Recognition Attendance Engine',
    category: 'Computer Vision / Biometric API',
    visualType: 'face-geometry',
    summary:
      'A computer vision-based facial recognition attendance system built to automate identity verification, eliminate manual roll-calls, and generate structured attendance reports.',
    contribution:
      'Developed the computer vision recognition pipeline and Flask REST API with resilient image preprocessing tailored for real-world classroom lighting and variable camera angles.',
    achievements: [
      'Implemented robust preprocessing pipelines handling varying ambient lighting and camera angles.',
      'Automated structured attendance tracking and report generation through a Flask REST API.'
    ],
    metrics: [
      { label: 'Pipeline', value: 'OpenCV + FaceRec' },
      { label: 'Service', value: 'Flask REST API' },
      { label: 'Output', value: 'Auto Reports' }
    ],
    technologies: ['Python', 'OpenCV', 'Face Recognition Library', 'Flask'],
    githubUrl: 'https://github.com/fahadimran031'
  },
  {
    id: 'virtual-vidhya',
    number: '06',
    name: 'Virtual Vidhya',
    subtitle: 'Accessible Rural Education MERN Platform',
    category: 'Full-Stack Web / Social Impact',
    visualType: 'network-nodes',
    summary:
      'A full-stack MERN educational platform engineered to expand access to structured learning materials and digital academic resources for students in underserved rural communities.',
    contribution:
      'Built end-to-end application workflows across MongoDB, Express.js, React, and Node.js focused on lightweight delivery and accessible navigation for students.',
    achievements: [
      'Designed clean, accessible learning resource flows tailored to rural student communities.',
      'Implemented full-stack content management and delivery using the MERN architecture.'
    ],
    metrics: [
      { label: 'Architecture', value: 'MERN Stack' },
      { label: 'Focus', value: 'Rural Access' },
      { label: 'Interface', value: 'React UI' }
    ],
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    githubUrl: 'https://github.com/fahadimran031'
  }
];

export const TIMELINE = [
  {
    id: 'astra',
    type: 'Experience',
    period: '05/2025 – Present',
    subPeriod: '05/2025 – 05/2026 Internship Lifecycle',
    organization: 'Astra',
    role: 'Tech Lead',
    location: 'Hyderabad, India',
    highlights: [
      'Contributed to a fintech platform combining an expense tracker with an AI-driven investment recommendation system at an early-stage startup (under 30 employees).',
      'Designed and trained an XGBoost machine learning model on historical stock price data with SHAP feature importance analysis and market-cap segmentation (small-cap, mid-cap, large-cap) for long-term holding strategies.',
      'Built Flask-based REST APIs serving the recommendation engine and expense-tracking features, carrying the system from initial model logic design to production integration.'
    ],
    tags: ['XGBoost', 'SHAP', 'Flask', 'REST APIs', 'Fintech']
  },
  {
    id: 'teleparadigm',
    type: 'Internship',
    period: 'Post-Hackathon Enhancement',
    subPeriod: 'Industry Scaling Phase',
    organization: 'Teleparadigm Networks',
    role: 'Software Engineering Intern · Team Lead (VigiLens)',
    location: 'Hyderabad, India',
    highlights: [
      'Enhanced the national hackathon-winning VigiLens AI surveillance platform during the internship.',
      'Contributed directly to core backend and computer vision development while leading a team to scale VigiLens toward production-ready multi-feed CCTV/IP deployment.'
    ],
    tags: ['VigiLens', 'Computer Vision', 'Team Leadership', 'Production Scaling']
  },
  {
    id: 'ngit',
    type: 'Education',
    period: '11/2022 – Present',
    subPeriod: 'CGPA: 8.31 / 10.0',
    organization: 'Neil Gogte Institute of Technology',
    role: 'B.E, Computer Science and Engineering',
    location: 'Hyderabad, India',
    highlights: [
      'Maintained an 8.31 / 10.0 CGPA across core computer science, backend systems, databases, and machine learning coursework.',
      'Ranked in the Top 11% in Osmania University (as per SGPA clearance rate in graduation results).'
    ],
    tags: ['Computer Science', '8.31 CGPA', 'Top 11% Osmania University']
  },
  {
    id: 'hackathon',
    type: 'Achievement',
    period: 'National Level',
    subPeriod: '1st Place Recognition',
    organization: 'National Hackathon Winner',
    role: 'Project Lead — VigiLens AI Security System',
    location: 'India',
    highlights: [
      'Built and led the VigiLens CNN-based intruder detection project to a national-level hackathon win.',
      'Independently scaled the winning prototype into a low-latency, production-ready surveillance platform.'
    ],
    tags: ['CNN', 'OpenCV', 'YOLO', 'National Win']
  }
];

export const SKILL_GROUPS = [
  {
    category: 'Programming Languages',
    index: '01',
    items: ['Java', 'Python', 'SQL', 'JavaScript']
  },
  {
    category: 'Backend Development',
    index: '02',
    items: ['Spring Boot', 'Flask', 'Node.js', 'Express.js', 'REST APIs', 'Microservices', 'JWT Auth']
  },
  {
    category: 'Frontend Development',
    index: '03',
    items: ['React', 'Astro', 'Tailwind CSS', 'Three.js']
  },
  {
    category: 'Artificial Intelligence & Machine Learning',
    index: '04',
    items: [
      'TensorFlow / Keras',
      'OpenCV',
      'YOLO',
      'CNN',
      'NLP',
      'RAG',
      'LangChain',
      'LoRA / QLoRA Fine-Tuning',
      'LLMs (Phi-3, Gemini)',
      'DistilBERT',
      'Sentence Transformers',
      'XGBoost',
      'SHAP',
      'OCR (Donut, Tesseract)',
      'BERTScore'
    ]
  },
  {
    category: 'Databases',
    index: '05',
    items: ['PostgreSQL (JSONB)', 'MongoDB', 'Redis', 'ChromaDB']
  },
  {
    category: 'Cloud & DevOps',
    index: '06',
    items: ['Docker', 'Nginx', 'CI/CD', 'Grafana', 'Prometheus']
  },
  {
    category: 'Developer Tools',
    index: '07',
    items: ['Git', 'Postman', 'Power BI', 'Pandas', 'Agile']
  }
];
