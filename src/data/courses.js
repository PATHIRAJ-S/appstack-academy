export const courses = [
  {
    id: "full-stack-development",
    title: "Full Stack Web Development",
    badge: "Most Popular",
    shortDescription: "Master modern MERN stack web development from scratch. Build real production applications, REST APIs, and database-driven web platforms.",
    fullDescription: "Our Full Stack Development program is designed to turn beginners and coding enthusiasts into job-ready software engineers. You will learn frontend UI development with React, backend service design with Node.js and Express, database architecture with MongoDB and PostgreSQL, and deployment workflows with Docker and Cloud hosting.",
    category: "Full Stack",
    duration: "6 Months",
    level: "Beginner to Advanced",
    format: "Live Interactive + Hands-on Labs",
    iconName: "Code",
    technologies: ["HTML5/CSS3", "JavaScript ES6+", "React.js", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "Tailwind CSS", "Git & GitHub"],
    rating: 4.9,
    studentsCount: "450+",
    projectsCount: "8 Portfolio Projects",
    prerequisites: "Basic computer knowledge. No prior coding experience required.",
    modules: [
      {
        title: "Module 1: Web Foundation & Responsive Design",
        duration: "4 Weeks",
        topics: ["HTML5 Semantic Markup", "CSS3 Grid & Flexbox Layouts", "Tailwind CSS Design Systems", "Responsive Mobile-First Architecture", "Git Version Control & GitHub Workflows"]
      },
      {
        title: "Module 2: Advanced JavaScript & ES6+",
        duration: "4 Weeks",
        topics: ["DOM Manipulation & Events", "Asynchronous JS, Promises & Async/Await", "FETCH & REST API Consumption", "Object-Oriented & Functional Programming", "State Management Concepts"]
      },
      {
        title: "Module 3: Modern Frontend with React.js",
        duration: "6 Weeks",
        topics: ["React Components, JSX & Props", "React Hooks (useState, useEffect, useReducer, useContext)", "React Router v6 Navigation", "Custom Hooks & Performance Optimization", "State Management with Redux Toolkit"]
      },
      {
        title: "Module 4: Backend Engineering with Node.js & Express",
        duration: "6 Weeks",
        topics: ["Node.js Architecture & Event Loop", "Express Server Routing & Middleware", "RESTful API Architecture & Authentication (JWT, OAuth)", "Database Design with MongoDB & Mongoose", "SQL Relational Databases with PostgreSQL & Prisma"]
      },
      {
        title: "Module 5: Internship Project & Deployment",
        duration: "4 Weeks",
        topics: ["Full Stack E-Commerce Platform Project", "CI/CD Pipeline Setup", "Deployment on Vercel, Netlify & AWS", "Code Reviews & Performance Audits", "Resume & Portfolio Preparation"]
      }
    ],
    projectsBuilt: [
      { name: "SaaS Dashboard with Analytics", description: "Real-time user management and analytics portal built with React & Node API.", tech: ["React", "Express", "MongoDB", "Tailwind"] },
      { name: "Multi-Vendor E-Commerce Portal", description: "Complete online shopping platform with cart, checkout, payment gateway & admin dashboard.", tech: ["MERN Stack", "Stripe API", "Redux"] },
      { name: "Real-Time Chat & Collaboration App", description: "Instant messaging application with rooms, file uploads & online presence indicators.", tech: ["React", "Socket.io", "Node.js"] }
    ],
    skillsAcquired: ["Full Stack System Architecture", "REST API Design & Integration", "Database Design & Optimization", "Modern React State Management", "Authentication & Security Best Practices", "Git Collaboration & Agile Workflows"],
    whoCanJoin: ["College Students & Recent Graduates", "IT Career Switchers", "Self-Taught Developers seeking structured mastery", "Entrepreneurs wanting to build their own tech products"],
    careerOpportunities: ["Full Stack Engineer", "Frontend Developer", "Node.js Backend Developer", "MERN Stack Specialist", "Web Application Engineer"],
    certificateInfo: "Includes Industry-Recognized AppStack Full Stack Developer Certificate with QR verification code and verifiable credential link.",
    faqs: [
      { question: "Is this course suitable for complete beginners?", answer: "Yes! We start from absolute fundamentals of web design and progressively build up to advanced backend microservices." },
      { question: "What kind of project support will I get?", answer: "Every student is assigned a dedicated mentor for project code reviews, debugging sessions, and architectural guidance." },
      { question: "Will I get an internship opportunity upon completion?", answer: "Yes, top performers and students completing all capstone projects are awarded direct entry into the AppStack Internship Program." }
    ]
  },
  {
    id: "frontend-development",
    title: "Frontend Engineering with React",
    badge: "Trending",
    shortDescription: "Build lightning-fast, visually stunning interactive web applications using React 18, Tailwind CSS, TypeScript, and modern state management.",
    fullDescription: "Master modern user interface engineering. Learn to translate complex Figma designs into responsive, accessible, pixel-perfect web applications with clean code standards, smooth Framer Motion animations, and ultra-performant React component architecture.",
    category: "Frontend",
    duration: "3 Months",
    level: "Beginner to Intermediate",
    format: "Live Interactive + UI Build Sprints",
    iconName: "Layout",
    technologies: ["React.js", "JavaScript ES6+", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux Toolkit", "Vite", "REST APIs"],
    rating: 4.8,
    studentsCount: "320+",
    projectsCount: "5 Responsive Apps",
    prerequisites: "Basic familiarity with HTML and CSS.",
    modules: [
      {
        title: "Module 1: Advanced Modern CSS & Tailwind",
        duration: "3 Weeks",
        topics: ["Tailwind Utility First Workflow", "CSS Grid, Flexbox & Custom Variables", "Glassmorphism & Dark Mode Implementation", "Responsive Design Patterns"]
      },
      {
        title: "Module 2: JavaScript Deep Dive & Async Programming",
        duration: "3 Weeks",
        topics: ["ES6+ Data Structures & Methods", "Promises, Async/Await & API Fetching", "Local Storage & Session State", "Clean Code & Modular JS"]
      },
      {
        title: "Module 3: Master React Core & Ecosystem",
        duration: "4 Weeks",
        topics: ["React 18 Features", "Hooks & Custom Hook Architecture", "Context API & Redux Toolkit", "Framer Motion Micro-animations"]
      },
      {
        title: "Module 4: Capstone UI Sprint & Portfolio Deployment",
        duration: "2 Weeks",
        topics: ["Complex Dashboard Interface Project", "Lighthouse Performance Tuning", "Accessibility (a11y) Compliance", "Vercel Deployment"]
      }
    ],
    projectsBuilt: [
      { name: "FinTech Banking Dashboard", description: "Interactive analytics dashboard with dynamic charts and dark mode.", tech: ["React", "Tailwind", "Chart.js"] },
      { name: "Streaming Video Discovery App", description: "Movie discovery platform querying TMDB API with infinite scroll.", tech: ["React", "REST API", "Framer Motion"] }
    ],
    skillsAcquired: ["Pixel-perfect UI Component Design", "React State & Context Architecture", "API Integration & Async Data Handling", "Modern Animation & Micro-interactions"],
    whoCanJoin: ["Designers transitioning to code", "Junior Web Developers wanting React expertise", "Students wanting high-demand frontend skills"],
    careerOpportunities: ["Frontend Developer", "React Developer", "UI/UX Engineer", "Web Interface Developer"],
    certificateInfo: "AppStack Certified Frontend Specialist Certificate.",
    faqs: [
      { question: "Do I need to know JavaScript before taking React?", answer: "We cover core JavaScript ES6+ in the first phase of the course so you feel confident before starting React." }
    ]
  },
  {
    id: "python-programming",
    title: "Python Programming & Automation",
    badge: "Core Tech",
    shortDescription: "Learn Python from fundamentals to advanced concepts, automation scripts, web scrapers, data analysis, and Django backend APIs.",
    fullDescription: "Python is the most versatile programming language in tech today. This course equips you with Python fundamentals, object-oriented principles, file handling, web scraping, automation scripts, SQL databases, and building robust RESTful APIs with Django/FastAPI.",
    category: "Programming",
    duration: "3 Months",
    level: "Beginner to Intermediate",
    format: "Live Hands-on Coding",
    iconName: "Terminal",
    technologies: ["Python 3", "Django", "FastAPI", "SQLite/PostgreSQL", "Pandas", "BeautifulSoup", "Git", "Postman"],
    rating: 4.9,
    studentsCount: "380+",
    projectsCount: "6 Practical Scripts & APIs",
    prerequisites: "No prior experience required.",
    modules: [
      {
        title: "Module 1: Python Basics & Logic Building",
        duration: "3 Weeks",
        topics: ["Syntax, Variables & Data Types", "Control Flow, Loops & Conditionals", "Functions, Modules & Packages", "Error & Exception Handling"]
      },
      {
        title: "Module 2: OOP & Data Manipulation",
        duration: "3 Weeks",
        topics: ["Classes, Objects & Inheritance", "File Input/Output & JSON Parsing", "Web Scraping with BeautifulSoup", "Data Basics with Pandas"]
      },
      {
        title: "Module 3: Web Backend with FastAPI & Django",
        duration: "4 Weeks",
        topics: ["HTTP Protocol & REST API Principles", "FastAPI Routes & Pydantic Validation", "Django ORM & Models", "Authentication & JWT"]
      },
      {
        title: "Module 4: Practical Automation & Capstone Project",
        duration: "2 Weeks",
        topics: ["Automated Report Generator", "Database Migration & Querying", "API Deployment to Render/Cloud"]
      }
    ],
    projectsBuilt: [
      { name: "Automated Web Data Scraper", description: "Extracts real-time product prices and generates Excel/JSON reports.", tech: ["Python", "BeautifulSoup", "Pandas"] },
      { name: "RESTful Task Management API", description: "Secure backend API for task tracking with JWT authentication.", tech: ["Python", "FastAPI", "PostgreSQL"] }
    ],
    skillsAcquired: ["Pythonic Code Writing", "Web Automation & Scraping", "Backend API Development", "Database Querying with ORMs"],
    whoCanJoin: ["Beginners entering programming", "Data enthusiasts", "Students wanting strong backend fundamentals"],
    careerOpportunities: ["Python Developer", "Backend Developer", "Automation Engineer", "Junior Data Engineer"],
    certificateInfo: "AppStack Certified Python Developer Certificate.",
    faqs: [
      { question: "Can I switch to Data Science or Django later with this course?", answer: "Absolutely. Python provides the foundation for both Web Backend and Data Science/AI tracks." }
    ]
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design & Product Strategy",
    badge: "Creative",
    shortDescription: "Design intuitive digital products. Master Figma, user research, wireframing, interactive prototyping, and design systems.",
    fullDescription: "Transform ideas into sleek, user-centric mobile apps and websites. Learn user research methodology, information architecture, wireframing, UI visual hierarchy, interactive prototyping in Figma, and design system creation.",
    category: "Design",
    duration: "3 Months",
    level: "Beginner to Advanced",
    format: "Design Studio Workshops",
    iconName: "Figma",
    technologies: ["Figma", "FigJam", "Wireframing", "Prototyping", "Design Systems", "Usability Testing", "Color Theory", "Typography"],
    rating: 4.8,
    studentsCount: "210+",
    projectsCount: "3 Case Studies",
    prerequisites: "Creative mindset and interest in visual digital interfaces.",
    modules: [
      {
        title: "Module 1: UX Research & Product Strategy",
        duration: "3 Weeks",
        topics: ["User Personas & Journey Mapping", "Information Architecture & User Flows", "Competitive Analysis & UX Heuristics"]
      },
      {
        title: "Module 2: UI Visual Design Principles",
        duration: "3 Weeks",
        topics: ["Grid Systems & Spacing Rules", "Color Psychology & Contrast Guidelines", "Typography Hierarchy & Layout Design"]
      },
      {
        title: "Module 3: Advanced Figma & Design Systems",
        duration: "4 Weeks",
        topics: ["Figma Components & Auto-Layout 5.0", "Interactive Micro-Prototypes & Smart Animate", "Creating Reusable Design Tokens & UI Kits"]
      },
      {
        title: "Module 4: Portfolio Case Study & Design Handoff",
        duration: "2 Weeks",
        topics: ["Complete Mobile App UX Case Study", "Usability Testing & Feedback Loops", "Developer Handoff Documentation"]
      }
    ],
    projectsBuilt: [
      { name: "Health & Fitness Mobile App Design", description: "Complete end-to-end UI/UX case study with interactive prototype in Figma.", tech: ["Figma", "UX Research", "Prototyping"] },
      { name: "SaaS Marketing Landing Page Kit", description: "High-converting modern landing page UI kit with dark mode variants.", tech: ["Figma", "Design Systems"] }
    ],
    skillsAcquired: ["Figma Mastery", "User Research & Usability Testing", "Design System Architecture", "High-Fidelity Interactive Prototyping"],
    whoCanJoin: ["Graphic designers expanding to digital UI", "Product managers", "Students interested in product design"],
    careerOpportunities: ["UI/UX Designer", "Product Designer", "Figma Specialist", "Visual UI Developer"],
    certificateInfo: "AppStack Certified Product & UI/UX Designer.",
    faqs: [
      { question: "Do I need coding knowledge for UI/UX design?", answer: "No coding is required! You will focus on design thinking, visual aesthetics, and Figma prototyping." }
    ]
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing & Growth Strategy",
    badge: "High Growth",
    shortDescription: "Drive traffic, conversion, and online brand growth. Master SEO, Performance Marketing, Social Media Strategy, and Analytics.",
    fullDescription: "Build end-to-end digital marketing campaigns that generate revenue. Learn Google Ads, Facebook & Instagram Ads, Search Engine Optimization (SEO), Email Marketing automation, Content Strategy, and Google Analytics 4 tracking.",
    category: "Marketing",
    duration: "3 Months",
    level: "Beginner to Professional",
    format: "Live Campaign Management",
    iconName: "TrendingUp",
    technologies: ["Google Ads", "Meta Ads Manager", "SEO Tools (Ahrefs/SEMrush)", "Google Analytics 4", "Canva", "Mailchimp", "WordPress SEO"],
    rating: 4.7,
    studentsCount: "260+",
    projectsCount: "4 Live Campaigns",
    prerequisites: "Basic internet navigation and social media awareness.",
    modules: [
      {
        title: "Module 1: Search Engine Optimization (SEO)",
        duration: "3 Weeks",
        topics: ["On-Page & Technical SEO Audits", "Keyword Research & Content Strategy", "Link Building & Local SEO Strategy"]
      },
      {
        title: "Module 2: Performance Marketing & Paid Ads",
        duration: "4 Weeks",
        topics: ["Google Search, Display & YouTube Ads", "Meta (Facebook/Instagram) Ad Targeting & Funnels", "Ad Copywriting & Creative Design"]
      },
      {
        title: "Module 3: Content Marketing & Social Media",
        duration: "3 Weeks",
        topics: ["Social Media Content Calendars", "Short-Form Video Marketing Strategy", "Email Marketing Automation & Lead Magnet Funnels"]
      },
      {
        title: "Module 4: Web Analytics & Campaign Optimization",
        duration: "2 Weeks",
        topics: ["Google Analytics 4 Setup & Event Tracking", "Conversion Rate Optimization (CRO)", "ROI & ROAS Reporting Dashboards"]
      }
    ],
    projectsBuilt: [
      { name: "Local Business SEO Audit & Ranking Sprint", description: "Optimized a business website to rank in Google Local Pack top 3.", tech: ["SEO", "Google Business Profile", "Ahrefs"] },
      { name: "E-Commerce Meta Ad Campaign", description: "Targeted Facebook/Instagram ad campaign generating 4.2x ROAS.", tech: ["Meta Ads Manager", "GA4", "Canva"] }
    ],
    skillsAcquired: ["Search Engine Optimization", "Paid Advertising Management", "Social Media Funnel Architecture", "Analytics & Conversion Tracking"],
    whoCanJoin: ["Entrepreneurs & Small Business Owners", "Marketing Graduates", "Freelancers seeking digital clients"],
    careerOpportunities: ["Digital Marketing Executive", "SEO Specialist", "Performance Marketing Associate", "Social Media Strategist"],
    certificateInfo: "AppStack Certified Digital Growth Marketer Certificate.",
    faqs: [
      { question: "Do we manage live budgets in class?", answer: "Yes, students work with real campaign budgets and live analytics to gain practical experience." }
    ]
  },
  {
    id: "embedded-systems-firmware",
    title: "Embedded Systems & Firmware Development",
    badge: "High Growth",
    shortDescription: "Master embedded programming, microcontrollers, Embedded C, sensor interfacing, hardware debugging, and real-time embedded applications. Build practical skills for embedded hardware and firmware development.",
    fullDescription: "Build a strong foundation in embedded systems engineering and bare-metal firmware development. You will program microcontrollers using Embedded C, work hands-on with Arduino, ESP32, and ARM Cortex-M (STM32) architectures, interface industrial sensors and actuators via I2C/SPI/UART, and master hardware debugging tools.",
    category: "Electronics",
    department: "Electronics • Embedded",
    duration: "4 Months",
    level: "Beginner to Professional",
    format: "Live Hardware Labs + Firmware Sprints",
    iconName: "Cpu",
    technologies: ["Embedded C", "Arduino IDE", "STM32CubeIDE", "ESP32", "Keil uVision", "Microcontrollers", "Sensors & Actuators", "Debugging Tools"],
    rating: 4.9,
    studentsCount: "180+",
    projectsShort: "15+ Projects",
    projectsCount: "15+ Embedded Firmware Projects",
    prerequisites: "Basic electronics or C programming interest. Fundamentals covered from scratch.",
    modules: [
      {
        title: "Module 1: Embedded C & Microcontroller Foundations",
        duration: "4 Weeks",
        topics: ["Embedded C Bitwise Operations, Pointers & Memory Registers", "Microcontroller Architecture, Timers, Interrupts & GPIO", "Digital & Analog Signal Interfacing (ADC/PWM)", "Rapid Prototyping with Arduino IDE & Serial Monitoring"]
      },
      {
        title: "Module 2: Communication Protocols & Sensor Interfacing",
        duration: "4 Weeks",
        topics: ["UART, I2C, and SPI Bus Protocol Firmware", "Interfacing Temperature, Ultrasonic, IMU & Industrial Sensors", "Motor Drivers, Relays & Actuator Control Loops", "LCD/OLED Display Driver Programming"]
      },
      {
        title: "Module 3: ARM Cortex-M (STM32) & Keil uVision",
        duration: "4 Weeks",
        topics: ["STM32CubeIDE HAL & Register-Level Programming", "Keil uVision Project Setup & Simulation", "DMA, Watchdog Timers & Low-Power Sleep Modes", "Hardware Debugging with ST-Link, Breakpoints & Logic Analyzers"]
      },
      {
        title: "Module 4: ESP32 IoT Systems & Real-Time Firmware",
        duration: "4 Weeks",
        topics: ["FreeRTOS Tasks, Queues & Semaphores", "Wi-Fi, BLE & MQTT Telemetry on ESP32", "OTA Firmware Updates & Fault Diagnostics", "End-to-End Hardware Capstone Integration"]
      }
    ],
    projectsBuilt: [
      { name: "Smart Industrial Telemetry Node (ESP32)", description: "Real-time multi-sensor environmental monitoring unit publishing encrypted telemetry over MQTT.", tech: ["ESP32", "Embedded C", "I2C/SPI", "MQTT"] },
      { name: "STM32 Precision Motor & PID Controller", description: "Closed-loop DC motor speed and position controller using hardware timers, encoders, and ST-Link debugging.", tech: ["STM32CubeIDE", "Keil uVision", "PWM", "Debugging Tools"] }
    ],
    skillsAcquired: ["Bare-Metal Embedded C Programming", "ARM Cortex-M & ESP32 Firmware", "Communication Protocols (UART, SPI, I2C)", "Sensor Calibration & Actuator Control", "Real-Time OS (FreeRTOS) Concepts", "Hardware-Level Debugging & Diagnostics"],
    whoCanJoin: ["ECE, EEE, EIE & Mechatronics Students", "Engineering Graduates targeting core electronics roles", "Hardware hobbyists transitioning to firmware careers", "Software developers entering IoT & embedded engineering"],
    careerOpportunities: ["Embedded Systems Engineer", "Firmware Developer", "IoT Hardware-Software Engineer", "ARM Microcontroller Programmer", "Validation & Firmware Test Engineer"],
    certificateInfo: "Includes AppStack Certified Embedded Systems & Firmware Developer Credential with online QR verification.",
    faqs: [
      { question: "Do I need prior hardware experience before joining?", answer: "No! We start from basic Embedded C and microcontroller architecture before progressing to STM32, ESP32, and real-time firmware projects." },
      { question: "What microcontrollers and IDEs will I work with?", answer: "You will build projects across Arduino IDE, STM32CubeIDE, ESP32 toolchains, and Keil uVision with industry debugging practices." },
      { question: "How many practical projects are included?", answer: "You will complete 15+ guided and capstone embedded hardware & firmware builds covering sensors, communication buses, and IoT systems." }
    ]
  },
  {
    id: "pcb-design-hardware",
    title: "PCB Design & Hardware Development",
    badge: "High Growth",
    shortDescription: "Learn schematic design, circuit development, component selection, PCB layout, routing, Gerber generation, PCB manufacturing, assembly, and hardware testing.",
    fullDescription: "Master end-to-end electronics product engineering from concept schematic to tested physical hardware. Learn analog and digital circuit design, footprint creation, multi-layer PCB layout and signal routing in EasyEDA, KiCad, and Altium Designer, DFM checks, Gerber export, SMD/THT assembly, and board bring-up using multimeters and oscilloscopes.",
    category: "Electronics",
    department: "Electronics • Hardware",
    duration: "4 Months",
    level: "Beginner to Professional",
    format: "CAD Design Labs + Hardware Testing",
    iconName: "CircuitBoard",
    technologies: ["EasyEDA", "KiCad", "Altium Designer", "PCB Design", "Circuit Design", "SMD & THT Components", "Gerber Files", "Multimeter & Oscilloscope"],
    rating: 4.9,
    studentsCount: "150+",
    projectsShort: "12+ Projects",
    projectsCount: "12+ Hardware & PCB Projects",
    prerequisites: "Basic interest in electronics circuits; no prior PCB CAD experience needed.",
    modules: [
      {
        title: "Module 1: Circuit Design & Component Engineering",
        duration: "4 Weeks",
        topics: ["Power Supply, Voltage Regulators & Protection Circuits", "Reading Component Datasheets & Footprint Selection", "SMD vs THT Packages, BOM Costing & Sourcing", "Schematic Capture Fundamentals in EasyEDA"]
      },
      {
        title: "Module 2: Multi-Layer PCB Layout in KiCad",
        duration: "4 Weeks",
        topics: ["Schematic-to-PCB Workflow & Netlist Sync", "2-Layer & 4-Layer Stackups, Ground Planes & Thermal Vias", "Trace Width Calculation, Differential Pairs & High-Speed Rules", "Design Rule Checks (DRC) & Silkscreen Documentation"]
      },
      {
        title: "Module 3: Professional Engineering with Altium Designer",
        duration: "4 Weeks",
        topics: ["Altium Custom Symbol & 3D Footprint Libraries", "Controlled Impedance Routing & EMI/EMC Best Practices", "Panelization, Pick-and-Place & Gerber / Drill File Generation", "Design for Manufacturing (DFM) & Fabrication Ordering"]
      },
      {
        title: "Module 4: Soldering, Assembly & Hardware Testing",
        duration: "4 Weeks",
        topics: ["SMD Hot-Air Rework & THT Precision Soldering", "Board Bring-Up & Short-Circuit Safety Inspection", "Power Rail Verification with Digital Multimeters", "Signal Integrity & Waveform Debugging with Oscilloscope"]
      }
    ],
    projectsBuilt: [
      { name: "Custom ESP32 / STM32 Industrial Carrier Board", description: "4-layer production-ready PCB featuring buck converters, ESD protection, USB-C, and sensor headers designed in KiCad & Altium.", tech: ["KiCad", "Altium Designer", "SMD & THT", "Gerber Files"] },
      { name: "Regulated Dual-Output Power Supply & Signal Board", description: "Complete schematic, EasyEDA layout, fabrication files, hand-assembled prototype, and oscilloscope ripple validation.", tech: ["EasyEDA", "Circuit Design", "Multimeter & Oscilloscope"] }
    ],
    skillsAcquired: ["End-to-End Schematic & Circuit Design", "Multi-Layer Layout in EasyEDA, KiCad & Altium", "Component Selection, BOM & Footprint Creation", "Gerber Generation & PCB Manufacturing Workflow", "SMD/THT Soldering & Hardware Bring-Up", "Multimeter & Oscilloscope Troubleshooting"],
    whoCanJoin: ["ECE, EEE & Electronics Engineering Students", "Core Hardware Job Aspirants", "Makers & Startup Engineers building custom PCBs", "Technicians upgrading to professional PCB CAD tools"],
    careerOpportunities: ["PCB Layout Engineer", "Hardware Design Engineer", "Electronics R&D Engineer", "Board Bring-Up & Testing Specialist", "CAD Librarian & DFM Engineer"],
    certificateInfo: "Includes AppStack Certified PCB Design & Hardware Development Credential with online QR verification.",
    faqs: [
      { question: "Which PCB design tools are covered in this course?", answer: "You will gain hands-on mastery across EasyEDA for rapid prototyping, KiCad for open-source production boards, and Altium Designer for enterprise hardware workflows." },
      { question: "Will I learn physical hardware testing as well as CAD?", answer: "Yes! Alongside schematic and Gerber generation, you will train on SMD/THT assembly, board bring-up, multimeter diagnostics, and oscilloscope waveform testing." },
      { question: "Are manufacturing files like Gerbers and BOMs included?", answer: "Every project covers full production output including Gerber files, NC drill files, BOMs, and pick-and-place outputs ready for fab houses." }
    ]
  },
  {
    id: "c-cpp-programming",
    title: "C & C++ Programming & Data Structures",
    badge: "Core Foundation",
    shortDescription: "Build rock-solid programming logic with C and C++. Master pointers, memory management, Object-Oriented Programming, STL, and core Data Structures.",
    fullDescription: "Designed to give students and engineering graduates a deep mastery of low-level logic and object-oriented software design. You will progress from C syntax, arrays, and pointer arithmetic to C++ classes, templates, the Standard Template Library (STL), and problem-solving with Data Structures & Algorithms.",
    category: "Programming",
    duration: "3 Months",
    level: "Beginner to Intermediate",
    format: "Live Hands-on Coding",
    iconName: "Terminal",
    technologies: ["C Language", "C++ (OOP)", "Pointers & Memory", "STL", "Data Structures", "Algorithms", "GCC / VS Code", "Debugging"],
    rating: 4.9,
    studentsCount: "310+",
    projectsCount: "8+ Systems & DSA Projects",
    prerequisites: "No prior programming experience required.",
    modules: [
      {
        title: "Module 1: C Programming Fundamentals",
        duration: "3 Weeks",
        topics: ["Variables, Operators, Loops & Decision Control", "Functions, Recursion & Storage Classes", "Arrays, Strings & Multi-Dimensional Matrices", "Debugging & Flowchart Logic Building"]
      },
      {
        title: "Module 2: Pointers, Structures & Memory in C",
        duration: "3 Weeks",
        topics: ["Pointers, Call-by-Reference & Pointer Arithmetic", "Dynamic Memory Allocation (malloc, calloc, free)", "Structures, Unions & Enumerations", "Binary & Text File Handling Systems"]
      },
      {
        title: "Module 3: Object-Oriented C++ & STL",
        duration: "3 Weeks",
        topics: ["Classes, Objects, Constructors & Destructors", "Inheritance, Polymorphism & Operator Overloading", "Templates, Exception Handling & Namespaces", "C++ Standard Template Library (Vectors, Maps, Sets)"]
      },
      {
        title: "Module 4: Core Data Structures & Interview Prep",
        duration: "3 Weeks",
        topics: ["Linked Lists, Stacks & Queues Implementation", "Searching, Sorting & Time/Space Complexity", "Trees, Recursion Patterns & Problem Solving", "Mini Console Applications & Code Reviews"]
      }
    ],
    projectsBuilt: [
      { name: "Student & Library Management System (C)", description: "File-backed record management CLI built with structures, pointers, and binary search.", tech: ["C", "File Handling", "Pointers"] },
      { name: "Banking & Inventory Engine (C++)", description: "Object-oriented multi-account ledger leveraging C++ classes, inheritance, and STL containers.", tech: ["C++", "OOP", "STL"] }
    ],
    skillsAcquired: ["Procedural & Object-Oriented Programming", "Pointer & Memory Management Mastery", "C++ STL Proficiency", "Algorithmic Thinking & Complexity Analysis"],
    whoCanJoin: ["College Students preparing for campus placements", "Absolute Beginners starting their coding journey", "Hardware & Embedded Systems aspirants needing C"],
    careerOpportunities: ["Software Developer", "C/C++ Programmer", "Embedded C Trainee", "Junior Systems Engineer"],
    certificateInfo: "Includes AppStack Certified C & C++ Programming Credential with online QR verification.",
    faqs: [
      { question: "Is C & C++ taught from zero for non-CS students?", answer: "Yes, we begin from basic flowcharting and C syntax so anyone can build strong logic step by step." },
      { question: "Will this help for technical interviews and embedded courses?", answer: "Absolutely. C/C++ forms the core foundation for campus DSA rounds as well as Embedded Systems firmware." }
    ]
  },
  {
    id: "javascript-programming",
    title: "JavaScript Programming & Modern ES6+",
    badge: "High Demand",
    shortDescription: "Master JavaScript from fundamentals to modern ES6+, DOM manipulation, asynchronous programming, Fetch APIs, and interactive web projects.",
    fullDescription: "JavaScript powers the modern web. This dedicated programming track takes you from variables, functions, and closures to deep mastery of DOM manipulation, event-driven UIs, Promises, Async/Await, REST API integration, Object-Oriented JavaScript, and modular ES6+ architecture.",
    category: "Programming",
    duration: "3 Months",
    level: "Beginner to Intermediate",
    format: "Live Interactive Coding Labs",
    iconName: "Code",
    technologies: ["JavaScript ES6+", "DOM Manipulation", "Async / Await", "Fetch & REST APIs", "OOP & Closures", "LocalStorage", "Git & GitHub", "VS Code"],
    rating: 4.8,
    studentsCount: "340+",
    projectsCount: "6+ Interactive Web Apps",
    prerequisites: "Basic HTML & CSS familiarity helpful, core concepts reviewed in Week 1.",
    modules: [
      {
        title: "Module 1: JavaScript Core & Logic Foundations",
        duration: "3 Weeks",
        topics: ["Variables (let/const), Data Types & Scope", "Functions, Arrow Functions & Higher-Order Methods", "Arrays, Objects, Destructuring & Spread/Rest", "Browser DevTools & Clean Debugging"]
      },
      {
        title: "Module 2: DOM Manipulation & Interactive UIs",
        duration: "3 Weeks",
        topics: ["DOM Traversal, Dynamic Element Creation & Styling", "Event Listeners, Delegation & Form Validation", "LocalStorage & SessionStorage Persistence", "Building Interactive Components from Scratch"]
      },
      {
        title: "Module 3: Asynchronous JS & Real-World APIs",
        duration: "3 Weeks",
        topics: ["Event Loop, Callbacks, Promises & Async/Await", "Fetch API, JSON Parsing & Error Handling", "Debouncing, Throttling & Search Filtering", "Working with Public REST APIs"]
      },
      {
        title: "Module 4: Advanced JS & Portfolio Projects",
        duration: "3 Weeks",
        topics: ["Closures, Prototypes & ES6 Classes", "ES Modules & Clean Code Structure", "Deploying Live JavaScript Apps to Vercel/Netlify", "Preparing for React & Full Stack Tracks"]
      }
    ],
    projectsBuilt: [
      { name: "Interactive Expense & Budget Tracker", description: "Dynamic financial tracker with category filtering, charts, and LocalStorage persistence.", tech: ["JavaScript ES6+", "DOM", "LocalStorage"] },
      { name: "Live Weather & Media Explorer App", description: "Asynchronous web application consuming external REST APIs with debounced search and error states.", tech: ["Async/Await", "Fetch API", "ES Modules"] }
    ],
    skillsAcquired: ["Modern ES6+ JavaScript Mastery", "DOM & Event-Driven Programming", "Asynchronous API Consumption", "Modular Frontend Logic"],
    whoCanJoin: ["Beginners wanting to master web programming", "HTML/CSS learners ready to add interactivity", "Students preparing for React or Node.js frameworks"],
    careerOpportunities: ["JavaScript Developer", "Junior Frontend Developer", "Web Application Programmer", "UI Engineer"],
    certificateInfo: "Includes AppStack Certified JavaScript Developer Credential with online QR verification.",
    faqs: [
      { question: "Should I take this before learning React or Node.js?", answer: "Yes! Mastering JavaScript closures, array methods, and async/await makes learning React and Node.js much faster." },
      { question: "Are all projects built without external frameworks?", answer: "Yes, every project is built in pure Vanilla JavaScript ES6+ so you truly understand how the language and browser work." }
    ]
  }
];
