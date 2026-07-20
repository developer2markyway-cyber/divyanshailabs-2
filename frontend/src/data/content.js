// Central content for Divyansh AI Labs
import {
  BrainCircuit, Bot, Code2, Cloud, Cog, Sparkles, Terminal, ShieldCheck,
  Database, Layers, Server, Boxes, GraduationCap, Briefcase, Lightbulb,
  Smartphone, Globe, Users, Award, Clock, Target, MessageSquare, TrendingUp,
} from "lucide-react";

export const CONTACT = {
  phone: "+91 7387385073",
  phoneRaw: "917387385073",
  email: "contact@divyanshailabc.com",
  address: "7/1, Sector No 29, Shreyash Chaitanya Park, Dharmaraj Chowk, Ravet, Pune, Maharashtra 411033",
  whatsapp: "917387385073",
  mapEmbed:
    "https://maps.google.com/maps?q=Ravet%2C%20Pune%2C%20Maharashtra%20411033&t=&z=14&ie=UTF8&iwloc=&output=embed",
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
    img: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=800&q=80",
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
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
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
    img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80",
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
    img: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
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
    img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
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
    img: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80",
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
    img: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&q=80",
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
    img: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80",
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
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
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
    img: "https://images.pexels.com/photos/7580940/pexels-photo-7580940.jpeg?auto=compress&cs=tinysrgb&w=400",
    quote:
      "The Data Science & AI program transformed my career. The live projects and mentorship prepared me for real interviews, and I landed my dream role within two months of finishing.",
  },
  {
    name: "Priya Nair",
    role: "ML Engineer · Placed at Infosys",
    img: "https://images.pexels.com/photos/7580837/pexels-photo-7580837.jpeg?auto=compress&cs=tinysrgb&w=400",
    quote:
      "Trainers here are genuine industry experts. The AI-focused curriculum is exactly what companies look for. The placement team supported me at every single step.",
  },
  {
    name: "Rohit Sharma",
    role: "Cloud Engineer · Placed at Wipro",
    img: "https://images.pexels.com/photos/7580937/pexels-photo-7580937.jpeg?auto=compress&cs=tinysrgb&w=400",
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
    "https://images.pexels.com/photos/15598638/pexels-photo-15598638.jpeg?auto=compress&cs=tinysrgb&w=940",
  internship:
    "https://images.pexels.com/photos/32275471/pexels-photo-32275471.jpeg?auto=compress&cs=tinysrgb&w=940",
  logo:
    "https://customer-assets-cm19k8pv.emergentagent.net/job_labs-sap-training/artifacts/nq659mqm_divyansh-ailabs-logo-trans.png",
};

export const LOGO_URL = IMAGES.logo;
