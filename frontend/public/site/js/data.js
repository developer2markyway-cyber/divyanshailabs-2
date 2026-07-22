/* ============================================================
   Divyansh AI Labs — Site data
   ============================================================ */

const LOGO_URL =
  "https://customer-assets-cm19k8pv.emergentagent.net/job_labs-sap-training/artifacts/nq659mqm_divyansh-ailabs-logo-trans.png";

const CONTACT = {
  phone: "+91 7387385073",
  phoneRaw: "917387385073",
  email: "contact@divyanshailabc.com",
  address:
    "7/1, Sector No 29, Shreyash Chaitanya Park, Dharmaraj Chowk, Ravet, Pune, Maharashtra 411033",
  whatsapp: "917387385073",
  mapEmbed:
    "https://maps.google.com/maps?q=Ravet%2C%20Pune%2C%20Maharashtra%20411033&t=&z=14&ie=UTF8&iwloc=&output=embed",
};

const NAV_LINKS = [
  { label: "Home", href: "index.html" },
  { label: "About", href: "about.html" },
  { label: "Courses", href: "products.html" },
  { label: "Gallery", href: "gallery.html" },
  { label: "Testimonials", href: "testimonials.html" },
  { label: "Contact", href: "contact.html" },
];

const STATS = [
  { value: 12000, suffix: "+", label: "Students Trained" },
  { value: 23, suffix: "+", label: "Professional Courses" },
  { value: 150, suffix: "+", label: "Hiring Partners" },
  { value: 95, suffix: "%", label: "Placement Assistance" },
];

const WHY_CHOOSE = [
  { icon: "fa-users", title: "Industry Expert Trainers", desc: "Learn directly from professionals with real corporate experience across AI, cloud and enterprise systems." },
  { icon: "fa-layer-group", title: "Live Projects", desc: "Apply your skills on real-world projects engineered to mirror actual industry workflows." },
  { icon: "fa-brain", title: "AI-Focused Curriculum", desc: "A future-ready syllabus aligned to the latest AI, data and enterprise technology trends." },
  { icon: "fa-bullseye", title: "Practical Learning", desc: "Hands-on, lab-driven training that prioritises building over passive theory." },
  { icon: "fa-arrow-trend-up", title: "Placement Assistance", desc: "Dedicated support to launch your career with top hiring companies." },
  { icon: "fa-comments", title: "Career Mentorship", desc: "One-on-one guidance from mentors to shape your professional journey." },
  { icon: "fa-clock", title: "Flexible Learning", desc: "Weekend, weekday, online and offline batches designed to fit your life." },
  { icon: "fa-award", title: "Modern Infrastructure", desc: "State-of-the-art labs, smart classrooms and dedicated AI facilities." },
];

const MANIFESTO = [
  { n: "01", title: "Practical over passive", desc: "We believe learning should be built, not memorised. Every module is anchored in real projects and measurable outcomes." },
  { n: "02", title: "Industry-aligned always", desc: "Our curriculum evolves with the market — designed alongside working professionals who hire, build and ship every day." },
  { n: "03", title: "Careers, not certificates", desc: "From your first resume to your final offer letter, we stand beside you with end-to-end career support." },
];

const FEATURED_COURSE_IDS = ["sap", "data-science", "ml-ai", "full-stack", "cloud", "gen-ai"];

/* Images (all verified) */
const IMG = {
  sap: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=800&q=80",
  ds: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  ml: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80",
  code: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
  cloud: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
  devops: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80",
  genai: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&q=80",
  python: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80",
  cyber: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
  data: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
  analytics: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  mobile: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
  uiux: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
  marketing: "https://images.unsplash.com/photo-1557838923-2985c318be48?w=800&q=80",
  testing: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&q=80",
};

const COURSES = [
  { id: "sap", title: "SAP Training", duration: "6 Months", highlight: true, category: "Enterprise", icon: "fa-database", img: IMG.sap,
    short: "Master SAP ERP with industry-oriented training designed for freshers and professionals.",
    modules: ["SAP FICO", "SAP MM", "SAP SD", "SAP ABAP", "SAP HANA", "SAP SuccessFactors"] },
  { id: "data-science", title: "Data Science & AI", duration: "6 Months", category: "AI & Data", icon: "fa-brain", img: IMG.ds,
    short: "Master statistics, ML and AI to solve real business problems with data.",
    modules: ["Python", "Statistics", "Machine Learning"] },
  { id: "ml-ai", title: "Machine Learning & AI", duration: "5 Months", category: "AI & Data", icon: "fa-robot", img: IMG.ml,
    short: "Build, train and deploy intelligent machine learning systems end to end.",
    modules: ["Supervised Learning", "Neural Networks", "MLOps"] },
  { id: "full-stack", title: "Full Stack Development", duration: "6 Months", category: "Development", icon: "fa-code", img: IMG.code,
    short: "Become a job-ready full stack developer building modern web apps.",
    modules: ["HTML/CSS", "JavaScript", "React"] },
  { id: "cloud", title: "Cloud Computing", duration: "4 Months", category: "Cloud & DevOps", icon: "fa-cloud", img: IMG.cloud,
    short: "Design, deploy and manage scalable applications on the cloud.",
    modules: ["AWS", "Azure", "Networking"] },
  { id: "devops", title: "DevOps Engineering", duration: "4 Months", category: "Cloud & DevOps", icon: "fa-gears", img: IMG.devops,
    short: "Automate delivery pipelines and bridge development with operations.",
    modules: ["Docker", "Kubernetes", "Jenkins"] },
  { id: "gen-ai", title: "Generative AI & LLMs", duration: "4 Months", category: "AI & Data", icon: "fa-wand-magic-sparkles", img: IMG.genai,
    short: "Build applications powered by large language models and generative AI.",
    modules: ["LLMs", "Prompt Engineering", "RAG"] },
  { id: "python", title: "Python Programming", duration: "3 Months", category: "Development", icon: "fa-terminal", img: IMG.python,
    short: "Start your tech journey with the most in-demand programming language.",
    modules: ["Core Python", "OOP", "Data Structures"] },
  { id: "cyber-security", title: "Cyber Security", duration: "5 Months", category: "Security", icon: "fa-shield-halved", img: IMG.cyber,
    short: "Protect systems and networks against modern security threats.",
    modules: ["Ethical Hacking", "Network Security", "Cryptography"] },
  { id: "java-fullstack", title: "Full Stack Java Development", duration: "6 Months", category: "Development", icon: "fa-mug-hot", img: IMG.code,
    short: "Enterprise-grade full stack development with Java and Spring Boot.",
    modules: ["Java", "Spring Boot", "Hibernate"] },
  { id: "dotnet-fullstack", title: "Full Stack .NET Development", duration: "6 Months", category: "Development", icon: "fa-window-maximize", img: IMG.data,
    short: "Develop scalable applications using the powerful .NET ecosystem.",
    modules: ["C#", "ASP.NET Core", "Entity Framework"] },
  { id: "python-fullstack", title: "Full Stack Python Development", duration: "6 Months", category: "Development", icon: "fa-laptop-code", img: IMG.python,
    short: "Full stack web development powered by Django and modern front-ends.",
    modules: ["Django", "Flask", "React"] },
  { id: "mern-mean", title: "MERN / MEAN Stack", duration: "5 Months", category: "Development", icon: "fa-layer-group", img: IMG.code,
    short: "Master JavaScript full stack with MongoDB, Express, React/Angular, Node.",
    modules: ["MongoDB", "Express", "React"] },
  { id: "data-analytics", title: "Data Analytics", duration: "4 Months", category: "AI & Data", icon: "fa-chart-column", img: IMG.analytics,
    short: "Turn raw data into actionable business insights and dashboards.",
    modules: ["SQL", "Excel", "Power BI"] },
  { id: "big-data", title: "Big Data Engineering", duration: "5 Months", category: "AI & Data", icon: "fa-server", img: IMG.data,
    short: "Engineer scalable data pipelines for massive datasets.",
    modules: ["Hadoop", "Spark", "Kafka"] },
  { id: "business-intelligence", title: "Business Intelligence", duration: "3 Months", category: "AI & Data", icon: "fa-chart-pie", img: IMG.analytics,
    short: "Build interactive dashboards that drive strategic decisions.",
    modules: ["Power BI", "Tableau", "DAX"] },
  { id: "nlp", title: "Natural Language Processing", duration: "4 Months", category: "AI & Data", icon: "fa-language", img: IMG.ml,
    short: "Teach machines to understand and generate human language.",
    modules: ["Text Processing", "Embeddings", "Transformers"] },
  { id: "computer-vision", title: "Computer Vision", duration: "4 Months", category: "AI & Data", icon: "fa-eye", img: IMG.genai,
    short: "Enable machines to see, interpret and understand images.",
    modules: ["OpenCV", "CNNs", "Object Detection"] },
  { id: "prompt-engineering", title: "Prompt Engineering", duration: "2 Months", category: "AI & Data", icon: "fa-comment-dots", img: IMG.genai,
    short: "Craft effective prompts to unlock the full power of AI models.",
    modules: ["Prompt Design", "LLM APIs", "Chaining"] },
  { id: "software-testing", title: "Software Testing", duration: "3 Months", category: "Development", icon: "fa-vial-circle-check", img: IMG.testing,
    short: "Ensure software quality with manual and automated testing.",
    modules: ["Manual Testing", "Selenium", "API Testing"] },
  { id: "salesforce", title: "Salesforce", duration: "3 Months", category: "Enterprise", icon: "fa-cloud-bolt", img: IMG.cloud,
    short: "Become a certified Salesforce administrator and developer.",
    modules: ["Admin", "Apex", "Lightning"] },
  { id: "ui-ux", title: "UI / UX Design", duration: "3 Months", category: "Design", icon: "fa-pen-nib", img: IMG.uiux,
    short: "Design beautiful, user-centered digital experiences.",
    modules: ["Figma", "Wireframing", "Prototyping"] },
  { id: "digital-marketing", title: "Digital Marketing", duration: "3 Months", category: "Marketing", icon: "fa-bullhorn", img: IMG.marketing,
    short: "Grow brands online with data-driven marketing strategies.",
    modules: ["SEO", "Google Ads", "Social Media"] },
  { id: "mobile-app", title: "Mobile App Development", duration: "5 Months", category: "Development", icon: "fa-mobile-screen", img: IMG.mobile,
    short: "Build cross-platform mobile apps for iOS and Android.",
    modules: ["React Native", "Flutter", "APIs"] },
];

const PLACEMENT = ["Resume Building", "Interview Preparation", "Mock Interviews", "Soft Skills", "Career Guidance", "Company Referrals"];

const TESTIMONIALS = [
  { name: "Arjun Mehta", role: "Data Scientist · Placed at TCS",
    img: "https://images.pexels.com/photos/7580940/pexels-photo-7580940.jpeg?auto=compress&cs=tinysrgb&w=400",
    quote: "The Data Science & AI program transformed my career. The live projects and mentorship prepared me for real interviews, and I landed my dream role within two months of finishing." },
  { name: "Priya Nair", role: "ML Engineer · Placed at Infosys",
    img: "https://images.pexels.com/photos/7580837/pexels-photo-7580837.jpeg?auto=compress&cs=tinysrgb&w=400",
    quote: "Trainers here are genuine industry experts. The AI-focused curriculum is exactly what companies look for. The placement team supported me at every single step." },
  { name: "Rohit Sharma", role: "Cloud Engineer · Placed at Wipro",
    img: "https://images.pexels.com/photos/7580937/pexels-photo-7580937.jpeg?auto=compress&cs=tinysrgb&w=400",
    quote: "Coming from a non-IT background, I was nervous. Divyansh AI Labs made cloud computing approachable with hands-on labs. Their mock interviews gave me real confidence." },
  { name: "Sneha Kulkarni", role: "SAP Consultant · Placed at Capgemini",
    img: "https://images.pexels.com/photos/7580821/pexels-photo-7580821.jpeg?auto=compress&cs=tinysrgb&w=400",
    quote: "The SAP Training was incredibly thorough — FICO to HANA with real project scenarios. The interview preparation made all the difference in landing my consulting role." },
  { name: "Aditya Verma", role: "Full Stack Developer · Placed at Accenture",
    img: "https://images.pexels.com/photos/7580994/pexels-photo-7580994.jpeg?auto=compress&cs=tinysrgb&w=400",
    quote: "From zero coding experience to building full applications — the mentors never gave up on me. I now work on enterprise products every day." },
  { name: "Neha Deshmukh", role: "Data Analyst · Placed at Cognizant",
    img: "https://images.pexels.com/photos/7580822/pexels-photo-7580822.jpeg?auto=compress&cs=tinysrgb&w=400",
    quote: "The hands-on approach with SQL, Power BI and real dashboards gave me a portfolio that impressed every interviewer. Highly recommend Divyansh AI Labs." },
];

const TRUSTED = ["TCS", "Infosys", "Wipro", "Accenture", "Microsoft", "Amazon", "Cognizant", "Capgemini"];

const FAQS = [
  { q: "Do I need a technical background to enroll?", a: "No. Many of our students come from non-IT backgrounds. Our foundation modules and mentorship ensure everyone can build a strong base before advancing." },
  { q: "Are the courses online or offline?", a: "Both. We offer flexible weekend, weekday, online and offline batches so you can learn in the format that suits your schedule." },
  { q: "Is placement assistance really guaranteed?", a: "We provide dedicated placement assistance including resume building, mock interviews and company referrals across 150+ hiring partners. Outcomes depend on your performance and commitment." },
  { q: "Will I work on real projects?", a: "Yes. Every program is built around live, industry-grade projects so you graduate with a portfolio, not just a certificate." },
  { q: "Do you provide a certification?", a: "Yes, you receive an industry-recognised certification on successful completion of your program." },
  { q: "What is the SAP Training course about?", a: "Our SAP Training covers FICO, MM, SD, ABAP, HANA and SuccessFactors with live projects, certification and interview preparation for freshers and professionals." },
];

const GALLERY = [
  { img: "https://images.pexels.com/photos/12899168/pexels-photo-12899168.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Live Coding Sessions", span: "wide" },
  { img: "https://images.pexels.com/photos/15598638/pexels-photo-15598638.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Peer Collaboration" },
  { img: "https://images.pexels.com/photos/30889597/pexels-photo-30889597.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Our Students" },
  { img: "https://images.pexels.com/photos/32275471/pexels-photo-32275471.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Campus Life", span: "wide" },
  { img: "https://images.pexels.com/photos/9159059/pexels-photo-9159059.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Focused Learning" },
  { img: "https://images.pexels.com/photos/18012464/pexels-photo-18012464.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Classroom Training" },
  { img: "https://images.pexels.com/photos/8500309/pexels-photo-8500309.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Hands-on Labs" },
  { img: "https://images.pexels.com/photos/5905458/pexels-photo-5905458.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Study Groups" },
  { img: "https://images.pexels.com/photos/31968811/pexels-photo-31968811.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Graduation Day", span: "wide" },
];
