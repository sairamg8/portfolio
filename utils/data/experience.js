// Newest first. Source of truth: the résumé.
export const experiences = [
  {
    id: 1,
    title: "WoW Software Engineer (Ways of Working)",
    company: "NatWest Group",
    location: "Bangalore, India",
    duration: "Nov 2025 – Present",
    projects: [
      {
        name: "Bulk Payments – Salary Payments for Businesses",
        bullets: [
          "Built a bulk salary payments feature from scratch with fellow engineers, now live in the UK with analytics showing adoption.",
          "Replaced one long download of up to 25,000 records with up to 125 parallel API calls of 200 records each, so the first records appear almost instantly.",
          "Protected salary payments from incomplete data by retrying failed calls up to 3 times with Axios interceptors, then blocking the list with a clear error.",
          "Built the Payee List with expandable details, search, sort, and separate error and warning tabs.",
          "Virtualized lists of 3,000 to 25,000 payment records with NatWest's in-house component library and carried state securely between routes throughout the payment journey.",
        ],
      },
      {
        name: "Make a Payment",
        bullets: [
          "Reduced form errors by adding real-time field validation and micro-transitions.",
          "Built keyboard-friendly WCAG 2.1 components and tested the site with the NVDA screen reader.",
        ],
      },
    ],
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Axios",
      "List Virtualization",
      "Accessibility (WCAG 2.1, NVDA)",
      "CI/CD",
    ],
  },
  {
    id: 2,
    title: "Software Engineer",
    company: "LTIMindtree",
    location: "Bangalore, India",
    duration: "Sep 2024 – Nov 2025",
    projects: [
      {
        name: "RFP Internal AI Tool – Philips Healthcare",
        bullets: [
          "Led the architecture and end-to-end build of an AI-powered RFP platform that helps Philips healthcare teams respond faster with reusable content and smart suggestions.",
          "Fixed slow production loads in the RFP tool with code splitting, Suspense, and lazy-loaded old and new UI themes, bringing LCP under 1 second.",
          "Raised perceived responsiveness by 70% through memoization, API batching, and caching.",
          "Created drag-and-drop editing for deeply nested document sections (Dnd Kit) and virtualized audit trails of 10,000+ rows (TanStack Virtual).",
          "Cut deployment time by 20% with CI/CD pipelines and mentored two junior developers.",
        ],
      },
      {
        name: "Contentful Experience Website – Philips Healthcare CMS",
        bullets: [
          "Led the frontend revamp of Philips' customer-facing healthcare site in Next.js 14 and Contentful, making pages load 40% faster and improving Core Web Vitals.",
        ],
      },
    ],
    tech: [
      "React 18",
      "Next.js 14",
      "TypeScript",
      "Filament",
      "Context API",
      "React Hook Form",
      "Yup",
      "Redux Toolkit",
      "Contentful",
      "GitHub CI/CD",
    ],
  },
  {
    id: 3,
    title: "Software Engineer",
    company: "Crossdev Technologies",
    location: "Bangalore, India",
    duration: "Jun 2023 – Aug 2024",
    projects: [
      {
        name: "Paywize – B2B Payment Ecosystem",
        bullets: [
          "Architected a B2B payment platform for merchants and distributors, covering UPI QR, Virtual Accounts, and Wallet transfers, secured with JWT and role-based access control.",
          "Kept response times under 500ms for 1,000+ concurrent users by optimizing APIs and schemas.",
        ],
      },
      {
        name: "FinEase – Stock Market Trading Platform",
        bullets: [
          "Built a server-rendered brokerage interface in Next.js, with real-time Chart.js charts that stay responsive under high-frequency stock updates.",
        ],
      },
    ],
    tech: [
      "React 18",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Redux Toolkit",
      "Material UI",
      "Chart.js",
      "Sass",
    ],
  },
  {
    id: 4,
    title: "System Engineer",
    company: "Tata Consultancy Services",
    location: "Bangalore, India",
    duration: "Feb 2023 – Jun 2023",
    summary:
      "Cut initial load time by 25% while modernizing Ingram Micro's B2B e-commerce frontend in React.",
    tech: ["React"],
  },
  {
    id: 5,
    title: "Junior Software Engineer",
    company: "Indegene Pvt Ltd",
    location: "Bangalore, India",
    duration: "Oct 2020 – Feb 2023",
    summary:
      "Built healthcare web apps, microsites, and email templates for Pfizer with React and Veeva Vault.",
    tech: ["React", "Veeva Vault"],
  },
  {
    id: 6,
    title: "Web Developer",
    company: "DigitalKnock India Pvt Ltd",
    location: "Bangalore, India",
    duration: "Jan 2019 – Oct 2020",
    summary:
      "Delivered 20+ responsive client websites, including CMS-backed web apps with PHP and MySQL.",
    tech: ["PHP", "MySQL"],
  },
];
