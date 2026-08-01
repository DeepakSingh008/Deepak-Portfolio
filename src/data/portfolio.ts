export const LINKS = {
  github: "https://github.com/DeepakSingh008",
  linkedin: "https://linkedin.com/in/deepak-singh-4246922a5/",
  leetcode: "https://leetcode.com/u/deepakkathayat08/",
  email: "mailto:deepkathayat123456@gmail.com",
  phone: "tel:+919058066820",
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "certifications", label: "Certifications" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: "8.1", label: "CGPA" },
  { value: "150+", label: "LeetCode solved" },
  { value: "3rd", label: "Hackathon place" },
  { value: "Top 10%", label: "of 650 students" },
];

export const skillGroups = [
  {
    label: "Languages",
    skills: [
      { name: "Python", level: 90 },
      { name: "C/C++", level: 85 },
      { name: "JavaScript / TypeScript", level: 80 },
      { name: "Java", level: 75 },
      { name: "SQL", level: 82 },
    ],
  },
  {
    label: "Frameworks & Libraries",
    skills: [
      { name: "Flask", level: 88 },
      { name: "React.js", level: 82 },
      { name: "Node.js", level: 72 },
      { name: "D3.js", level: 70 },
      { name: "scikit-learn", level: 78 },
    ],
  },
  {
    label: "Tools & Platforms",
    skills: [
      { name: "AWS", level: 75 },
      { name: "Docker", level: 70 },
      { name: "PostgreSQL / SQLite", level: 84 },
      { name: "Git & GitHub", level: 88 },
      { name: "Linux", level: 76 },
    ],
  },
  {
    label: "CS Fundamentals",
    skills: [
      { name: "Data Structures & Algorithms", level: 88 },
      { name: "OOP", level: 85 },
      { name: "DBMS", level: 82 },
      { name: "Operating Systems", level: 78 },
      { name: "Computer Networks", level: 74 },
    ],
  },
];

export const projects = [
  {
    title: "Traffic Flow Optimization Simulator",
    date: "March 2025",
    summary:
      "Distributed traffic management platform predicting signal timings from 10K+ live data points with a Random Forest model (R² = 0.92).",
    stack: ["Python", "Flask", "D3.js", "AWS EC2", "Random Forest", "SQLite"],
    points: [
      "Architected RESTful APIs computing and analyzing 10K+ real-time traffic data points.",
      "Reduced average vehicle stops by 35% through ML-driven signal timing.",
      "Shipped an interactive D3.js dashboard that cut congestion response time by 25%.",
    ],
    github: "https://github.com/DeepakSingh008",
    demo: "https://github.com/DeepakSingh008",
  },
  {
    title: "College Event Management System",
    date: "May 2024",
    summary:
      "Role-based event platform for Admins, Organizers and Students with automated approvals, attendance and certificates.",
    stack: ["Flask", "PostgreSQL", "Supabase", "Chart.js", "ReportLab"],
    points: [
      "Automated approval workflows and certificate generation, improving registration efficiency by 40%.",
      "Secured authentication and validated queries against PostgreSQL at scale.",
      "Visualized participation analytics with Chart.js for organizers.",
    ],
    github: "https://github.com/DeepakSingh008",
    demo: "https://github.com/DeepakSingh008",
  },
  {
    title: "Disease Prediction using Machine Learning",
    date: "March 2025",
    summary:
      "Clinical decision-support models estimating disease likelihood from medical history, demographics and lifestyle data.",
    stack: ["Python", "R", "Logistic Regression", "SVM", "Decision Trees"],
    points: [
      "Benchmarked Logistic Regression, Decision Trees and SVM for predictive accuracy.",
      "Segmented patient cohorts to improve model precision on imbalanced data.",
      "Unified multi-source health records into a single training pipeline.",
    ],
    github: "https://github.com/DeepakSingh008",
    demo: "https://github.com/DeepakSingh008",
  },
];

export const achievements = [
  {
    title: "3rd Place — 2-day Coding Hackathon",
    body: "Ranked 3rd among 400+ participants building a full working prototype within 48 hours.",
  },
  {
    title: "Academic Excellence Distinction",
    body: "Placed in the top 10% of a 650-student B.Tech batch with an 8.1 CGPA.",
  },
  {
    title: "150+ LeetCode Problems Solved",
    body: "Consistent DSA practice across 5+ rated contests covering graphs, DP and trees.",
  },
  {
    title: "Secretary, Editorial Club",
    body: "Directed team strategy and published 10+ articles across the academic year.",
  },
];

export const certifications = [
  {
    title: "AWS Training and Certification",
    meta: "April 2025",
    body: "Well-Architected Foundations, Database Design, IAM Security and Solutions Architect – Associate (SAA-C03) exam prep.",
  },
  {
    title: "Artificial Intelligence Essentials",
    meta: "University of Pennsylvania · Coursera",
    body: "Core AI/ML concepts, model behaviour and applied intuition for real systems.",
  },
  {
    title: "Frontend for Full Stack Developer",
    meta: "Coursera",
    body: "React.js, API integration and responsive, accessible web design.",
  },
];

export const education = [
  {
    school: "Graphic Era Hill University",
    detail: "B.Tech, Computer Science & Engineering · 8.1 CGPA",
    meta: "2023 – 2027 · Bhimtal, Uttarakhand",
  },
  {
    school: "Vivekanand Vidya Mandir Inter College",
    detail: "12th, U.B.S.E",
    meta: "2022",
  },
  {
    school: "Gurukul Vidya Mandir",
    detail: "10th, C.B.S.E",
    meta: "2020",
  },
];

export const codingStats = [
  { platform: "LeetCode", primary: "150+", label: "Problems solved", secondary: "5+ contests" },
  { platform: "GitHub", primary: "20+", label: "Public repositories", secondary: "Active contributor" },
  { platform: "Hackathons", primary: "3rd", label: "Best finish", secondary: "400+ participants" },
  { platform: "Certifications", primary: "3", label: "Completed programs", secondary: "AWS · Coursera" },
];
