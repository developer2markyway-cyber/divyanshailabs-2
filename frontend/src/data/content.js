// Central content for Divyansh AI Labs
import {
  BrainCircuit, Bot, Code2, Cloud, Cog, Sparkles, Terminal, ShieldCheck,
  Database, Layers, Server, Boxes, GraduationCap, Briefcase, Lightbulb,
  Smartphone, Globe, Users, Award, Clock, Target, MessageSquare, TrendingUp,
} from "lucide-react";

export const CONTACT = {
  phone: "+91 98765 43210",
  phoneRaw: "919876543210",
  email: "info@divyanshailabs.com",
  address: "Divyansh AI Labs, Tech Park, Sector 62, Noida, Uttar Pradesh 201301, India",
  whatsapp: "919876543210",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0!2d77.36!3d28.62!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zTm9pZGE!5e0!3m2!1sen!2sin!4v1700000000000",
};

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Courses", to: "/products" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

export const STATS = [
  { value: 12000, suffix: "+", label: "Students Trained" },
  { value: 22, suffix: "+", label: "Professional Courses" },
  { value: 150, suffix: "+", label: "Hiring Partners" },
  { value: 95, suffix: "%", label: "Placement Assistance" },
];

export const WHY_CHOOSE = [
  { icon: Users, title: "Industry Expert Trainers", desc: "Learn directly from professionals with real corporate experience across AI, cloud and enterprise systems." },
  { icon: Layers, title: "Live Projects", desc: "Apply your skills on real-world projects engineered to mirror actual industry workflows." },
  { icon: BrainCircuit, title: "AI-Focused Curriculum", desc: "A future-ready syllabus aligned to the latest AI, data and enterprise technology trends." },
  { icon: Target, title: "Practical Learning", desc: "Hands-on, lab-driven training that prioritises building over passive theory." },
  { icon: TrendingUp, title: "Placement Assistance", desc: "Dedicated support to launch your career with top hiring companies." },
  { icon: MessageSquare, title: "Career Mentorship", desc: "One-on-one guidance from mentors to shape your professional journey." },
  { icon: Clock, title: "Flexible Learning", desc: "Weekend, weekday, online and offline batches designed to fit your life." },
  { icon: Award, title: "Modern Infrastructure", desc: "State-of-the-art labs, smart classrooms and dedicated AI facilities." },
];

export const MANIFESTO = [
  { n: "01", title: "Practical over passive", desc: "We believe learning should be built, not memorised. Every module is anchored in real projects and measurable outcomes." },
  { n: "02", title: "Industry-aligned always", desc: "Our curriculum evolves with the market — designed alongside working professionals who hire, build and ship every day." },
  { n: "03", title: "Careers, not certificates", desc: "From your first resume to your final offer letter, we stand beside you with end-to-end career support." },
];

// Featured on home
export const FEATURED_COURSE_IDS = ["sap", "data-science", "ml-ai", "full-stack", "cloud", "gen-ai"];

export const COURSES = [
  {
    id: "sap",
    title: "SAP Training",
    duration: "6 Months",
    tag: "New",
    highlight: true,
    category: "Enterprise",
    icon: Database,
    short: "Master SAP ERP with industry-oriented training designed for freshers and professionals.",
    modules: ["SAP FICO", "SAP MM", "SAP SD", "SAP ABAP", "SAP HANA", "SAP SuccessFactors"],
    features: ["Live Projects", "Placement Assistance", "Certification", "Expert Trainers", "Interview Preparation", "Flexible Timings"],
  },
  {
    id: "data-science",
    title: "Data Science & AI",
    duration: "6 Months",
    category: "AI & Data",
    icon: BrainCircuit,
    short: "Master statistics, ML and AI to solve real business problems with data.",
    modules: ["Python", "Statistics", "Machine Learning", "Deep Learning", "Data Visualization"],
    features: ["Live Projects", "Placement Assistance", "Certification", "Expert Trainers"],
  },
  {
    id: "ml-ai",
    title: "Machine Learning & AI",
    duration: "5 Months",
    category: "AI & Data",
    icon: Bot,
    short: "Build, train and deploy intelligent machine learning systems end to end.",
    modules: ["Supervised Learning", "Neural Networks", "MLOps", "Model Deployment"],
    features: ["Live Projects", "Certification", "Expert Trainers", "Interview Preparation"],
  },
  {
    id: "full-stack",
    title: "Full Stack Development",
    duration: "6 Months",
    category: "Development",
    icon: Code2,
    short: "Become a job-ready full stack developer building modern web applications.",
    modules: ["HTML/CSS", "JavaScript", "React", "Node.js", "MongoDB"],
    features: ["Live Projects", "Placement Assistance", "Certification", "Flexible Timings"],
  },
  {
    id: "cloud",
    title: "Cloud Computing",
    duration: "4 Months",
    category: "Cloud & DevOps",
    icon: Cloud,
    short: "Design, deploy and manage scalable applications on the cloud.",
    modules: ["AWS", "Azure", "Networking", "Serverless"],
    features: ["Live Projects", "Certification", "Expert Trainers"],
  },
  {
    id: "devops",
    title: "DevOps Engineering",
    duration: "4 Months",
    category: "Cloud & DevOps",
    icon: Cog,
    short: "Automate delivery pipelines and bridge development with operations.",
    modules: ["Docker", "Kubernetes", "Jenkins", "CI/CD"],
    features: ["Live Projects", "Certification", "Interview Preparation"],
  },
  {
    id: "gen-ai",
    title: "Generative AI & LLMs",
    duration: "4 Months",
    category: "AI & Data",
    icon: Sparkles,
    short: "Build applications powered by large language models and generative AI.",
    modules: ["LLMs", "Prompt Engineering", "RAG", "Fine-tuning"],
    features: ["Live Projects", "Certification", "Expert Trainers", "Flexible Timings"],
  },
  {
    id: "python",
    title: "Python Programming",
    duration: "3 Months",
    category: "Development",
    icon: Terminal,
    short: "Start your tech journey with the most in-demand programming language.",
    modules: ["Core Python", "OOP", "Data Structures", "Automation"],
    features: ["Live Projects", "Certification", "Flexible Timings"],
  },
  {
    id: "cyber-security",
    title: "Cyber Security",
    duration: "5 Months",
    category: "Security",
    icon: ShieldCheck,
    short: "Protect systems and networks against modern security threats.",
    modules: ["Ethical Hacking", "Network Security", "Cryptography", "SOC"],
    features: ["Live Projects", "Certification", "Expert Trainers", "Placement Assistance"],
  },
];

export const SERVICES = [
  { icon: Code2, title: "Software Development", desc: "Custom, scalable software built to solve real business challenges end to end." },
  { icon: Globe, title: "Web Development", desc: "High-performance, responsive websites and web apps with modern stacks." },
  { icon: Smartphone, title: "Mobile App Development", desc: "Native and cross-platform mobile apps engineered for growth." },
  { icon: BrainCircuit, title: "AI & ML Solutions", desc: "Intelligent systems, predictive models and automation powered by AI." },
  { icon: Cloud, title: "Cloud Solutions", desc: "Cloud migration, architecture and DevOps on AWS, Azure and GCP." },
  { icon: GraduationCap, title: "Corporate Training", desc: "Upskill your teams with tailored, outcome-driven training programs." },
  { icon: Briefcase, title: "Internship Programs", desc: "Structured internships that turn learners into job-ready professionals." },
  { icon: Lightbulb, title: "IT Consulting", desc: "Strategic technology consulting to accelerate digital transformation." },
];

export const PLACEMENT = [
  "Resume Building", "Interview Preparation", "Mock Interviews",
  "Soft Skills", "Career Guidance", "Company Referrals",
];

export const TESTIMONIALS = [
  {
    name: "Arjun Mehta",
    role: "Data Scientist · Placed at TCS",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwwfHx8fDE3ODQ1MzQ1NTd8MA&ixlib=rb-4.1.0&q=85",
    quote:
      "The Data Science & AI program transformed my career. The live projects and mentorship prepared me for real interviews, and I landed my dream role within two months of finishing.",
  },
  {
    name: "Priya Nair",
    role: "ML Engineer · Placed at Infosys",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwwfHx8fDE3ODQ1MzQ1NTd8MA&ixlib=rb-4.1.0&q=85",
    quote:
      "Trainers here are genuine industry experts. The AI-focused curriculum is exactly what companies look for. The placement team supported me at every single step.",
  },
  {
    name: "Rohit Sharma",
    role: "Cloud Engineer · Placed at Wipro",
    img: "https://images.unsplash.com/photo-1580518324671-c2f0833a3af3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHw1fHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwwfHx8fDE3ODQ1MzQ1NTd8MA&ixlib=rb-4.1.0&q=85",
    quote:
      "Coming from a non-IT background, I was nervous. Divyansh AI Labs made cloud computing approachable with hands-on labs. Their mock interviews gave me real confidence.",
  },
];

export const FAQS = [
  { q: "Do I need a technical background to enroll?", a: "No. Many of our students come from non-IT backgrounds. Our foundation modules and mentorship ensure everyone can build a strong base before advancing." },
  { q: "Are the courses online or offline?", a: "Both. We offer flexible weekend, weekday, online and offline batches so you can learn in the format that suits your schedule." },
  { q: "Is placement assistance really guaranteed?", a: "We provide dedicated placement assistance including resume building, mock interviews and company referrals across 150+ hiring partners. Outcomes depend on your performance and commitment." },
  { q: "Will I work on real projects?", a: "Yes. Every program is built around live, industry-grade projects so you graduate with a portfolio, not just a certificate." },
  { q: "Do you provide a certification?", a: "Yes, you receive an industry-recognised certification on successful completion of your program." },
  { q: "What is the SAP Training course about?", a: "Our SAP Training covers FICO, MM, SD, ABAP, HANA and SuccessFactors with live projects, certification and interview preparation for freshers and professionals." },
];

export const TRUSTED = ["TCS", "Infosys", "Wipro", "Accenture", "Microsoft", "Amazon", "Cognizant", "Capgemini"];

export const IMAGES = {
  heroBg:
    "https://images.unsplash.com/photo-1727434032773-af3cd98375ba?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHRlY2hub2xvZ3klMjBibHVlJTIwZ29sZHxlbnwwfHx8fDE3ODQ1MzQ1MzB8MA&ixlib=rb-4.1.0&q=85",
  sap:
    "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHw0fHxjb3Jwb3JhdGUlMjBzb2Z0d2FyZSUyMGRldmVsb3BlcnxlbnwwfHx8fDE3ODQ1MzQ1MjV8MA&ixlib=rb-4.1.0&q=85",
  office:
    "https://images.pexels.com/photos/12899168/pexels-photo-12899168.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  students:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3MHwwfDF8c2VhcmNofDF8fHN0dWRlbnRzJTIwbGVhcm5pbmd8ZW58MHx8fHwxNzg0NTM0NTQwfDA&ixlib=rb-4.1.0&q=85",
  internship:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3MHwwfDF8c2VhcmNofDF8fHRlYW0lMjBjb2xsYWJvcmF0aW9ufGVufDB8fHx8MTc4NDUzNDU0NXww&ixlib=rb-4.1.0&q=85",
  logo:
    "https://customer-assets-cm19k8pv.emergentagent.net/job_labs-sap-training/artifacts/i6zvbfbq_Divyansh-logo-new.png",
};

export const LOGO_URL = IMAGES.logo;
