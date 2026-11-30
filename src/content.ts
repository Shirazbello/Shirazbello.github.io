// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update
//  the site — no need to touch the components.
//  Sourced from LinkedIn export (Profile.pdf) and CV/ShirazCV.docx.
// ─────────────────────────────────────────────────────────────

import type {
  About,
  Contact,
  Education,
  Highlight,
  Job,
  LiveWork,
  Profile,
  Project,
  Publication,
  SkillGroup,
} from "./types";

export const profile: Profile = {
  name: "Shiraz Amadu Bello",
  shortName: "Shiraz Bello",
  initials: "SB",
  title: "Senior Software Developer",
  subtitle: "Full-Stack · Data Engineering · AI",
  availability: "",
  location: "Vienna, Austria",
  siteUrl: "https://shirazbello.github.io/",
  tagline:
    "I build enterprise integrations, ETL pipelines and .NET applications that keep ERP systems, banks and business data in sync — and I'm deepening that work with a Master's in Artificial Intelligence.",
  status: [
    { label: "Currently", value: "Senior Software Developer at AYZ Yazılım" },
    { label: "Studying", value: "MSc Artificial Intelligence, JKU Linz (distance learning)" },
    { label: "Based in", value: "Vienna, Austria" },
  ],
  email: "shirazbello@gmail.com",
  // Put a PDF at public/resume.pdf and set this to "resume.pdf" to show a download button.
  resume: "",
  // Put a photo at public/photo.jpg and set this to "photo.jpg" to replace the monogram.
  photo: "",
  socials: [
    { label: "GitHub", url: "https://github.com/Shirazbello", icon: "github" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/shirazbello2/", icon: "linkedin" },
    { label: "ORCID", url: "https://orcid.org/0000-0001-8561-3014", icon: "orcid" },
  ],
};

export const highlights: Highlight[] = [
  { value: "6+", label: "Years building production software" },
  { value: "4", label: "Enterprise integration products shipped" },
  { value: "2", label: "Computer Engineering degrees" },
  { value: "3", label: "Languages — English, Turkish, Hausa" },
];

export const about: About = {
  paragraphs: [
    "I'm a software engineer based in Vienna who specialises in the part of enterprise software most people never see: the integrations, data pipelines and back-office automation that let ERP systems talk to banks, payment providers and sales channels reliably.",
    "Since 2020 at AYZ Yazılım I've grown from developer to senior developer, leading solution architecture and requirements analysis for client projects and shipping products such as the AYZ Payment Wizard, POS Integrator and Sales Integrator on C#, .NET and SQL Server.",
    "My academic work runs alongside that. My MSc thesis encoded financial time series as images (Gramian Angular Fields) and used convolutional neural networks to recommend buy, hold or sell decisions — work I presented at the International Asian Congress of Contemporary Sciences. I'm now continuing in AI through Johannes Kepler University Linz's distance-learning Master's while living in Vienna.",
  ],
  focus: [
    "Enterprise & ERP integration (Logo ERP, J-Platform)",
    "ETL and data engineering pipelines",
    "Solution architecture & requirements analysis",
    "Applied machine learning for time-series data",
  ],
  beyond: [
    "Python tutor — teaching fundamentals, OOP and automation to university peers and junior developers",
    "Board Member, OIC Intern Board — internship placements and professional development programmes",
    "Work & Travel cultural exchange participant, Utah, USA",
  ],
};

export const experience: Job[] = [
  {
    company: "AYZ Yazılım",
    location: "Istanbul, Türkiye",
    period: "Nov 2020 — Present",
    roles: [
      { title: "Senior Software Developer", period: "May 2023 — Present" },
      { title: "Software Developer", period: "Nov 2020 — May 2023" },
    ],
    points: [
      "Architect end-to-end enterprise integration solutions in C#/.NET, WinForms and RESTful APIs, connecting ERP systems with external financial platforms.",
      "Designed the AYZ Payment Wizard, a B2B automation product for secure interbank transactions over FTP/SFTP with real-time ERP synchronisation.",
      "Lead ETL and data-integration projects that feed business intelligence and reporting, including custom SQL views, stored procedures and DDL tuned for transactional workloads.",
      "Automated invoice processing with C# scripts and Logo Flow workflows, cutting manual intervention for clients.",
      "Own solution architecture and requirements analysis for client projects, and write the technical documentation behind them.",
    ],
    tech: ["C#", ".NET Core", "ASP.NET Core", "WinForms", "WPF", "SQL Server", "REST", "Logo ERP", "Logo Flow"],
  },
  {
    company: "Garaj",
    location: "Remote · Australia",
    period: "Nov 2022 — Dec 2022",
    roles: [{ title: "Mobile Application Developer" }],
    points: [
      "Built and tested cross-platform Android/iOS apps with Flutter and FlutterFlow.",
      "Debugged and fixed issues in the company's Laravel-based website and provided technical support.",
    ],
    tech: ["Flutter", "FlutterFlow", "Laravel"],
  },
  {
    company: "Dtech Software & Technologies",
    location: "Istanbul, Türkiye",
    period: "Jul 2022 — Nov 2022",
    roles: [{ title: "Software Developer Consultant — Customer Communications" }],
    points: [
      "Consulted on the Generali international insurance project, producing PDF and print communications driven by business rules.",
      "Designed modular, data-driven templates in Quadient Inspire Designer for high-volume print and digital channels, with logic implemented in Inspire scripting.",
    ],
    tech: ["Quadient Inspire", "Scripting", "PDF generation"],
  },
  {
    company: "WAW International",
    location: "Istanbul, Türkiye",
    period: "Jun 2019 — Aug 2019",
    roles: [{ title: "Web Development Intern" }],
    points: ["Designed and developed websites with PHP, JavaScript, HTML, CSS and WordPress."],
    tech: ["PHP", "JavaScript", "WordPress"],
  },
  {
    company: "Robotistan",
    location: "Istanbul, Türkiye",
    period: "Jun 2017 — Sep 2017",
    roles: [{ title: "Embedded Systems Intern, R&D Lab" }],
    points: [
      "Interfaced new sensors, prototyped circuitry and troubleshot embedded components for IoT products.",
      "Programmed Arduino and Raspberry Pi boards for real-world test scenarios.",
    ],
    tech: ["Arduino", "Raspberry Pi", "IoT"],
  },
];

// ─── Live work ───────────────────────────────────────────────
// Production systems you can link to. Newest or strongest first.
// To add one: copy an entry, then optionally capture a screenshot with
//   npm run shot -- https://example.com example
// and set image: "work/example.webp".
export const liveWork: LiveWork[] = [
  {
    name: "HappyBrains",
    url: "https://happybrains.com.tr/",
    client: "HappyBrains",
    role: "Co-built as technical partner",
    category: "EdTech platform",
    summary:
      "Speed-reading and reading-comprehension training platform. Students complete short, level-based daily exercises in the browser while instructors follow their progress and test results.",
    highlights: [
      "Interactive exercise engine: group reading, focused reading, rapid recognition and reading-speed tests",
      "Content adapted to age and level, with instructor tracking and progress reports",
      "Runs entirely in the browser for students, instructors and partner institutions",
    ],
    tech: ["Next.js", "TypeScript", "Prisma", "MySQL"],
    image: "work/happybrains.webp",
    access: "public",
  },
  {
    name: "Fatura Görsel",
    url: "https://faturagorsel.sistemtech.com/",
    client: "Braun Shop Türkiye",
    role: "Designed & built",
    category: "E-commerce ↔ ERP integration",
    summary:
      "ASP.NET Core service that links the braunshop.com.tr store (T-Soft) with the ERP, generating e-Logo PDF invoice links and keeping each order's invoice documents up to date.",
    highlights: [
      "Generates and serves PDF invoice links for e-commerce orders",
      "Updates e-Logo e-invoice PDFs in the ERP from store order data",
      "Removes the manual step of attaching invoices to online orders",
    ],
    tech: [".NET Core", "C#", "T-Soft", "e-Logo", "Logo ERP"],
    access: "restricted",
  },
  {
    name: "İK Fatura",
    url: "https://ikfatura.medipol.edu.tr/",
    client: "İstanbul Medipol University",
    role: "Designed & built",
    category: "HR → finance integration",
    summary:
      "Integration system that transfers HR data from J-HR and MEBIS into Logo J-Platform as accounting invoices, so payroll-related records reach finance without manual re-entry.",
    highlights: [
      "Connects three enterprise systems: Logo J-Platform, J-HR and MEBIS",
      "Converts HR records into account invoices posted to J-Platform",
      "Built for a large university's HR and finance departments",
    ],
    tech: ["Logo J-Platform", "J-HR", "MEBIS", "ERP integration"],
    access: "restricted",
  },
  {
    name: "Pro-Maksan Dealer Portal",
    url: "https://bayi.pro-maksan.com/",
    client: "Pro-Maksan",
    role: "Designed & built",
    category: "B2B dealer portal",
    summary:
      "MVC web portal where Pro-Maksan's dealers browse products and place B2B orders that go straight into the company's Logo Tiger / Logo T-series ERP.",
    highlights: [
      "Live product catalogue and ordering for registered dealers",
      "Orders written directly to Logo Tiger / T-series ERP — no re-keying",
      "Dealer-specific access behind authentication",
    ],
    tech: ["ASP.NET MVC", "C#", "SQL Server", "Logo Tiger"],
    access: "restricted",
  },
  {
    name: "Kale Makina Dealer Portal",
    url: "https://bayi.kalemakina.com/",
    client: "Kale Makina",
    role: "Designed & built",
    category: "B2B dealer portal",
    summary:
      "B2B ordering portal for Kale Makina's dealer network, connected directly to Logo Tiger / Logo T-series ERP so orders, products and stock stay in one system.",
    highlights: [
      "Dealer ordering with products sourced from the ERP",
      "Direct integration with Logo Tiger / T-series",
      "Dealer-specific access behind authentication",
    ],
    tech: ["ASP.NET MVC", "C#", "SQL Server", "Logo Tiger"],
    access: "restricted",
  },
];

export const projects: Project[] = [
  {
    name: "AYZ Payment Wizard",
    category: "Enterprise integration",
    description:
      "B2B automation for secure interbank payments. Exchanges payment files with banks over FTP/SFTP and keeps the ERP synchronised in real time.",
    tech: ["C#", ".NET", "SFTP", "SQL Server", "ERP"],
    note: "Proprietary · AYZ Yazılım",
    featured: true,
  },
  {
    name: "POS Integrator",
    category: "Enterprise integration",
    description:
      "Windows application that collects and reconciles POS transactions from multiple financial institutions via REST APIs and generates ERP invoices automatically.",
    tech: ["C#", "WinForms", "REST APIs", "Logo ERP"],
    note: "Proprietary · AYZ Yazılım",
    featured: true,
  },
  {
    name: "Sales Integrator",
    category: "ETL",
    description:
      "Custom ETL tool that unifies multi-format sales data (JSON, XML, CSV), validates and transforms it, then loads it into the ERP.",
    tech: ["C#", "ETL", "JSON / XML / CSV", "SQL Server"],
    note: "Proprietary · AYZ Yazılım",
  },
  {
    name: "Time series as images for financial forecasting",
    category: "Research · MSc thesis",
    description:
      "Encodes stock-price time series with Gramian Angular Fields and classifies them with an ensemble of custom and pretrained CNNs to recommend buy, hold or sell. Benchmarked against symbolic ML methods.",
    tech: ["Python", "CNN", "Computer vision", "Time series"],
    note: "Presented at IACCS VIII, 2023",
  },
  {
    name: "Apache Airflow Journey",
    category: "Open source · Data engineering",
    description:
      "Hands-on repository documenting ETL and orchestration work with Apache Airflow running in Docker.",
    tech: ["Python", "Apache Airflow", "Docker"],
    repo: "https://github.com/Shirazbello/Apache-AirflowJourney",
  },
];

export const skills: SkillGroup[] = [
  { group: "Languages", items: ["C#", "Python", "SQL / T-SQL", "JavaScript / TypeScript", "Java"] },
  { group: "Backend & desktop", items: [".NET / .NET Core", "ASP.NET Core", "REST & SOAP services", "WinForms", "WPF"] },
  { group: "Data & integration", items: ["ETL pipelines", "Apache Airflow", "SQL Server", "Logo ERP / J-Platform", "FTP / SFTP", "JSON · XML · CSV"] },
  { group: "AI & machine learning", items: ["Convolutional neural networks", "Time-series forecasting", "Computer vision", "Neural networks"] },
  { group: "Automation & tools", items: ["Logo Flow", "PowerShell", "Quadient Inspire", "Flutter"] },
  { group: "Practices", items: ["Solution architecture", "Requirements analysis", "Data modelling", "Agile", "Technical documentation"] },
];

export const education: Education[] = [
  {
    school: "Johannes Kepler Universität Linz",
    degree: "MSc, Artificial Intelligence",
    period: "2026 — 2028",
    note: "In progress · distance learning, studying from Vienna.",
  },
  {
    school: "İstanbul Ticaret Üniversitesi",
    degree: "MSc (thesis), Computer Engineering",
    period: "2020 — 2023",
    note: "Fully funded academic scholarship. Thesis on CNN-based financial forecasting, supervised by Dr. Mustafa Cem Kasapbaşı.",
  },
  {
    school: "İstanbul Sabahattin Zaim Üniversitesi",
    degree: "BSc, Computer Engineering",
    period: "2016 — 2020",
    note: "Full success scholarship. Graduation project applied flow-based programming to image processing.",
  },
];

export const publications: Publication[] = [
  {
    authors: "Bello, S. A., Kasapbaşı, M. C.",
    year: "2023",
    title: "Encoding Time-Series Data into Images for Financial Forecasting Using Convolutional Neural Networks (CNN)",
    venue: "International Asian Congress of Contemporary Sciences VIII",
  },
];

export const certifications: string[] = [
  "LOGO J-Platform Tailor Customization & Integration Professional",
  "The Complete Hands-On Introduction to Apache Airflow",
  "Programming for Everyone (Python)",
  "IEEE Computer Society Congress — CSCON'19",
];

export const contact: Contact = {
  heading: "Let's build something reliable.",
  message:
    "I'm open to conversations about software engineering, data engineering and AI roles, as well as integration consulting. The fastest way to reach me is email.",
};
