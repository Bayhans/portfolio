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
    "Freelance full-stack developer building web apps, APIs, WordPress platforms and restaurant websites with React, Next.js, TypeScript, .NET and PHP.",
  shareDescription:
    "Web apps, APIs and WordPress platforms with React, TypeScript, .NET and PHP, built end to end and looked after after launch.",
};

export const heroRoles = [
  "Full-Stack Developer",
  "React & TypeScript",
  ".NET & PHP back ends",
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
    items: ["React", "Next.js", "Vite", "Tailwind CSS", "SASS", "HTMX", "Twig"],
  },
  {
    label: "Back-End",
    items: [".NET 8 / ASP.NET Core", "REST APIs", "CQRS & event sourcing", "JWT auth", "Node.js", "WPF", "WordPress", "CorePublish"],
  },
  { label: "Data", items: ["PostgreSQL", "MySQL", "SQL Server", "Redis", "Firestore"] },
  { label: "Tools & DevOps", items: ["Git", "GitHub", "GitLab", "GitHub Actions", "Docker", "Postman", "Figma"] },
  { label: "Hardware", items: ["ESP32-S3", "ESP32-C6", "STM32", "ESP-IDF / FreeRTOS", "NFC", "OpenSCAD", "3D printing"] },
];

// Strengths shown next to the photo, each backed by the projects that prove it (slugs from `projects`)
export const strengths: { title: string; icon: "frontend" | "backend" | "shipping"; text: string; proof: string[] }[] = [
  {
    title: "Front-end",
    icon: "frontend",
    text: "Fast, accessible interfaces in React, Next.js and TypeScript, styled with Tailwind CSS.",
    proof: ["abjad", "restaurants"],
  },
  {
    title: "Back-end",
    icon: "backend",
    text: "APIs and business logic in .NET and PHP, with CQRS, event sourcing, JWT authentication and Redis.",
    proof: ["logistics"],
  },
  {
    title: "Shipping",
    icon: "shipping",
    text: "From first requirements to production: Git, CI with GitHub Actions, Docker, automated tests and clear documentation.",
    proof: ["logistics", "abjad"],
  },
];

// Technologies shown in the project map, grouped by category
export type TechCategory = "frontend" | "backend" | "data" | "tools";

export const techCategories: Record<TechCategory, string> = {
  frontend: "Front-end",
  backend: "Back-end",
  data: "Data",
  tools: "Hardware & tools",
};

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
  stm32: { label: "STM32", category: "tools" },
  espidf: { label: "ESP-IDF / FreeRTOS", category: "tools" },
  nfc: { label: "NFC", category: "tools" },
  corepublish: { label: "CorePublish", category: "backend" },
  twig: { label: "Twig", category: "frontend" },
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
  icon: "book" | "truck" | "keyboard" | "pizza";
  /** Public link to the live site, if there is one */
  url?: string;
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
      "Seven educational letter games, printable handwriting worksheets, a Quran reader with verse-by-verse recitation sync and a memorization tracker, plus a teacher studio for recording pronunciations in the browser.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "PostgreSQL"],
    icon: "book",
    tech: ["react", "typescript", "vite", "tailwind", "postgres"],
  },
  {
    slug: "bayboard",
    name: "BayBoard",
    tag: "Own project · Hardware",
    status: "In progress",
    summary: "A split smart keyboard, designed and printed from scratch.",
    description:
      "58 hot-swap keys with ceramic keycaps and per-key RGB, a trackball, scroll wheel and a haptic knob, two displays, NFC and a built-in power bank. Each half runs its own controller (ESP32-S3 and ESP32-C6), with an STM32 driving the knob experiments. Configurable on the keyboard itself, no computer needed.",
    stack: ["ESP32-S3", "ESP32-C6", "STM32", "ESP-IDF · C/C++ · FreeRTOS", "NFC", "OpenSCAD", "3D printing"],
    icon: "keyboard",
    tech: ["esp32", "stm32", "espidf", "nfc", "openscad", "printing"],
  },
  {
    slug: "logistics",
    name: "Logistics",
    tag: "Parcel delivery · Full stack",
    summary: "A complete delivery and logistics system for a parcel delivery company.",
    description:
      "A .NET 8 REST API for orders, routes, drivers, dealers and live package tracking, built with CQRS and event sourcing, JWT authentication and Redis, with a WPF admin application and a public website. Alongside it, a browser-based delivery management platform in PHP: admin and warehouse pages for staff, a driver view for phones and a private tracking link for every customer. It runs as a WordPress plugin or standalone on any PHP host, with database migrations that apply themselves safely.",
    stack: [".NET 8", "ASP.NET Core", "CQRS", "Event sourcing", "Redis", "WPF", "Next.js", "PHP 8", "MySQL", "WordPress", "Docker"],
    icon: "truck",
    tech: ["dotnet", "aspnet", "cqrs", "redis", "wpf", "nextjs", "php", "wordpress", "mysql", "docker"],
  },
  {
    slug: "restaurants",
    name: "Restaurants",
    tag: "Restaurant websites · Frontend",
    summary: "Websites for local restaurants.",
    description:
      "Fast, mobile-friendly websites that put the menu first: every dish with sizes, prices and allergen labels, photo carousels, easy contact and simple navigation on any phone. The live example is a pizza restaurant with more than 80 dishes in 10 categories.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Headless UI"],
    icon: "pizza",
    url: "https://komplettpizza.vercel.app/",
    tech: ["nextjs", "react", "typescript", "tailwind"],
  },
];


/** My time at CoreTrek, shown on the project map with the client projects below */
export const coretrek = {
  slug: "coretrek",
  name: "CoreTrek",
  tech: ["corepublish", "php", "twig"],
};

export const clientWork: {
  slug: string;
  icon: "users" | "card" | "plug" | "ship" | "eye";
  name: string;
  client: string;
  url: string;
  summary: string;
  description: string;
}[] = [
  {
    slug: "crm",
    icon: "users",
    name: "Internal CRM",
    client: "coretrek.no",
    url: "https://www.coretrek.no",
    summary: "Enhanced CRM with advanced features.",
    description:
      "Enhanced and extended an existing intranet CRM: searching, sorting and integrations with third parties (Visma and Moment).",
  },
  {
    slug: "member-card",
    icon: "card",
    name: "Member card",
    client: "hageselskapet.no",
    url: "https://www.hageselskapet.no",
    summary: "Member card generated as an image.",
    description: "A feature that generates a member card as an image from the member's information.",
  },
  {
    slug: "integrations",
    icon: "plug",
    name: "Third-party integrations",
    client: "nsm.no",
    url: "https://www.nsm.no",
    summary: "Service integrations.",
    description: "Integration with the Webcruiter service to display job vacancies.",
  },
  {
    slug: "ferry-routes",
    icon: "ship",
    name: "New features",
    client: "basto-fosen.no",
    url: "https://basto-fosen.no/",
    summary: "Ferry route status tools.",
    description: "New intranet and website features to easily mark ferry routes as in or out of service.",
  },
  {
    slug: "accessibility",
    icon: "eye",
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
    text: "Designing, building and running complete products end to end: requirements, architecture, development, testing, deployment and maintenance. Recent work includes a complete logistics system for a parcel delivery company, with a .NET 8 backend built on CQRS and event sourcing and a PHP delivery platform that runs as a WordPress plugin or standalone, plus a React/TypeScript learning platform for children and restaurant websites in Next.js. I hold my own work to team standards: version control, CI, automated tests and clear documentation.",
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
      title: "Accessible Interfaces",
      icon: "access",
      text: "Interfaces built to WCAG accessibility guidelines, with keyboard support, clear contrast and forms that work for everyone.",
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

/** A section for restaurant owners who want a website */
export const restaurantOffer = {
  eyebrow: "For restaurants",
  title: "Own a restaurant? Let's put your menu online.",
  intro:
    "Most guests look you up on their phone before they come. I build restaurant websites that make that first look count, and I handle everything from design to going live.",
  points: [
    { icon: "menu", title: "Menu first", text: "Every dish with sizes, prices and allergen labels, easy to read on any screen." },
    { icon: "phone", title: "Made for phones", text: "Built for the phone first, where most of your guests will see it." },
    { icon: "map", title: "Easy to find and reach", text: "Opening hours, address, map and one-tap buttons to call or send a message." },
    { icon: "search", title: "Found on Google", text: "Fast pages with the right titles, descriptions and business details." },
    { icon: "palette", title: "Your own look", text: "Designed around your restaurant: your colours, your photos, not a template." },
    { icon: "refresh", title: "Kept up to date", text: "New dish or new price? Send me a message and it's updated." },
  ],
  cta: "Get a website for your restaurant",
  mailSubject: "Website for my restaurant",
  mailBody: "Hi Bayan,\n\nRestaurant name:\nWhere it is:\nDo you have a website today?:\nWhat would you like on the new site?:\n",
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

/** Short interface text: headings, buttons and labels */
export const ui = {
  skipToContent: "Skip to content",
  heroBadge: "Open to freelance projects",
  heroHello: "Hi, I'm",
  heroTaglineEnd: "From the database and API to the interface people use every day.",
  heroSeeWork: "See my work",
  heroContact: "Get in touch",
  scrollToAbout: "Scroll to About",
  aboutEyebrow: "About",
  aboutTitle: "Let me introduce myself.",
  portraitOf: "Portrait of",
  seeItIn: "See it in",
  projectsEyebrow: "Projects",
  projectsTitle: "What I'm building, and what I've built.",
  projectsIntro:
    "Most of my current work lives in private repositories. Here's how it fits together, and what each project covers.",
  liveExample: "See a live example",
  clientWorkTitle: "Client work",
  clientWorkText: "Projects delivered for clients as a web developer at CoreTrek.",
  screenshotAlt: {
    abjad: "Abjad, a platform for learning Arabic and the Quran, on a computer and on a phone",
    restaurants: "A restaurant website I built, on a computer and on a phone",
  } as Record<string, string>,
  mapLabel: "Map of my projects, my client work at CoreTrek and the technologies behind them",
  mapHintWide: "Hover to trace a project, drag the points around, click to open",
  mapHintTall: "Tap a point to see its name, tap again to open it. Drag the points around.",
  mapClientWork: "Client work at CoreTrek",
  showDetails: "show details",
  experienceEyebrow: "Experience & education",
  experienceTitle: "More of my credentials.",
  servicesEyebrow: "Services",
  servicesTitle: "What can I do for you?",
  contactEyebrow: "Contact",
  emailMe: "Email me",
  copyEmail: "Copy email address",
  emailCopied: "Email address copied",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  mainNav: "Main",
  toLight: "Switch to light theme",
  toDark: "Switch to dark theme",
  /** The language switch shows the other language */
  otherLang: { code: "NO", label: "Les på norsk", hreflang: "nb" },
};

/** Everything above, as one bundle; the Norwegian version (content.no.ts) has the same shape */
export const en = {
  lang: "en" as "en" | "no",
  site,
  heroRoles,
  heroTagline,
  about,
  skillGroups,
  strengths,
  techCategories,
  tech,
  projects,
  coretrek,
  clientWork,
  timeline,
  services,
  contact,
  restaurantOffer,
  navItems,
  ui,
};

export type Content = typeof en;
