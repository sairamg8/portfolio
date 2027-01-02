// Source of truth: the résumé. All featured entries are rendered in this order.
// code/demo: public links only. Client projects leave them empty.
export const projectsData = [
  {
    id: 1,
    name: "ClearCV – Open-Source Résumé Builder",
    description:
      "Built a browser-based résumé builder by directing AI coding agents (Claude Code), with PDF and Word export, cloud sync, and a job tracker. Protected quality by requiring a failing test before every bug fix, backed by 6,000+ automated tests.",
    tools: ["React 19", "Vite", "Tailwind CSS", "Firebase", "GitHub Actions"],
    role: "Creator & Maintainer",
    code: "https://github.com/sairamg8/clearcv",
    demo: "",
  },
  {
    id: 2,
    name: "Bulk Salary Payments – NatWest Group",
    description:
      "Built a bulk salary payments feature for UK businesses from scratch with fellow engineers, replacing a single 25,000-record download with up to 125 parallel API calls of 200 records each, retrying failed calls up to 3 times via Axios interceptors before fail-closed error blocking, virtualizing 3,000–25,000 Payee List rows with search, sort, expandable details, and error/warning tabs, and delivering WCAG 2.1 / NVDA-tested Make a Payment flows.",
    tools: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Axios",
      "List Virtualization",
      "Accessibility (WCAG 2.1, NVDA)",
      "CI/CD",
    ],
    role: "WoW Software Engineer",
    code: "",
    demo: "",
  },
  {
    id: 3,
    name: "RFP Internal AI Tool – Philips Healthcare",
    description:
      "Led the architecture and end-to-end build of an AI-powered RFP platform that helps Philips healthcare teams respond faster with reusable content and smart suggestions. Brought LCP under 1 second with code splitting, Suspense, and lazy-loaded old and new UI themes; raised perceived responsiveness by 70% via memoization, API batching, and caching; created drag-and-drop editing for deeply nested sections (Dnd Kit) and 10,000+ row virtualized audit trails (TanStack Virtual); cut deployment time by 20% and mentored two junior developers.",
    tools: [
      "React 18",
      "TypeScript",
      "Filament",
      "Context API",
      "React Hook Form",
      "Yup",
      "Redux Toolkit",
      "Dnd Kit",
      "TanStack Virtual",
      "GitHub CI/CD",
    ],
    role: "Lead Developer",
    code: "",
    demo: "",
  },
  {
    id: 4,
    name: "Contentful Experience Website – Philips Healthcare",
    description:
      "Led the frontend revamp of Philips' customer-facing healthcare site in Next.js 14 and Contentful CMS, making pages load 40% faster and improving Core Web Vitals.",
    tools: ["Next.js 14", "React 18", "TypeScript", "Contentful CMS", "Vanilla Extract"],
    role: "Lead Developer",
    code: "",
    demo: "",
  },
  {
    id: 5,
    name: "Paywize – B2B Payment Ecosystem",
    description:
      "Architected a B2B payment platform for merchants and distributors covering UPI QR, Virtual Accounts, and Wallet transfers, secured with JWT and role-based access control. Kept response times under 500ms for 1,000+ concurrent users by optimizing APIs and schemas.",
    tools: [
      "React 18",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Redux Toolkit",
      "Material UI",
    ],
    role: "Software Engineer",
    code: "",
    demo: "",
  },
  {
    id: 6,
    name: "FinEase – Stock Market Trading Platform",
    description:
      "Built a server-rendered brokerage interface in Next.js with real-time Chart.js charts that stay responsive under high-frequency stock updates.",
    tools: ["Next.js", "React 18", "TypeScript", "Material UI", "Chart.js", "Sass", "Redux Toolkit"],
    role: "Software Engineer",
    code: "",
    demo: "",
  },
];
