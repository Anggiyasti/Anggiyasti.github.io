import type { Project, ResumeItem } from "./types/config";

export const identity = {
  name: "Anggiyasti Yaktining Putri",
  logo: "/logo.svg",
  email: "putrianggiyasti@gmail.com",
};
export const navBarLinks = [
  { title: "Home", url: "#home" },
  { title: "Projects", url: "#work" },
  { title: "Experience", url: "#experience" },
  { title: "About", url: "#about" },
];
export const socialLinks = [
  { title: "GitHub", url: "https://github.com/anggiyasti", icon: "mdi:github", external: true },
  { title: "LinkedIn", url: "https://linkedin.com/in/anggiyasti-putri", icon: "mdi:linkedin", external: true },
  { title: "Email", url: "mailto:putrianggiyasti@gmail.com", icon: "mdi:email" },
];
export const homePageContent = {
  seo: {
    title: `${identity.name} | Fullstack Development & Integrations`,
    description: `Web application development, backend systems, and API integrations by ${identity.name}. Explore projects, services, and engineering experience.`,
    image: "/logo.webp",
  },
};
export const projects: Project[] = [
  {
    title: "Andalin Shipping",
    category: "Logistics",
    description: "Freight forwarding platform for operations teams, customers, agents, and vendors to manage quotes, shipments, and shipment documents.",
    contribution: "Developed the Node.js APIs and Vue interfaces for freight quotes and shipment tracking.",
    contributionDetails: "Built workflows for shipment documents and customs. Connected logistics partners and integrated Xero for accounting.",
    technologies: ["Node.js", "Vue", "MySQL", "MongoDB"],
    role: "Senior Software Engineer",
    rolePeriod: "Jan 2018 – Feb 2025 at Andalin",
    caseStudy: {
      problem: "Freight operations teams, customers, agents, and vendors needed shared access to quotes, shipment status, and shipment documents.",
      result: "Freight teams could manage quotations, track shipments, and handle shipment documents in one platform. Accounting could use the Xero integration.",
      diagram: {
        title: "Freight operations",
        steps: ["Operations teams and customers", "Quotes, tracking, and shipment documents", "Logistics partners and Xero"],
        description: "The shipping platform connected freight workflows with logistics services and accounting.",
      },
    },
  },
  {
    title: "Syncargo",
    category: "SaaS · Logistics",
    description: "Cargo and documentation platform with separate workspaces for freight forwarders, their customers, and platform administrators.",
    contribution: "Built and maintained NestJS APIs for cargo operations and updated the Nuxt interface used by freight forwarders.",
    technologies: ["NestJS", "Nuxt.js", "MySQL", "MongoDB"],
    role: "Backend and frontend development",
  },
  {
    title: "E-Procurement System",
    category: "Procurement",
    description: "Enterprise e-procurement platform.",
    contribution: "Worked on the vendor bid submission flow in Tendering. Developed backend and frontend features for the Supply Chain Management (SCM) module.",
    contributionDetails: "Helped integrate the SCM module with the rest of the e-procurement platform.",
    technologies: ["Laravel", "React", "PostgreSQL"],
    role: "SCM and Tendering development",
    caseStudy: {
      problem: "Vendors needed a way to submit bids for tenders within the e-procurement platform.",
      result: "Vendors could submit their bids directly through the platform’s Tendering module.",
      diagram: {
        title: "Vendor bid submission",
        steps: ["Vendor", "Bid submission", "Tendering"],
        description: "Vendors submit bids through the Tendering module in the e-procurement platform.",
      },
    },
  },
  {
    title: "Payment Gateway Platform",
    category: "Payments",
    description: "QR payments, provider integrations, and a merchant dashboard with a REST API.",
    contribution: "Built and documented the REST API for third-party applications and integrated local payment providers.",
    contributionDetails: "Implemented dynamic QR generation and contributed to the merchant dashboard.",
    technologies: ["Laravel", "Node.js", "React", "MySQL"],
    role: "API and payment integration development",
    engagement: "Freelance",
    caseStudy: {
      problem: "Merchant applications needed a way to offer QR payments and connect with local payment providers.",
      result: "Third-party applications could integrate QR payments through a documented REST API, with a dashboard for merchants.",
      diagram: {
        title: "Payment integration",
        steps: ["Third-party applications", "REST API and QR payments", "Local payment providers"],
        description: "The API linked third-party applications to a gateway that generated QR codes and integrated local providers.",
      },
    },
  },
  {
    title: "Andalin Trade",
    category: "Trade · Procurement",
    description: "B2B platform for cross-border trade in Southeast Asia, with company verification, requests for quotation, and bidding.",
    contribution: "Developed and maintained REST APIs for supplier onboarding and procurement workflows.",
    technologies: ["NestJS", "Nuxt.js", "MySQL", "MongoDB"],
  },
  {
    title: "Andalin Vessel",
    category: "Logistics",
    description: "Platform for managing vessel voyage transactions, with separate applications for customers and internal operations teams and a live vessel map.",
    technologies: ["NestJS", "Nuxt.js"],
  },
  {
    title: "B2B Management System",
    category: "Business Operations",
    description: "Application for managing workflows with business partners.",
    technologies: [],
  },
  {
    title: "Gaming Top-up Platform",
    category: "E-commerce",
    description: "Online storefront for digital game top-ups, with a product catalog and order management.",
    contribution: "Built the product catalog and order management for game top-ups.",
    contributionDetails: "Integrated multiple payment gateways and automated fulfillment once payment was confirmed.",
    technologies: ["Laravel", "Node.js", "MySQL"],
    engagement: "Freelance",
  },
  {
    title: "Sibejoo",
    category: "Education",
    description: "Online learning with video modules and student progress tracking.",
    contribution: "Built video learning modules and added student progress tracking.",
    contributionDetails: "Worked with designers and educators on the learning interface and maintained video playback.",
    technologies: ["PHP", "CodeIgniter", "MySQL"],
    role: "Fullstack Developer",
    rolePeriod: "Nov 2016 – Aug 2017 at Sibejoo",
  },
  {
    title: "Digital Learning Media",
    category: "Education",
    description: "Video and PDF learning materials for Journal Academy and Neutron Yogyakarta.",
    contribution: "Implemented sign-in and content management. Built a responsive interface for accessing video lessons and PDFs.",
    technologies: ["PHP", "CodeIgniter", "MySQL"],
    role: "Fullstack Developer",
    rolePeriod: "Sep – Dec 2017 at PT Cipta Nur Buana",
  },
];
export const experience: ResumeItem[] = [
  {
    title: "Fullstack Developer",
    company: { name: "Independent Contractor", image: "", url: "" },
    date: "Mar 2025 – Present",
    desc: ["Building web applications from requirements and technical planning through development, deployment, and post-launch support.", "Working with Laravel, Node.js, React, REST APIs, and cloud infrastructure."],
  },
  {
    title: "Senior Software Engineer",
    company: { name: "Andalin", image: "", url: "https://andalin.com" },
    date: "Jan 2018 – Feb 2025",
    desc: [
      "Backend and fullstack development for Andalin Shipping, Andalin Trade, and Syncargo.",
      "Worked on shipment tracking, quotation management, document workflows, and third-party integrations.",
      "Collaborated with Product, Design, QA, and DevOps and deployed applications on AWS and DigitalOcean.",
    ],
  },
  {
    title: "Fullstack Developer",
    company: { name: "PT. Cipta Nur Buana", image: "", url: "" },
    date: "Sep 2017 – Dec 2017",
    desc: ["Developed digital learning media for Journal Academy and Neutron Yogyakarta using PHP, CodeIgniter, and MySQL."],
  },
  {
    title: "Fullstack Developer",
    company: { name: "Sibejoo", image: "", url: "" },
    date: "Nov 2016 – Aug 2017",
    desc: ["Built video learning modules and student progress tracking in collaboration with designers and educators."],
  },
];
