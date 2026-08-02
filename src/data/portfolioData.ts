export const portfolioData = {
  hero: {
    name: "Gaudaiahgari Sai Siri Chandana",
    profilePicture: "/profile.jpg", // Replace with your actual photo URL or local path like '/profile.jpg'
    role: "B.Tech CSE (AI & ML) Student",
    title: "Aspiring Software Engineer",
    introduction: "I'm a passionate software developer exploring Artificial Intelligence, Machine Learning, and building modern, scalable web applications. I'm currently seeking software engineering internship opportunities where I can contribute to innovative teams and grow as a full-stack developer.",
    resumeLink: "#resume" 
  },
  about: {
    summary: "As a B.Tech Computer Science student specializing in AI & ML, I am learning algorithms, data structures, and software engineering principles. My core interests lie in backend development, systems design, and problem-solving. I enjoy tackling complex challenges and building resilient, scalable architectures.",
    careerObjective: "Aspiring full-stack developer driven to explore the intersection of Artificial Intelligence and Machine Learning with modern web development. Passionate about leveraging backend engineering and ML skills to build scalable, intelligent solutions for real-world problems. Seeking a dynamic, growth-oriented software engineering internship where I can apply and enhance my technical expertise while contributing to innovative teams."
  },
  skills: [
    { name: "Java", category: "Programming Languages", icon: "Code2" },
    { name: "Python", category: "Programming Languages", icon: "Terminal" },
    { name: "C", category: "Programming Languages", icon: "Terminal" },
    { name: "JavaScript", category: "Programming Languages", icon: "Code2" },
    
    { name: "HTML5", category: "Frontend", icon: "Layout" },
    { name: "CSS3", category: "Frontend", icon: "Layout" },
    { name: "Tailwind CSS", category: "Frontend", icon: "Layout" },
    { name: "React.js", category: "Frontend", icon: "Globe" },
    { name: "TypeScript", category: "Frontend", icon: "Code2" },
    
    { name: "Node.js", category: "Backend (Learning)", icon: "Server" },
    
    { name: "MongoDB", category: "Databases", icon: "Database" },
    { name: "SQL", category: "Databases", icon: "Database" },
    
    { name: "Object-Oriented Programming (OOP)", category: "Core Computer Science", icon: "Code2" },
    { name: "Data Structures & Algorithms (DSA)", category: "Core Computer Science", icon: "Code2" },
    
    { name: "Git", category: "Tools", icon: "Terminal" },
    { name: "GitHub", category: "Tools", icon: "Globe" },
    { name: "GitLab", category: "Tools", icon: "Globe" },
    { name: "VS Code", category: "Tools", icon: "Code2" },
    { name: "Postman", category: "Tools", icon: "Server" },
    { name: "MongoDB Compass", category: "Tools", icon: "Database" }
  ],
  projects: [
    {
      title: "Spendora – Smart AI Expense Management Platform",
      description: "A full-stack expense management application focused on budgeting, financial analytics, and smarter AI-powered financial recommendations. July 2026 – (Ongoing)",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      techStack: ["React", "TypeScript", "Node.js", "CSS"],
      keyFeatures: [
        "Expense visualization and financial analytics dashboard",
        "Scalable design system with reusable UI components",
        "AI-powered financial recommendations (in development)"
      ],
      status: "Frontend: Completed — component library and dashboard UI built in React and TypeScript. Backend, Database & AI: In progress — building the Node.js backend, database layer, and AI recommendation engine.",
      futureScope: [
        "A probabilistic \"spend forecast\" engine that estimates the likelihood of exceeding a budget in the days ahead (e.g., \"73% chance of spending over ₹2,000 this weekend\"), reframing budgeting from reactive tracking to proactive forecasting",
        "Location-aware expense prompts using maps integration — detecting when a user visits a store and prompting a quick one-tap confirmation of amount spent, reducing manual entry",
        "AI-powered spending anomaly alerts",
        "OCR-based receipt scanning for auto-categorization"
      ],
      challengesSolved: [
        "Designed and built a scalable component library and design system from scratch, ensuring visual and functional consistency across budgeting, expense, and analytics views",
        "Structured the frontend architecture to be backend-agnostic and integration-ready, so real-time data and AI-driven recommendations can be wired in without major rework once the backend is complete",
        "Planned the data flow and component boundaries with future features (forecasting, anomaly alerts, location-based prompts) in mind, avoiding tight coupling that would block extending the app later"
      ],
      github: "https://github.com/Joshi4git-hub/FinanceChandhanJ",
      liveDemo: null
    },
    {
      title: "ShopLite E-commerce Web Application",
      description: "A responsive e-commerce web application featuring intuitive, user-friendly UI components and robust navigation. (February 2026 - April 2026)",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800",
      techStack: ["React", "JavaScript", "CSS"],
      keyFeatures: [
        "Responsive e-commerce layout",
        "User-friendly UI components",
        "Efficient state and navigation management"
      ],
      challengesSolved: "Designed responsive and accessible UI components while managing complex application state to ensure a smooth user experience.",
      github: "https://github.com/samalashree2024-design/groupprojshoplite",
      liveDemo: null
    }
  ],
  myWorks: [
    { title: "Spendora Dashboard", image: "/works/1.png" },
    { title: "Spendora Overview", image: "/works/2.png" },
    { title: "Spendora Analytics", image: "/works/3.png" },
    { title: "Spendora Settings", image: "/works/4.png" },
    { title: "Spendora Profile", image: "/works/5.png" }
  ],
  experience: [
    {
      role: "Software Developer Intern",
      company: "FinPulz (Startup)",
      duration: "March 2026 - Present",
      responsibilities: [
        "Contributed to frontend development for a live startup product, focusing on building reusable, production-ready UI components.",
        "Built reusable UI components using React, TypeScript, JavaScript, and Tailwind CSS, improving consistency across product screens.",
        "Currently developing the Admin Portal end-to-end across the frontend, backend, and database layers."
      ],
      technologies: ["React", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"]
    }
  ],
  education: [
    {
      degree: "B.Tech in Computer Science Engineering (AI & ML)",
      institution: "Vellore Institute of Technology (VIT), Vellore",
      duration: "Expected July 2028",
      grade: "CGPA: 9.21"
    },
    {
      degree: "Class 12 / Higher Secondary Education",
      institution: "Pre-University / High School",
      duration: "Completed",
      grade: "Percentage: 98.1%"
    },
    {
      degree: "Class 10 / Secondary Education",
      institution: "High School",
      duration: "Completed",
      grade: "Percentage: 96.1%"
    }
  ],
  certifications: [
    {
      name: "SQL (Basics)",
      issuer: "HackerRank",
      link: "https://www.hackerrank.com/certificates/be42efd25a70"
    },
    {
      name: "Advanced Generative AI",
      issuer: "IBM Career Education Program",
      link: "https://courses.ibmcep.cognitiveclass.ai/certificates/9d8d3be4b3ba47079a069f2066599dc8"
    }
  ],
  resume: {
    url: "/Siri_Chandana_Resume.pdf",
    downloadUrl: "/Siri_Chandana_Resume.pdf"
  },
  contact: {
    email: "chandana.siri7121@gmail.com",
    phone: "+91 6281648403 / +91 9440278892 (WA)",
    linkedin: "https://www.linkedin.com/in/sai-siri-chandana-garudaiahgari-847a58215",
    github: "https://github.com/chandanasiri7121-art",
    location: "Katpadi, Tamil Nadu"
  }
};
