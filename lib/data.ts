export type ProjectType = "Web App" | "Mobile App" | "Tools" | "C++ / Game";

export interface Project {
  title: string;
  type: ProjectType;
  year: string;
  stack: string[];
  description: string;
  highlight?: string;
  links: { label: string; href: string }[];
}

export interface ExperienceItem {
  date: string;
  title: string;
  location: string;
  details: string[];
  skills?: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  url: string;
  skills: string[];
  description: string;
}

export interface CurrentlyItem {
  emoji: string;
  title: string;
  description: string;
}

export const projects: Project[] = [
  {
    title: "Nana Herbiotics",
    type: "Web App",
    year: "2026",
    stack: ["React", "TypeScript", "Vite", "Supabase", "PostgreSQL", "Tailwind CSS", "Zustand"],
    description:
      "E-commerce storefront for a Pakistani herbal personal-care brand, with a persistent cart, product quick view, and Cash on Delivery checkout that sends validated orders straight to WhatsApp. Includes a Supabase-backed review system secured with row-level security and spring-driven 3D product motion.",
    highlight: "Live client project · Mobile-first COD storefront",
    links: [
      { label: "Live", href: "https://nana-herbiotics.vercel.app" },
      { label: "GitHub", href: "https://github.com/sa1ffffff/nana-herbiotics-client" }
    ]
  },
  {
    title: "SubtrakX",
    type: "Web App",
    year: "2026",
    stack: ["React", "TypeScript", "Vite", "Supabase", "PostgreSQL", "Tailwind CSS", "Recharts", "Vitest"],
    description:
      "Subscription intelligence platform that tracks recurring spend, detects idle high-cost services, predicts monthly burn, and computes a health score using SQL-first analytics.",
    highlight: "Live SaaS dashboard · Waste detection + predictive insights",
    links: [
      { label: "Live", href: "https://subtrak-insights.vercel.app" },
      { label: "GitHub", href: "https://github.com/sa1ffffff/subtrak-insights" }
    ]
  },
  {
    title: "Zones Mess Menu",
    type: "Web App",
    year: "2026",
    stack: ["React", "TypeScript", "TanStack Router", "Supabase", "PostgreSQL", "Tailwind CSS", "shadcn/ui"],
    description:
      "Web app engineered for cafeteria operations to browse monthly menus by week and day, rate dinners with aggregated rating summaries, and submit feedback to admins. Features Google OAuth via Supabase Auth, real-time PostgreSQL backend, and a responsive mobile-first UI.",
    highlight: "Live in production · 100+ daily users",
    links: [
      { label: "Live", href: "https://zones-mess-menu.vercel.app/" },
      { label: "GitHub", href: "https://github.com/sa1ffffff/zones_mess_menu" }
    ]
  },
  {
    title: "SAFAR",
    type: "Mobile App",
    year: "2025–Present",
    stack: ["Kotlin", "Jetpack Compose", "Firebase", "Android"],
    description:
      "Ride-sharing mobile app designed for NUST students — dark-themed with emerald green design system, Firebase phone authentication, real-time location tracking, and an Inbox/Messages UI. Currently in active development.",
    highlight: "In development · Android",
    links: [{ label: "GitHub", href: "https://github.com/sa1ffffff" }]
  },
  {
    title: "Neon Racing 3D",
    type: "C++ / Game",
    year: "2025",
    stack: ["C++", "OOP", "Data Structures"],
    description:
      "Fully playable 3D racing game in C++ using object-oriented design, pointers, and structs. Architected reusable class hierarchies for vehicles, tracks, and collision logic. Demonstrates strong systems-level programming.",
    links: [{ label: "GitHub", href: "https://github.com/sa1ffffff/Neon-Racing-3d" }]
  }
];

export const experiences: ExperienceItem[] = [
  {
    date: "September 2025 – Present",
    title: "B.S. Computer Science · NUST SEECS",
    location: "Islamabad, Pakistan",
    details: [
      "Focus areas: Digital Logic Design, Database Systems, OOP (Java/C++), Multivariable Calculus, Linear Algebra, AI/ML."
    ]
  },
  {
    date: "June 2026 – October 2026",
    title: "SMB Account Manager · Zones LLC",
    location: "Islamabad, Pakistan",
    details: [
      "Partnered with onboarding, support, and product teams to troubleshoot account issues for US customers.",
      "Converted multiple prospects into customers by translating their needs into clear solutions."
    ],
    skills: ["Account Management", "Cross-functional Collaboration", "Customer Success"]
  },
  {
    date: "January 2025 – September 2025",
    title: "Technical Specialist · IBEX Global (Allstate)",
    location: "Islamabad, Pakistan",
    details: [
      "Resolved inbound appliance insurance claims with root cause analysis and clear repair/replacement guidance.",
      "Owned end-to-end case management for escalated claims through structured troubleshooting workflows."
    ],
    skills: ["Customer Service", "Technical Communication", "Agile Problem Solving"]
  }
];

export const certifications: Certification[] = [
  {
    title: "Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization",
    issuer: "DeepLearning.AI",
    date: "May 2026",
    credentialId: "O92Y3G75O0IQ",
    url: "https://www.coursera.org/account/accomplishments/verify/O92Y3G75O0IQ",
    skills: ["Machine Learning", "Hyperparameter Tuning", "Regularization", "Optimization"],
    description: "Learned how to tune hyperparameters, apply regularization techniques to reduce overfitting, and use optimization methods to make training more efficient and stable. Explored practical concepts like dropout, batch normalization, and advanced gradient-based optimizers."
  },
  {
    title: "Neural Networks and Deep Learning",
    issuer: "DeepLearning.AI",
    date: "May 2026",
    credentialId: "AL0D9B7O3WIW",
    url: "https://www.coursera.org/account/accomplishments/verify/AL0D9B7O3WIW",
    skills: ["Machine Learning", "Neural Networks", "Deep Learning"],
    description: "Built a strong foundation in forward/backward propagation, vectorization, logistic regression, and deep neural networks. Foundational course in building intelligent systems."
  },
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI",
    date: "May 2026",
    credentialId: "PMZB05G7O6EB",
    url: "https://www.coursera.org/account/accomplishments/verify/PMZB05G7O6EB",
    skills: ["Artificial Intelligence (AI)", "Machine Learning", "Regression", "Classification"],
    description: "Foundational course in machine learning fundamentals. Explored core concepts of supervised learning, including linear and logistic regression."
  },
  {
    title: "Generative AI: Prompt Engineering Basics",
    issuer: "IBM",
    date: "Mar 2026",
    credentialId: "AAYLUVO7O8QJ",
    url: "https://www.coursera.org/account/accomplishments/verify/AAYLUVO7O8QJ",
    skills: ["Generative AI", "Prompt Engineering"],
    description: "Explored the basics of prompt engineering and how to effectively communicate with and leverage large language models for various tasks."
  }
];

export const currentlyDoing: CurrentlyItem[] = [
  {
    emoji: "📚",
    title: "DSA in C++",
    description: "Striver's A2Z Sheet + NeetCode 150 — building strong algorithmic foundations."
  },
  {
    emoji: "🧠",
    title: "Deep Learning",
    description: "Andrew Ng's Deep Learning Specialization on Coursera + hands-on TensorFlow projects."
  },
  {
    emoji: "⚡",
    title: "Full-Stack Systems",
    description: "Architecting high-performance web applications, API integrations, and developer tooling."
  },
  {
    emoji: "🛠️",
    title: "Building",
    description: "Shipping SAFAR (ride-sharing Android app) and refining live production apps."
  }
];

export const aboutTechStacks: string[] = [
  "React",
  "TypeScript",
  "Next.js",
  "Kotlin",
  "C++",
  "Java",
  "SQL",
  "Supabase",
  "Firebase",
  "TensorFlow",
  "TanStack",
  "Tailwind CSS",
  "Git"
];

export const socialLinks = {
  github: "https://github.com/sa1ffffff",
  linkedin: "https://linkedin.com/in/saifullah-waseem",
  email: "mailto:saifullahwasim1@gmail.com",
  whatsapp: "https://wa.me/923123639722"
};
