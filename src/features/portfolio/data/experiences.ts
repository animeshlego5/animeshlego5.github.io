import type { Experience } from "../types/experiences";

export const EXPERIENCES: Experience[] = [
  {
    id: "braind-ai",
    companyName: "Braind AI",
    companyLogo: "/braind-logo.svg",
    companyWebsite: "https://www.braind.io",
    positions: [
      {
        id: "braind-ai-engineer",
        title: "AI Engineer",
        employmentPeriod: {
          start: "09.2026",
        },
        employmentType: "Full-time",
        icon: "idea",
        description: `AI Engineer · Building Ivy and custom AI systems for client businesses

- Sole engineer on multiple client projects end to end, owning three live CRMs for insurance brokers and financial planners across frontend, backend, infrastructure, AI features and client check-ins.
- Built Ask Ivy, an AI assistant inside Ivy's CRMs that answers plain-English questions over live data, with streamed answers, chat history and user feedback, running on a read-only database role so it can never change a record.
- Built and ran the AI Briefing Engine for Braind's live AI event in Dublin: a mobile portal 50 business owners used at the same time, where an AI interview feeds an agent that researches and writes each guest's personalised AI Map. Load-tested, with a pre-built fallback for every guest, hosted on AWS.
- Shipped revenue-critical CRM features: insurance renewals workflows, payments via Stripe, direct debit and WhatsApp, generated client letters, and a Meta Conversions API integration so ads optimise for booked calls rather than form fills.
- Led the migration of client products off Supabase and n8n Cloud onto Braind's own AWS infrastructure for ~20 clients, writing the runbooks and running three production cutovers.
- Built a sales nurture engine in n8n connecting Salesforce, Outreach, GoToWebinar and Apollo, used across four live events, with automated lead routing, CRM write-back and weekly reporting.
- Built internal tools for the delivery team: a live project dashboard, a daily ticket digest in Slack across 29 projects, and Claude Code skills for handovers and product audits. ~590 commits and 171 PRs across 10 repos.`,
        skills: [
          "TypeScript",
          "React",
          "Python",
          "FastAPI",
          "PostgreSQL",
          "AWS",
          "Claude",
          "OpenAI API",
          "AI Agents",
          "n8n",
          "Salesforce",
          "Stripe",
          "Sentry",
          "Grafana",
          "Linear",
          "Notion",
        ],
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "cashkaro",
    companyName: "CashKaro",
    companyLogo: "/cashkaro-logo.png",
    companyWebsite: "https://cashkaro.com",
    positions: [
      {
        id: "cashkaro-ai-product-engineer-intern",
        title: "AI Product Engineer Intern",
        employmentPeriod: {
          start: "07.2026",
          end: "09.2026",
        },
        employmentType: "Internship",
        icon: "code",
        description: `AI Product Engineer Intern · Gurugram, India

- Built a credit-card recommendation API combining user-provided data, inferred attributes, and bank eligibility inputs to rank cards by suitability and likelihood of approval.
- Integrated the recommendation engine into a CashKaro app clutter-breaker journey, dynamically generating user-specific card recommendations through the /recommend API and supporting the surrounding great.cards experience.
- Built an end-to-end Playwright QA automation suite for BankKaro and great.cards, validating core journeys, Partner APIs, analytics events, responsive flows, and visual regressions with automated Excel/HTML reporting.
- Worked closely with the product team to turn product requirements into shipped AI features.`,
        skills: [
          "Recommendation Systems",
          "REST APIs",
          "Playwright",
          "QA Automation",
          "Visual Regression Testing",
          "Analytics Events",
          "Product Engineering",
        ],
      },
    ],
    isCurrentEmployer: false,
  },
  {
    id: "collinear-ai",
    companyName: "Collinear AI (Freelance)",
    companyLogo: "/collinear-logo.jpg",
    companyWebsite: "https://collinear.ai",
    positions: [
      {
        id: "collinear-ai-engineer",
        title: "AI Engineer",
        employmentPeriod: {
          start: "05.2026",
        },
        employmentType: "Freelance",
        icon: "code",
        description: `AI Engineer · Remote

- Built Dockerized enterprise SaaS clone environments as agentic evaluation sandboxes, exposing each via dual-access evaluation (REST tool calls + a Playwright-driven UI at 95% visual fidelity) so LLM agents could be benchmarked on realistic multi-step tasks.
- Designed ~50 typed agent tools per environment as JSON-Schema definitions served over a FastAPI /step endpoint, giving agents a structured function-calling interface to act on a PostgreSQL backend.
- Built reward verifiers that query Postgres directly to score agent trajectories, producing the labeled signal used to improve frontier-model performance.`,
        skills: [
          "Docker",
          "Playwright",
          "FastAPI",
          "PostgreSQL",
          "Agentic Evaluation",
          "REST",
          "JSON Schema",
          "Function Calling",
          "LLM Benchmarking",
        ],
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "iabhai-enterprises",
    companyName: "I.A.BHAI Enterprises Pvt. Ltd.",
    companyLogo: "/iabhai-logo.jpeg",
    companyWebsite: "https://www.iabhai.com",
    positions: [
      {
        id: "iabhai-ai-engineer-intern",
        title: "AI Engineer Intern",
        employmentPeriod: {
          start: "01.2026",
          end: "04.2026",
        },
        employmentType: "Internship",
        icon: "idea",
        description: `AI Engineer Intern · Greater Noida, India

- Architected a stateful multi-agent LangGraph system with human-in-the-loop guardrails for hallucination mitigation and responsible AI oversight, automating procurement workflows and reducing anomaly resolution time by 65%.
- Deployed a production RAG pipeline (LangChain, Gemini API) over 5+ years of ISO compliance documents, cutting retrieval time from 20 minutes to under 10 seconds; added a pgvector semantic caching layer reducing p95 LLM inference latency by 70%.
- Automated order intake pipelines via n8n (self-hosted on AWS EC2), integrating WhatsApp Business API and legacy ERPs to eliminate 80% of manual data entry and save 15 hours weekly.`,
        skills: [
          "LangGraph",
          "LangChain",
          "RAG",
          "Python",
          "pgvector",
          "n8n",
          "AWS EC2",
          "WhatsApp Business API",
          "Multi-Agent Systems",
        ],
      },
    ],
    isCurrentEmployer: false,
  },
  {
    id: "voideditor",
    companyName: "VoidEditor (YCombinator)",
    companyLogo: "/cube.png",
    companyWebsite: "https://voideditor.com",
    positions: [
      {
        id: "void-contributor",
        title: "Open Source Contributor",
        employmentPeriod: {
          start: "01.2025",
          end: "11.2025",
        },
        employmentType: "Open Source",
        icon: "code",
        description: `AI-Integrated Code Editor Contribution

Contributed to this Y Combinator-backed editor:
- Extended AI integration to support multiple model providers
- Fixed system-role handling for OpenAI-compatible APIs to improve suggestion reliability
- Enhanced developer experience with improved AI-powered code suggestions`,
        skills: [
          "TypeScript",
          "React",
          "AI Integration",
          "Open Source",
          "Code Editor",
        ],
      },
    ],
    isCurrentEmployer: false,
  },
];
