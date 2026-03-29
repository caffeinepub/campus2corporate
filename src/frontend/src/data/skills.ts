export interface Skill {
  id: number;
  name: string;
  category: string;
  domain: "IT" | "Core" | "Both";
  points: number;
}

export const IT_SKILLS: Skill[] = [
  // Programming
  {
    id: 0,
    name: "C Programming",
    category: "Programming",
    domain: "IT",
    points: 10,
  },
  { id: 1, name: "C++", category: "Programming", domain: "IT", points: 10 },
  { id: 2, name: "Java", category: "Programming", domain: "IT", points: 10 },
  { id: 3, name: "Python", category: "Programming", domain: "IT", points: 10 },
  {
    id: 4,
    name: "JavaScript",
    category: "Programming",
    domain: "IT",
    points: 10,
  },
  { id: 5, name: "SQL", category: "Programming", domain: "IT", points: 10 },
  // Core Subjects
  {
    id: 6,
    name: "Data Structures & Algorithms",
    category: "Core Subjects",
    domain: "IT",
    points: 10,
  },
  { id: 7, name: "DBMS", category: "Core Subjects", domain: "IT", points: 10 },
  {
    id: 8,
    name: "Operating Systems",
    category: "Core Subjects",
    domain: "IT",
    points: 10,
  },
  {
    id: 9,
    name: "Computer Networks",
    category: "Core Subjects",
    domain: "IT",
    points: 10,
  },
  {
    id: 10,
    name: "OOPs Concepts",
    category: "Core Subjects",
    domain: "IT",
    points: 10,
  },
  // Technologies
  {
    id: 11,
    name: "HTML & CSS",
    category: "Technologies",
    domain: "IT",
    points: 10,
  },
  { id: 12, name: "React", category: "Technologies", domain: "IT", points: 10 },
  {
    id: 13,
    name: "Git & GitHub",
    category: "Technologies",
    domain: "IT",
    points: 10,
  },
  {
    id: 14,
    name: "REST APIs",
    category: "Technologies",
    domain: "IT",
    points: 10,
  },
  // Aptitude
  {
    id: 15,
    name: "Quantitative Aptitude",
    category: "Aptitude",
    domain: "Both",
    points: 10,
  },
  {
    id: 16,
    name: "Logical Reasoning",
    category: "Aptitude",
    domain: "Both",
    points: 10,
  },
  {
    id: 17,
    name: "Verbal Ability",
    category: "Aptitude",
    domain: "Both",
    points: 10,
  },
  { id: 18, name: "Puzzles", category: "Aptitude", domain: "Both", points: 10 },
  // Soft Skills
  {
    id: 19,
    name: "Communication",
    category: "Soft Skills",
    domain: "Both",
    points: 10,
  },
  {
    id: 20,
    name: "Leadership",
    category: "Soft Skills",
    domain: "Both",
    points: 10,
  },
  {
    id: 21,
    name: "Teamwork",
    category: "Soft Skills",
    domain: "Both",
    points: 10,
  },
  {
    id: 22,
    name: "Problem Solving",
    category: "Soft Skills",
    domain: "Both",
    points: 10,
  },
  {
    id: 23,
    name: "Time Management",
    category: "Soft Skills",
    domain: "Both",
    points: 10,
  },
];

export const CORE_SKILLS: Skill[] = [
  // Core Knowledge
  {
    id: 30,
    name: "Circuit Theory",
    category: "Core Knowledge",
    domain: "Core",
    points: 10,
  },
  {
    id: 31,
    name: "Digital Electronics",
    category: "Core Knowledge",
    domain: "Core",
    points: 10,
  },
  {
    id: 32,
    name: "Microprocessors",
    category: "Core Knowledge",
    domain: "Core",
    points: 10,
  },
  {
    id: 33,
    name: "Thermodynamics",
    category: "Core Knowledge",
    domain: "Core",
    points: 10,
  },
  {
    id: 34,
    name: "Engineering Mechanics",
    category: "Core Knowledge",
    domain: "Core",
    points: 10,
  },
  // Tools
  { id: 35, name: "MATLAB", category: "Tools", domain: "Core", points: 10 },
  { id: 36, name: "AutoCAD", category: "Tools", domain: "Core", points: 10 },
  {
    id: 37,
    name: "Embedded Systems",
    category: "Tools",
    domain: "Core",
    points: 10,
  },
  { id: 38, name: "SolidWorks", category: "Tools", domain: "Core", points: 10 },
  // Aptitude
  {
    id: 15,
    name: "Quantitative Aptitude",
    category: "Aptitude",
    domain: "Both",
    points: 10,
  },
  {
    id: 16,
    name: "Logical Reasoning",
    category: "Aptitude",
    domain: "Both",
    points: 10,
  },
  // Soft Skills
  {
    id: 19,
    name: "Communication",
    category: "Soft Skills",
    domain: "Both",
    points: 10,
  },
  {
    id: 21,
    name: "Teamwork",
    category: "Soft Skills",
    domain: "Both",
    points: 10,
  },
  {
    id: 22,
    name: "Problem Solving",
    category: "Soft Skills",
    domain: "Both",
    points: 10,
  },
];

export const CERTIFICATIONS = [
  {
    level: "Beginner",
    items: [
      "NPTEL – Problem Solving",
      "Infosys Springboard",
      "NPTEL – Data Structures",
    ],
  },
  {
    level: "Intermediate",
    items: [
      "Coursera – Python for Everybody",
      "Udemy – DSA",
      "Coursera – Java Programming",
    ],
  },
  {
    level: "Advanced",
    items: [
      "AWS Cloud Foundations",
      "Google Data Analytics",
      "Microsoft Azure Fundamentals",
    ],
  },
];

export const PROJECTS = [
  {
    level: "Beginner",
    items: [
      "Calculator App",
      "Portfolio Website",
      "To-Do List",
      "Student Grade Calculator",
    ],
  },
  {
    level: "Intermediate",
    items: [
      "Student Management System",
      "Quiz Application",
      "Blog Website",
      "Inventory Tracker",
    ],
  },
  {
    level: "Advanced",
    items: [
      "Chat Application (Realtime)",
      "E-commerce Website",
      "AI Chatbot",
      "Resume Analyzer",
    ],
  },
];

export const HR_QUESTIONS = [
  "Tell me about yourself.",
  "Why should we hire you?",
  "What are your strengths and weaknesses?",
  "Where do you see yourself in 5 years?",
  "Why do you want to work at this company?",
  "Describe a challenging situation and how you handled it.",
  "What is your greatest achievement?",
  "How do you handle pressure and stress?",
  "Are you a team player? Give an example.",
  "What motivates you to perform well?",
  "How do you prioritize your work?",
  "Describe your leadership style.",
  "Tell me about a time you failed. What did you learn?",
  "What are your hobbies and interests?",
  "Why did you choose this field of study?",
  "What do you know about our company?",
  "Are you willing to relocate?",
  "How do you handle criticism?",
  "What salary are you expecting?",
  "Do you have any questions for us?",
  "Describe a time when you worked under a tight deadline.",
  "How do you stay updated with industry trends?",
  "Tell me about a time you showed initiative.",
  "How well do you work independently?",
  "What is your greatest professional achievement so far?",
];

export const TECHNICAL_QUESTIONS = [
  "What is Object-Oriented Programming?",
  "Explain the difference between Stack and Queue.",
  "What is DBMS and why is it important?",
  "What is normalization in databases?",
  "Explain the concept of recursion.",
  "What is a linked list? Explain types.",
  "What is the difference between TCP and UDP?",
  "What is an operating system? Name its functions.",
  "Explain deadlock and how to prevent it.",
  "What is the difference between process and thread?",
  "What are the ACID properties in DBMS?",
  "Explain binary search algorithm.",
  "What is a primary key and foreign key?",
  "What is polymorphism? Give an example.",
  "What is inheritance in OOP?",
  "Explain the concept of virtual memory.",
  "What is indexing in a database?",
  "What is Big O notation?",
  "Explain the difference between GET and POST requests.",
  "What is a binary tree? Explain traversals.",
  "What is sorting? Name 3 sorting algorithms.",
  "What is an API?",
  "Explain the concept of hashing.",
  "What is a graph? Give real-world examples.",
  "What is exception handling?",
];
