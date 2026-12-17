import { Code2, BrainCircuit, Database, Globe, Wrench, Cpu } from 'lucide-react';

export const profileData = {
    name: "Jada Rohini Harika",
    shortName: "Rohini Harika",
    brand: "Rohini.ai",
    roleTitles: [
        "B.Tech AI & Data Science Student",
        "Python & Java Programmer",
        "Machine Learning Enthusiast",
        "Computer Vision & IoT Builder",
    ],
    summary:
        "Motivated B.Tech student specializing in Artificial Intelligence and Data Science with strong knowledge in Python, Java, Machine Learning, Data Analysis, and Database Management Systems. Passionate about developing AI-based solutions, solving real-world problems, and continuously learning emerging technologies.",
    email: "jadarohiniharika2509@gmail.com",
    phone: "+91 9876543210",
    location: "Guntur & Martur, Andhra Pradesh, India",
    linkedin: "https://www.linkedin.com/in/rohini-harika-077888368",
    highlights: [
        { label: "B.Tech CGPA", value: "8.6" },
        { label: "NPTEL Java (Gold)", value: "93%" },
        { label: "Virtual Internships", value: "2" },
        { label: "Core AI/ML Projects", value: "2" },
    ],
    strengths: [
        "Quick Learner",
        "Self-Motivated",
        "Good Communication Skills",
        "Problem Solving",
        "Team Leadership",
    ],
    interests: [
        "Listening to Music",
        "Dancing",
        "Drawing",
        "Reading Story Books",
        "Playing Games",
    ],
};

export const skillsData = [
    {
        title: "Programming Languages",
        icon: <Code2 size={22} />,
        accent: "from-indigo-500 to-cyan-400",
        skills: [
            { name: "Python", level: "Core" },
            { name: "Java (NPTEL Gold 93%)", level: "Certified" },
            { name: "C Programming", level: "Core" },
        ],
    },
    {
        title: "AI & Machine Learning",
        icon: <BrainCircuit size={22} />,
        accent: "from-emerald-500 to-teal-400",
        skills: [
            { name: "Machine Learning", level: "Applied" },
            { name: "Computer Vision", level: "Applied" },
            { name: "Data Analysis", level: "Applied" },
        ],
    },
    {
        title: "Web & Databases",
        icon: <Database size={22} />,
        accent: "from-cyan-500 to-blue-500",
        skills: [
            { name: "HTML", level: "Web Tech" },
            { name: "DBMS", level: "Database" },
            { name: "MySQL", level: "Database" },
        ],
    },
    {
        title: "Tools & Core Concepts",
        icon: <Wrench size={22} />,
        accent: "from-violet-500 to-indigo-500",
        skills: [
            { name: "MS Office & Excel", level: "Productivity" },
            { name: "AI Tools", level: "Productivity" },
            { name: "Artificial Intelligence", level: "Concept" },
            { name: "IoT Concepts", level: "Concept" },
            { name: "Problem Solving", level: "Core" },
        ],
    },
];

export const focusAreas = [
    {
        title: "Machine Learning & AI",
        description:
            "Designing predictive classification pipelines and intelligent models for real-world problem solving.",
        icon: <BrainCircuit size={22} className="text-primary" />,
    },
    {
        title: "Computer Vision & IoT",
        description:
            "Combining visual recognition models with smart IoT concepts for automated sorting and edge workflows.",
        icon: <Cpu size={22} className="text-secondary" />,
    },
    {
        title: "Data & Database Systems",
        description:
            "Structuring relational data, performing exploratory data analysis, and working with DBMS & MySQL.",
        icon: <Database size={22} className="text-accent" />,
    },
    {
        title: "Web & Automation",
        description:
            "Applying cloud fundamentals, RPA workflow optimization, and clean web interfaces to deliver solutions.",
        icon: <Globe size={22} className="text-primary" />,
    },
];

export const projectsData = [
    {
        id: 1,
        title: "Phishing Website Detection Using Machine Learning Technologies",
        category: "Machine Learning",
        role: "Project Team Lead",
        description:
            "Led the end-to-end development of a machine learning system to classify and detect malicious phishing websites from URL and behavioral features.",
        highlights: [
            "Led the project by planning tasks, coordinating the team, monitoring progress, and resolving issues to ensure timely completion.",
            "Contributed to data preprocessing, model testing, and project presentations during technical reviews.",
        ],
        technologies: ["Python", "Machine Learning", "Data Preprocessing", "Model Testing"],
        accent: "from-indigo-500/20 via-cyan-500/15 to-emerald-500/20",
    },
    {
        id: 2,
        title: "AI-Based Smart Waste Sorting System",
        category: "Computer Vision & IoT",
        role: "Team Lead & Core Member",
        description:
            "Developed an AI-powered smart waste segregation system combining Machine Learning, Computer Vision, and IoT concepts to classify recyclable and non-recyclable waste.",
        highlights: [
            "Contributed to project research, implementation, team coordination, and system testing.",
            "Prepared technical project documentation and review presentations.",
            "Applied Python, Machine Learning, Computer Vision, and IoT concepts.",
        ],
        technologies: ["Python", "Machine Learning", "Computer Vision", "IoT Concepts"],
        accent: "from-emerald-500/20 via-teal-500/15 to-cyan-500/20",
    },
];

export const experienceData = [
    {
        role: "RPA Developer Virtual Internship",
        company: "Virtual Internship Program",
        duration: "Apr 2025 – Jun 2025",
        points: [
            "Learned Robotic Process Automation concepts and bot lifecycle fundamentals.",
            "Developed practical knowledge of workflow automation and business process optimization.",
        ],
        technologies: ["RPA", "Workflow Automation", "Process Optimization"],
    },
    {
        role: "Cloud Computing Virtual Internship",
        company: "Virtual Internship Program",
        duration: "Jan 2025 – Mar 2025",
        points: [
            "Learned cloud computing fundamentals, service models, and deployment models.",
            "Worked with core cloud service concepts and virtualization architectures.",
        ],
        technologies: ["Cloud Computing", "Virtualization", "Deployment Models"],
    },
];

export const educationData = [
    {
        degree: "B.Tech in Artificial Intelligence & Data Science",
        institution: "Malineni Lakshmaiah Women’s Engineering College, Guntur",
        duration: "2023 – 2027 (Present)",
        score: "CGPA: 8.6",
    },
    {
        degree: "Intermediate (12th)",
        institution: "Royal Junior College, Martur",
        duration: "2021 – 2023",
        score: "CGPA: 8.3",
    },
    {
        degree: "SSC (10th)",
        institution: "Royal High School, Martur",
        duration: "2020 – 2021",
        score: "CGPA: 10",
    },
];

export const certificationsData = [
    {
        title: "NPTEL – Programming in Java",
        issuer: "NPTEL (Elite • Gold Medal, Score: 93%)",
        date: "Jan – Apr 2026",
    },
    {
        title: "Entrepreneurship-Cum-Skill Development Programme (E-SDP) in Data Science & Entrepreneurship Development",
        issuer: "E-SDP Certification Program",
        date: "Mar 2026",
    },
];

export const achievementsData = [
    {
        title: "First Prize — Kolatam and Drums Competition",
        description:
            "Won First Prize in the Kolatam and Drums cultural competition and received a cash prize of Rs. 2,000.",
        badge: "1st Prize",
    },
    {
        title: "Technical E-Quiz & PowerPoint Presentation",
        description:
            "Participated in Technical E-Quiz and PowerPoint Presentation competitions, showcasing technical communication and analytical skills.",
        badge: "Participation",
    },
];
