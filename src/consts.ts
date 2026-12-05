// Central place to edit site-wide content. Update this file rather than
// hunting through components for copy changes.

export const SITE = {
  title: "Andalib Ansari - Data Platform & AI Engineering",
  description:
    "Data platform design, Airflow, custom data quality servers, warehouse modeling, and AI apps with n8n and LangChain.",
  url: "https://andalibansari.com",
};

export const NAV_LINKS = [
  { href: "#expertise", label: "expertise" },
  { href: "#services", label: "services" },
  { href: "#teaching", label: "teaching" },
  { href: "#work", label: "work" },
  { href: "#experience", label: "experience" },
  { href: "#contact", label: "contact" },
];

export const SOCIALS = {
  linkedin: "https://www.linkedin.com/in/andalibansari/",
  github: "https://github.com/", // TODO: replace with your real GitHub URL
  email: "hello@andalibansari.com",
  // TODO: replace with your real Calendly/Cal.com booking link
  calendly: "https://calendly.com/YOUR-USERNAME",
};

// Path to your CV in /public — export your CV as PDF and drop it there
// with this exact filename, or change the path here to match.
export const CV_PATH = "/Andalib_Ansari_CV.pdf";

// Real stats pulled from your Udemy instructor profile and course page.
// Update these numbers periodically as ratings/students grow.
export const UDEMY = {
  instructorUrl: "https://www.udemy.com/user/andalib-ansari/", // TODO: confirm this is your real instructor URL
  instructorRating: "4.4",
  reviews: "2,095",
  students: "29000+",
  courseCount: "2",
  course: {
    title: "AWS Data Engineering Bootcamp: PySpark, Airflow, Athena & S3",
    tagline: "Build a production data platform end to end: ETL pipelines, data modeling with star schema &amp; SCD2, EMR and data quality",
    url: "https://www.udemy.com/course/data-engineering-bootcamp-series-1/?couponCode=DEAI2026", // TODO: replace with the real course URL
    rating: "4.7",
    ratingsCount: "38 ratings",
    hours: "10 total hours",
    lectures: "57 lectures",
    level: "All Levels",
  },
};

export const METRICS = [
  { value: "12+", label: "years in data & AI engineering" },
  { value: "60%", label: "infrastructure cost reduction delivered" },
  { value: "1500+", label: "automated data-quality checks / day" },
  { value: "45%", label: "query cost savings delivered" },
];


export const EXPERTISE = [
  {
    icon: "platform",
    color: "teal",
    title: "End-to-End Data Platform Design",
    description:
      "Architecting the full path from raw ingestion to governed, trusted data - data lake, warehouse, catalog, and lineage as one coherent platform, not disconnected tools.",
    tags: ["AWS S3", "Data Lake", "Data Catalog", "Data Lineage"],
  },
  {
    icon: "airflow",
    color: "amber",
    title: "Airflow Platform Setup",
    description:
      "Standing up production-grade Airflow - custom operators and plugins, DAG authoring standards, code-review conventions, and on-call runbooks that scale as teams grow.",
    tags: ["Apache Airflow", "Custom Operators", "DAG Standards", "PagerDuty SOPs"],
  },
  {
    icon: "shield",
    color: "teal",
    title: "Custom Data Quality Server",
    description:
      "Building in-house data quality services from scratch - automated checks that catch schema drift, null violations, and SLA breaches before they hit downstream consumers.",
    tags: ["Flask API","React UI", "1500+ checks/day", "SLA/SLO", "Observability"],
  },
  {
    icon: "schema",
    color: "amber",
    title: "Data Warehouse Modeling",
    description:
      "Designing dimensional models and star schemas built for fast, trustworthy BI — the layer between raw pipelines and the dashboards people actually make decisions from.",
    tags: ["Redshift", "Snowflake", "Databricks", "BigQuery", "Data Modeling", "SQL"],
  },
  {
    icon: "agent",
    color: "violet",
    title: "AI Apps on Warehouse & Event Data",
    description:
      "Building agentic AI applications with n8n and LangChain directly on top of warehouse and event-stream data - RAG assistants, natural-language query agents, and automation workflows.",
    tags: ["n8n", "LangChain", "RAG", "Event Data", "Data Warehouse"],
  },
  {
    icon: "migration",
    color: "amber",
    title: "Data Warehouse Migration",
    description:
      "Moving traditional, on-prem data warehouses to modern cloud platforms - replatforming schemas, pipelines, and workloads with minimal downtime and validated parity.",
    tags: ["Redshift", "Snowflake", "Databricks", "BigQuery"],
  },
  {
    icon: "analytics",
    color: "teal",
    title: "Data Analytics",
    description:
      "Turning warehouse and event data into dashboards, metrics layers, and ad-hoc analysis that actually drive decisions - not just reports nobody opens.",
    tags: ["SQL", "Metrics Layer", "BI Dashboards", "Python"],
  },
  {
    icon: "coaching",
    color: "teal",
    title: "1:1 / Group Data & AI Engineering Coaching",
    description:
      "Mentoring engineers and small teams on data platform fundamentals and applied AI - architecture reviews, career guidance, and hands-on pairing, one-on-one or in groups.",
    tags: ["Mentoring", "Architecture Reviews", "Career Guidance", "Team Training"],
  },
  {
    icon: "audit",
    color: "violet",
    title: "Digital Presence Audit",
    description:
  "AI-analysed monthly audits that show local businesses how they look on Google, social and AI search, how they compare with competitors, and exactly what to fix first. Each report is tailored to the business.",
    tags: ["AI Search Visibility", "Review Sentiment Analysis", "Competitor Benchmarking", "Website × GBP Checks", "Social Analytics", "AI-Written Insights", "Automated Reporting"],
  },
];

export const PROCESS = [
  {
    num: "01 / Discover",
    title: "Scope the work",
    description:
      "A short call to understand your data platform, pipelines, or digital presence — and agree what a successful engagement looks like.",
  },
  {
    num: "02 / Deliver",
    title: "Build or report",
    description:
      "Hands-on delivery — platform architecture, Airflow setup, a data quality server, warehouse migration, an AI agent, or your first Digital Presence Audit report.",
  },
  {
    num: "03 / Handover",
    title: "Support & next steps",
    description:
      "Documentation and runbooks for technical builds, or a walkthrough of your action plan for audit clients — plus a short support window either way.",
  },
];

export const SERVICES = [
  {
    title: "Data & AI Consulting",
    description:
      "Architecture reviews and hands-on build support across any of my core areas of expertise — scoped as a fixed project or ongoing advisory.",
    cta: "Discuss a project →",
    link: "#contact",
  },
  {
    title: "Data Engineering Build",
    description:
      "End-to-end delivery: pipelines, Airflow platform, data quality server, or warehouse migration — scoped and shipped.",
    cta: "Scope a build →",
    link: "#contact",
  },
    {
    title: "Digital Presence Audit",
    description:
      "A monthly report that finds the fixable gaps in your Google listing, reviews, and social media - ranked by what they're costing you in lost patients, with a clear action list to close them.",
    cta: "Request an audit →",
    link: "/digital-presence-audit.html",
  },
];

export const WRITING = [
  {
    title: "Your AI Is Only as Good as Your Data Pipeline: Why Data Engineering Comes First",
    description:
      "Most AI failures are data failures in disguise. The data engineering basics that decide whether your AI system survives production.",
    date: "2 Dec 2026",
    link: "https://andalibansari.substack.com/p/your-ai-is-only-as-good-as-your-data",
    tags: ["Data Engineering", "AI in Production", "Data Quality"],
    isNew: true,
  },
];

export const SUBSTACK_URL = "https://andalibansari.substack.com";

export const SELECTED_WORK = [
  {
    domain: "Global gaming platform",
    title: "Enterprise data lake consolidation",
    description:
      "Unified BI, AI, and operational workloads onto a single governed AWS data lake, cutting infrastructure costs 60%.",
  },
  {
    domain: "Global gaming platform",
    title: "In-house data quality server",
    description:
      "Built a Flask-based data quality platform running 1500+ automated checks a day across ingestion and transformation layers.",
  },
  {
    domain: "Global gaming platform",
    title: "Agentic BI assistant",
    description:
      "Built a production RAG assistant that lets analysts ask the warehouse questions in plain English - orchestrated with n8n, reasoning handled by LangChain, semantic search backed by a vector database.",
  },
  {
    domain: "Ride-hailing super-app",
    title: "Centralised warehouse & Airflow platform",
    description:
      "Built the data warehouse powering executive dashboards, plus an Airflow DAG generator framework to automate pipeline creation.",
  },
];

export const EXPERIENCE = [
  {
    date: "JUL 2023 — PRESENT · AUSTRALIA",
    role: "Senior Data Architect, Data & AI Engineering",
    org: "Microgaming Asia",
    description: "Leading data engineering team and own the data platform end to end. Architected an enterprise AWS data lake that cut infrastructure costs by 60%, built a data quality platform running 1,500+ automated checks a day, and shipped production AI agents (a data analyst agent and a RAG-based BI assistant) that let business users query the warehouse in plain English."
  },
  {
    date: "DEC 2019 — JUN 2023 · SINGAPORE",
    role: "Data Architect, Data & AI Engineering",
    org: "Microgaming Asia",
    description: "Moved the on-premises financial data warehouse to Amazon Redshift and scaled the Airflow platform to [number] pipelines across the business. Cut query costs by 45% through partitioning, query tuning, workload management, and trained 15+ engineers on the platform and its practices."
  },
  {
    date: "AUG 2017 — NOV 2019 · SINGAPORE",
    role: "Data Engineer",
    org: "Grab",
    description:"Built the centralised data warehouse behind Grab's C-suite dashboards for rides, payments, food and delivery. Created an Airflow DAG-generator framework that let teams ship new pipelines from configuration instead of code."
  },
  {
    date: "JAN 2015 — JUL 2017 · INDIA",
    role: "Data Engineer",
    org: "WebEngage",
    description:
      "Built the company's Data Warehouse from scratch on Amazon Redshift, maintaining 99.9% uptime across ETL, warehouse, and BI layers.",
  },
  {
    date: "JAN 2014 — DEC 2014 · INDIA",
    role: "Data Analyst",
    org: "Freestone Infotech",
    description:
      "Designed ETL pipelines on EMR, Hadoop and Hive that turned raw telecom datasets into credit-scoring metrics.",
  },
];

export const CONTACT_OPTIONS = [
  "End-to-End Data Platform Design",
  "Airflow Platform Setup",
  "Custom Data Quality Server",
  "Data Warehouse Modeling",
  "AI Engineering",
  "Digital Presence Audit",
  "Something else",
];
