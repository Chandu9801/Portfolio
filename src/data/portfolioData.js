export const portfolioData = {
  personal: {
    name: "Chandan Kumbhakar",
    shortName: "Chandan",
    initials: "CK",
    title: "Backend Web Developer & AI/ML Enthusiast",
    tagline: "Designing scalable backend architectures, high-throughput REST APIs, and modern data-driven systems.",
    location: "Dhanbad, Jharkhand, India",
    email: "ck597436@gmail.com",
    phone: "+91 9801360997",
    whatsapp: "https://wa.me/919801360997",
    github: "https://github.com/Chandu9801",
    linkedin: "https://www.linkedin.com/",
    institution: "NSHM Knowledge Campus, Durgapur",
    university: "MAKAUT University",
    degree: "Bachelor of Technology in Computer Science & Engineering",
    duration: "2023 – 2027",
    cgpa: "7.5",
    status: "Available for Internships & Full-time Roles",
  },

  typewriterRoles: [
    "Backend Web Developer",
    "REST API Architect",
    "Node.js & MongoDB Specialist",
    "B.Tech CSE Student (2023-27)",
    "AI & ML Enthusiast",
    "Problem Solver & Builder"
  ],

  stats: [
    { value: "7.5", label: "CGPA (MAKAUT)", sublabel: "Computer Science" },
    { value: "3+", label: "Internships", sublabel: "AICTE & Industry" },
    { value: "4+", label: "Core Projects", sublabel: "APIs & Systems" },
    { value: "10+", label: "Tech Stack Tools", sublabel: "Production Ready" }
  ],

  about: {
    paragraph1: "I am a Computer Science & Engineering undergraduate at NSHM Knowledge Campus, Durgapur (MAKAUT) with a strong foundation in backend software engineering, API architecture, and artificial intelligence.",
    paragraph2: "With hands-on experience spanning multiple internships—from developing scalable Node.js/Express backends at AICTE EduSkills to data preprocessing in AI/ML pipelines and human operations at KaroStartup—I bridge robust server-side engineering with practical problem solving.",
    paragraph3: "My core expertise revolves around architecting RESTful services, secure JWT authentication mechanisms, MongoDB schema design, and integrating modern machine learning workflows using Python.",
    highlights: [
      "Backend Architecture & RESTful APIs",
      "Node.js & Express Ecosystem",
      "MongoDB & Database Design",
      "Authentication & JWT Security",
      "AI / ML Data Preprocessing",
      "MAKAUT CSE (2023-2027)"
    ]
  },

  skills: [
    {
      category: "Backend & Architecture",
      icon: "Server",
      color: "from-blue-500 to-indigo-500",
      description: "Server-side logic, API endpoints, database operations and secure services.",
      items: [
        { name: "Node.js", level: 90 },
        { name: "Express.js", level: 88 },
        { name: "REST APIs & Endpoints", level: 92 },
        { name: "CRUD Operations & MVC", level: 94 },
        { name: "JWT Auth & Security", level: 86 },
        { name: "MongoDB & Mongoose", level: 88 },
        { name: "MongoDB Compass", level: 85 }
      ]
    },
    {
      category: "Programming Languages",
      icon: "Code2",
      color: "from-purple-500 to-pink-500",
      description: "Core computer science languages and programming fundamentals.",
      items: [
        { name: "Python", level: 88 },
        { name: "JavaScript (ES6+)", level: 85 },
        { name: "Java", level: 78 },
        { name: "C Language", level: 80 },
        { name: "SQL & Relational Queries", level: 82 }
      ]
    },
    {
      category: "AI/ML & Developer Tools",
      icon: "Cpu",
      color: "from-cyan-500 to-blue-500",
      description: "Machine learning toolkits, version control, and collaboration tools.",
      items: [
        { name: "NumPy & Pandas", level: 84 },
        { name: "Scikit-learn", level: 80 },
        { name: "Git & GitHub", level: 90 },
        { name: "VS Code & Postman", level: 92 },
        { name: "MS Excel & Analytics", level: 85 },
        { name: "Canva & UI Prototyping", level: 82 }
      ]
    }
  ],

  projects: [
    {
      id: "auth-system",
      num: "01",
      title: "Backend Authentication & Security System",
      badge: "Security & Auth Core",
      badgeColor: "text-blue-400 border-blue-500/30 bg-blue-500/10",
      description: "A production-ready enterprise authentication service engineered with Node.js, Express, and MongoDB. Features secure registration, hashed password verification with bcrypt, JWT token issuing, cookie session handling, and protected route middlewares.",
      tags: ["Node.js", "Express.js", "MongoDB", "JWT Auth", "Bcrypt", "REST API", "Security"],
      highlights: [
        "Secure User Registration and Login flow",
        "Stateless JSON Web Token (JWT) verification",
        "Role-based route guarding & sanitization",
        "MongoDB schema with validation & indexing"
      ],
      github: "https://github.com/Chandu9801/Portfolio",
      demo: "#"
    },
    {
      id: "student-api",
      num: "02",
      title: "Student Management RESTful API",
      badge: "Enterprise API",
      badgeColor: "text-purple-400 border-purple-500/30 bg-purple-500/10",
      description: "Comprehensive REST API architecture with full CRUD capability for student records, enrollment workflows, grading matrices, and performance metrics. Designed with clean MVC separation, pagination, dynamic filtering, and error handling middleware.",
      tags: ["REST APIs", "CRUD Operations", "Node.js", "Express.js", "MongoDB", "Postman"],
      highlights: [
        "Full CRUD functionality for student data",
        "Query pagination, sorting, and field filtering",
        "Custom error handling middleware & response formatting",
        "Postman collection tested across 30+ endpoints"
      ],
      github: "https://github.com/Chandu9801/Portfolio",
      demo: "#"
    },
    {
      id: "ai-ml-pipeline",
      num: "03",
      title: "AI/ML Data Preprocessing & Model Evaluator",
      badge: "AI / Data Science",
      badgeColor: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
      description: "Machine learning experimentation pipeline developed during EduSkills AI/ML internship. Includes automated handling of missing data, categorical feature encoding, feature scaling, and comparative model evaluation using Scikit-learn algorithms.",
      tags: ["Python", "Scikit-learn", "Pandas", "NumPy", "Data Preprocessing", "ML Evaluation"],
      highlights: [
        "Automated exploratory data analysis pipeline",
        "Feature scaling and one-hot encoding workflows",
        "Model accuracy, precision, recall & ROC-AUC scoring",
        "Tested on standard classification & regression benchmarks"
      ],
      github: "https://github.com/Chandu9801/Portfolio",
      demo: "#"
    },
    {
      id: "portfolio-app",
      num: "04",
      title: "Modern Cyber Developer Portfolio",
      badge: "Featured Showcase",
      badgeColor: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
      description: "Interactive portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Three.js 3D wireframe visuals. Features glassmorphism cards, ambient particle canvas, interactive cursor, and smooth scroll spy navigation.",
      tags: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Three.js", "Lucide React"],
      highlights: [
        "Interactive 3D Three.js wireframe hero visual",
        "Custom particle starfield & floating cyber shapes",
        "Smooth Framer Motion entrance & scroll transitions",
        "Full responsive glassmorphic mobile navigation"
      ],
      github: "https://github.com/Chandu9801/Portfolio",
      demo: "#"
    }
  ],

  experience: [
    {
      role: "Backend Web Development Intern",
      company: "AICTE EduSkills Foundation",
      period: "Jan 2026 – Present",
      status: "CURRENT",
      statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
      description: "Engineered scalable backend web applications using Node.js and Express.js framework. Built and tested RESTful APIs integrated with MongoDB database, implementing robust CRUD operations and secure user authentication systems.",
      skills: ["Node.js", "Express.js", "MongoDB", "RESTful APIs", "CRUD Operations", "Authentication"]
    },
    {
      role: "HR Intern",
      company: "KaroStartup",
      period: "Feb 2025 – Aug 2025",
      status: "COMPLETED",
      statusColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
      description: "Assisted talent acquisition teams in recruitment and interview coordination processes. Managed candidate communications, scheduled evaluations, and maintained streamlined HR operations documentation.",
      skills: ["Recruitment", "Coordination", "Communication", "HR Documentation", "Team Collaboration"]
    },
    {
      role: "Virtual Intern – AI & ML",
      company: "EduSkills (AICTE)",
      period: "2025",
      status: "ACADEMIC",
      statusColor: "bg-purple-500/10 text-purple-400 border-purple-500/30",
      description: "Participated in hands-on AI/ML engineering modules. Implemented machine learning workflows involving data preprocessing, exploratory data analysis, and predictive model evaluation using Python, NumPy, Pandas, and Scikit-learn.",
      skills: ["Python", "AI & ML", "NumPy", "Pandas", "Scikit-learn", "Model Evaluation"]
    }
  ],

  certifications: [
    {
      title: "Google Cloud – Generative AI Fundamentals",
      issuer: "Google Cloud",
      year: "2025",
      icon: "Cloud",
      gradient: "from-blue-500/20 to-cyan-500/20",
      badgeColor: "text-blue-400 border-blue-500/30 bg-blue-500/10",
      desc: "Foundations of generative models, large language models (LLMs), attention mechanisms, and prompt engineering on Google Cloud."
    },
    {
      title: "Data Visualization: Empowering Business with Effective Insights",
      issuer: "TATA",
      year: "2025",
      icon: "BarChart3",
      gradient: "from-purple-500/20 to-pink-500/20",
      badgeColor: "text-purple-400 border-purple-500/30 bg-purple-500/10",
      desc: "Business intelligence visual storytelling, stakeholder metric dashboards, and exploratory data synthesis."
    },
    {
      title: "Artificial Intelligence & Machine Learning",
      issuer: "EduSkills (AICTE)",
      year: "2025",
      icon: "Brain",
      gradient: "from-emerald-500/20 to-teal-500/20",
      badgeColor: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
      desc: "Supervised and unsupervised learning, model validation, hyperparameter tuning, and data preparation pipelines."
    },
    {
      title: "Backend Development with Node.js & MongoDB",
      issuer: "AICTE EduSkills",
      year: "2026",
      icon: "Database",
      gradient: "from-amber-500/20 to-orange-500/20",
      badgeColor: "text-amber-400 border-amber-500/30 bg-amber-500/10",
      desc: "Mastery of asynchronous Node.js runtimes, Express middlewares, MongoDB aggregation, Mongoose schemas, and secure REST APIs."
    }
  ],

  education: {
    institution: "NSHM Knowledge Campus, Durgapur",
    degree: "Bachelor of Technology in Computer Science & Engineering",
    university: "MAKAUT University (Maulana Abul Kalam Azad University of Technology)",
    period: "2023 – 2027",
    cgpa: "7.5",
    location: "Durgapur, West Bengal",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Java/C++)",
      "Database Management Systems (DBMS & SQL)",
      "Computer Networks & Protocols",
      "Operating Systems",
      "Artificial Intelligence & Machine Learning"
    ]
  }
};
