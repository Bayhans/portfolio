// All site text lives here. Edit this file to update the portfolio.

export const site = {
  name: "Bayan Alghourani",
  firstName: "Bayan",
  title: "Freelance Full-Stack Developer",
  email: "contact.bayan.alg@gmail.com",
  url: "https://bayhans.github.io/portfolio/",
  github: "https://github.com/Bayhans",
  linkedin: "https://www.linkedin.com/in/bayan-alghourani",
  description:
    "Freelance full-stack developer building web apps, APIs and WordPress platforms with React, TypeScript, .NET and PHP, including multilingual and right-to-left interfaces.",
  shareDescription:
    "Web apps, APIs and WordPress platforms with React, TypeScript, .NET and PHP, built end to end and looked after after launch.",
};

export const heroRoles = [
  "Full-Stack Developer",
  "React & TypeScript",
  ".NET & PHP back ends",
  "Multilingual & RTL interfaces",
];

export const heroTagline = "I build clean, reliable products end to end.";

export const about = {
  intro: [
    "I'm a full-stack developer who builds complete products, from the database and API to the interface people use every day. I work across React and TypeScript on the front end and .NET and PHP on the back end, and I take projects from first requirements through architecture, development and deployment to long-term maintenance.",
    "I care about software that is well tested, clearly documented and easy for the next developer to pick up, and I like building for real communities, from logistics companies to children learning Arabic. I'm open to freelance projects and to joining a team where I can take ownership of meaningful work.",
  ],
};

export const skillGroups = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "C#", "PHP", "SQL", "HTML", "CSS"] },
  {
    label: "Front-End",
    items: ["React", "Next.js", "Vite", "Tailwind CSS", "SASS", "HTMX", "Twig", "Multilingual & RTL"],
  },
  {
    label: "Back-End",
    items: [".NET 8 / ASP.NET Core", "REST APIs", "CQRS & event sourcing", "JWT auth", "Node.js", "WPF", "WordPress", "CorePublish"],
  },
  { label: "Data", items: ["PostgreSQL", "MySQL / MariaDB", "SQL Server", "Redis", "Firestore"] },
  { label: "Tools & DevOps", items: ["Git", "GitHub", "GitLab", "GitHub Actions", "Docker", "Postman", "Figma"] },
  { label: "Hardware", items: ["ESP32", "OpenSCAD", "3D printing"] },
];

export const skillLevels = [
  { label: "TypeScript / React", value: 95, detail: "Next.js · Vite · Tailwind CSS" },
  { label: "PHP / MySQL", value: 90, detail: "WordPress · MariaDB · Twig" },
  { label: "C# / .NET", value: 85, detail: "ASP.NET Core · CQRS · WPF" },
];

// Technologies shown in the project map, grouped by category
export const techCategories = {
  frontend: "Front-end",
  backend: "Back-end",
  data: "Data",
  tools: "Hardware & tools",
} as const;

export type TechCategory = keyof typeof techCategories;

export const tech: Record<string, { label: string; category: TechCategory }> = {
  react: { label: "React", category: "frontend" },
  typescript: { label: "TypeScript", category: "frontend" },
  nextjs: { label: "Next.js", category: "frontend" },
  tailwind: { label: "Tailwind CSS", category: "frontend" },
  vite: { label: "Vite", category: "frontend" },
  dotnet: { label: ".NET 8", category: "backend" },
  aspnet: { label: "ASP.NET Core", category: "backend" },
  cqrs: { label: "CQRS", category: "backend" },
  wpf: { label: "WPF", category: "backend" },
  php: { label: "PHP 8", category: "backend" },
  wordpress: { label: "WordPress", category: "backend" },
  postgres: { label: "PostgreSQL", category: "data" },
  mysql: { label: "MySQL", category: "data" },
  redis: { label: "Redis", category: "data" },
  docker: { label: "Docker", category: "tools" },
  esp32: { label: "ESP32", category: "tools" },
  openscad: { label: "OpenSCAD", category: "tools" },
  printing: { label: "3D printing", category: "tools" },
};

export type Project = {
  slug: string;
  name: string;
  tag: string;
  status?: string;
  summary: string;
  description: string;
  stack: string[];
  icon: "book" | "truck" | "code" | "keyboard" | "globe";
  /** Keys of `tech`, used to draw the project map */
  tech: string[];
};

export const projects: Project[] = [
  {
    slug: "abjad",
    name: "Abjad",
    tag: "Own project",
    status: "In progress",
    summary: "Arabic and Quran learning platform for children.",
    description:
      "Seven educational letter games, printable handwriting worksheets, a Quran reader with verse-by-verse recitation sync and a memorization tracker, plus a teacher studio for recording pronunciations in the browser. The interface works in Arabic (right-to-left), Norwegian and English.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "PostgreSQL"],
    icon: "book",
    tech: ["react", "typescript", "vite", "tailwind", "postgres"],
  },
  {
    slug: "logistics-api",
    name: "Logistics API",
    tag: "Parcel delivery · Backend",
    summary: "Backend for a parcel delivery company.",
    description:
      "REST API for orders, routes, drivers, dealers and live package tracking, built with CQRS and event sourcing, JWT authentication and Redis. Comes with a WPF admin application with tests and a public website.",
    stack: [".NET 8", "ASP.NET Core", "CQRS", "Event sourcing", "Redis", "WPF", "Next.js"],
    icon: "truck",
    tech: ["dotnet", "aspnet", "cqrs", "redis", "wpf", "nextjs"],
  },
  {
    slug: "delivery-platform",
    name: "Delivery Platform",
    tag: "Delivery management · Full stack",
    summary: "Browser-based delivery management, no apps to install.",
    description:
      "Admin and warehouse pages for staff, a driver view for phones and a private tracking link for every customer. Runs as a WordPress plugin or standalone on any PHP host, with database migrations that apply themselves safely.",
    stack: ["PHP 8", "MySQL", "WordPress", "Docker"],
    icon: "code",
    tech: ["php", "wordpress", "mysql", "docker"],
  },
  {
    slug: "bayboard",
    name: "BayBoard",
    tag: "Own project · Hardware",
    status: "In progress",
    summary: "A split smart keyboard, designed and printed from scratch.",
    description:
      "58 hot-swap keys with ceramic keycaps and per-key RGB, a trackball, scroll wheel and knob, two displays, NFC and a built-in power bank. Configurable on the keyboard itself, no computer needed.",
    stack: ["ESP32-S3 / C6", "OpenSCAD", "3D printing"],
    icon: "keyboard",
    tech: ["esp32", "openscad", "printing"],
  },
  {
    slug: "community-website",
    name: "Community Website",
    tag: "Website · Frontend",
    summary: "Website for a local mosque.",
    description: "Information pages and daily prayer times for the community.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    icon: "globe",
    tech: ["nextjs", "typescript", "tailwind"],
  },
];

export const clientWork = [
  {
    name: "Internal CRM",
    client: "coretrek.no",
    url: "https://www.coretrek.no",
    summary: "Enhanced CRM with advanced features.",
    description:
      "Enhanced and extended an existing intranet CRM: searching, sorting and integrations with third parties (Visma and Moment).",
  },
  {
    name: "Member card",
    client: "hageselskapet.no",
    url: "https://www.hageselskapet.no",
    summary: "Member card generated as an image.",
    description: "A feature that generates a member card as an image from the member's information.",
  },
  {
    name: "Third-party integrations",
    client: "nsm.no",
    url: "https://www.nsm.no",
    summary: "Service integrations.",
    description: "Integration with the Webcruiter service to display job vacancies.",
  },
  {
    name: "New features",
    client: "basto-fosen.no",
    url: "https://basto-fosen.no/",
    summary: "Ferry route status tools.",
    description: "New intranet and website features to easily mark ferry routes as in or out of service.",
  },
  {
    name: "Accessibility improvements",
    client: "atb.no",
    url: "https://www.atb.no/",
    summary: "Intranet and website accessibility.",
    description: "Fixed accessibility problems by following WCAG guidelines and reworking several forms.",
  },
];

export const timeline = [
  {
    kind: "work" as const,
    title: "Freelance Full-Stack Developer",
    org: "Self-employed",
    period: "2024 – Present",
    text: "Designing, building and running complete products end to end: requirements, architecture, development, testing, deployment and maintenance. Recent work includes a .NET 8 logistics backend with CQRS and event sourcing, a PHP delivery management platform that runs as a WordPress plugin or standalone, and a multilingual React/TypeScript learning platform with right-to-left support. I hold my own work to team standards: version control, CI, automated tests and clear documentation.",
  },
  {
    kind: "work" as const,
    title: "Web Developer",
    org: "CoreTrek AS",
    period: "Feb 2023 – Feb 2024",
    text: "Web developer with on-the-job training, working mainly in the CorePublish framework on client projects, integrations and support tasks.",
  },
  {
    kind: "education" as const,
    title: "Design and Front-End Development",
    org: "Podium AS",
    text: "Three-month course in UI/UX design and front-end development with React, Vite and TypeScript.",
  },
  {
    kind: "education" as const,
    title: "Full Stack Development Program",
    org: "GET Academy",
    text: "Intensive full stack program: JavaScript, React, C#, REST APIs and SQL, built through hands-on team projects.",
  },
  {
    kind: "education" as const,
    title: "Norwegian Language and University Admission",
    org: "Nordkjosbotn High School",
    text: "Norwegian language and social studies, followed by the university admission program in mathematics, sciences and academic Norwegian.",
  },
  {
    kind: "education" as const,
    title: "Electronics Studies",
    org: "High School of Damascus, Syria",
    text: "Engineering assistant program in electronics, with in-depth courses in circuit theory, digital electronics, physics, computer science and programming. It gave me a strong foundation in logical thinking, problem-solving and understanding complex systems, which I still use every day in software development and in hardware projects like BayBoard.",
  },
];

export const services = {
  intro:
    "I build and look after web software for companies, organisations and communities. You get one developer who covers the whole stack, writes things down, and stays around after launch.",
  items: [
    {
      title: "Web Applications",
      icon: "desktop",
      text: "Fast, responsive web apps and dashboards in React, Next.js and TypeScript, from the first sketch to a product your users rely on every day.",
    },
    {
      title: "APIs and Back-End",
      icon: "network",
      text: "Secure, well-structured APIs in .NET and PHP, with authentication, solid data models and an architecture that can grow with your business.",
    },
    {
      title: "WordPress and PHP Platforms",
      icon: "plug",
      text: "Custom WordPress plugins and PHP platforms that do more than a theme can, without forcing you to move hosting or rebuild your site.",
    },
    {
      title: "Multilingual and Accessible",
      icon: "languages",
      text: "Interfaces in several languages, including right-to-left Arabic, built to WCAG accessibility guidelines so everyone can use them.",
    },
    {
      title: "Integrations",
      icon: "link",
      text: "Connecting your systems with the services you already use, such as accounting and recruiting platforms, so data flows without manual work.",
    },
    {
      title: "Maintenance and Support",
      icon: "wrench",
      text: "Updates, bug fixes, performance work and new features for existing sites and systems, with clear communication and documentation along the way.",
    },
  ],
};

export const contact = {
  heading: "I'd love to hear from you.",
  text: "Planning a new product, need help with an existing system, or looking for a developer to join your team? Send me a short email about what you're building, where you are now and your timeline, and I'll get back to you with how I can help.",
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];
