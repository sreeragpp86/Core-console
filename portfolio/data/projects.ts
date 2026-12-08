export interface Project {
  id: string;
  title: string;
  badge?: string;
  period?: string;
  shortDesc: string;
  fullDesc: string;
  tags: string[];
  stack: string[];
  highlights?: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "outloop",
    title: "Outloop",
    badge: "Multi-Tenant Billing Engine",
    period: "Dec. 2026",
    shortDesc:
      "A multi-tenant B2B subscription and recurring billing engine built with Next.js 15, TypeScript, and PostgreSQL (RLS/RBAC), featuring an idempotent batch billing pipeline and FSM contract lifecycles.",
    fullDesc:
      "Multi-tenant B2B subscription & recurring billing engine with deterministic idempotency, finite state machine lifecycles, and immutable audit trails.",
    tags: ["Next.js 15", "TypeScript", "PostgreSQL", "Supabase"],
    stack: ["Next.js 15", "TypeScript", "PostgreSQL", "Supabase", "RLS / RBAC", "FSM"],
    highlights: [
      "Architected a multi-tenant B2B subscription and recurring billing engine using Next.js 15, TypeScript, and PostgreSQL with Row-Level Security (RLS) and Role-Based Access Control (RBAC).",
      "Engineered an idempotent batch billing pipeline utilizing deterministic idempotency keys to guarantee zero duplicate charges across retries and network failures.",
      "Designed a finite state machine (FSM) with immutable audit trails to manage contract lifecycles alongside dynamic tax and discount calculations.",
    ],
    githubUrl: undefined,
    liveUrl: undefined,
  },
  {
    id: "project-gipsy",
    title: "Project Gipsy",
    badge: "Local-First AI Agent",
    period: "Nov. 2026",
    shortDesc:
      "A local-first tactical voice and macOS automation agent powered by Ollama (Qwen) and Python with a structured tool-calling loop, deterministic safety guardrails, and a real-time React HUD.",
    fullDesc:
      "Local-first tactical voice and OS automation agent powered by Ollama (Qwen), Python tool-calling guardrails, and a real-time React telemetry HUD.",
    tags: ["Python", "Ollama (Qwen)", "React", "macOS Automation"],
    stack: ["Python", "Ollama (Qwen)", "React", "macOS Automation", "Tool Calling"],
    highlights: [
      "Engineered a local-first tactical voice and OS automation agent powered by Ollama (Qwen) and Python, eliminating external cloud API latency and token costs.",
      "Built a structured tool-calling agent loop capable of executing native macOS system automation, app control, and contextual workflows with deterministic safety guardrails.",
      "Designed a real-time React HUD for streaming command execution states, tool-call telemetry, and low-latency voice interaction.",
    ],
    githubUrl: undefined,
    liveUrl: undefined,
  },
  {
    id: "pulse",
    title: "Pulse",
    badge: "Real-Time Telemetry Engine",
    period: "Nov. 2026",
    shortDesc:
      "A real-time educational telemetry engine handling 500+ concurrent student event streams over dual-path WebSockets, Redis Pub/Sub fan-out, and batched PostgreSQL writes cutting overhead by >98%.",
    fullDesc:
      "Real-Time Educational Telemetry Engine — dual-path WebSocket ingestion gateway with Redis Pub/Sub fan-out and write-behind PostgreSQL batching.",
    tags: ["FastAPI", "WebSockets", "PostgreSQL", "Redis", "Next.js"],
    stack: ["FastAPI", "WebSockets", "PostgreSQL", "Redis (Pub/Sub)", "asyncio", "Next.js"],
    highlights: [
      "Engineered a dual-path WebSocket telemetry ingestion gateway handling 500+ concurrent student event streams with sub-second dashboard fan-out over Redis Pub/Sub.",
      "Implemented an asynchronous write-behind memory buffer (asyncio.Queue) batching high-frequency events into bulk PostgreSQL transactions every 2.0s, cutting write overhead by > 98%.",
    ],
    githubUrl: "https://github.com/sreeragpp86/Pulse",
    liveUrl: undefined,
  },
  {
    id: "fluxmedia",
    title: "FluxMedia",
    badge: "Distributed Media Queue",
    period: "Oct. 2026",
    shortDesc:
      "A distributed media processing task queue decoupling CPU-intensive video transcoding via FastAPI, Redis, isolated Celery workers, and hardware-accelerated FFmpeg (h264_videotoolbox) with Supabase persistence.",
    fullDesc:
      "Distributed Media Processing Task Queue — asynchronous video transcoding pipeline backed by FastAPI, Redis, Celery workers, hardware-accelerated FFmpeg, and Supabase PostgreSQL.",
    tags: ["FastAPI", "Celery", "Redis", "FFmpeg", "Supabase"],
    stack: ["FastAPI", "Celery", "Redis", "FFmpeg (VideoToolbox)", "Supabase"],
    highlights: [
      "Decoupled CPU-intensive video transcoding from main API threads by engineering an asynchronous task queue backed by FastAPI, Redis message brokers, and isolated Celery worker nodes.",
      "Accelerated H.264/HEVC video compression pipelines using hardware-accelerated FFmpeg (h264_videotoolbox) and persisted job lifecycle states in Supabase PostgreSQL.",
    ],
    githubUrl: "https://github.com/sreeragpp86/FluxMedia",
    liveUrl: undefined,
  },
  {
    id: "vectra-labs",
    title: "Vectra Labs",
    badge: "Full-Stack LMS · Infocyle",
    period: "2026 – Present",
    shortDesc:
      "Architected and developed the core web-based LMS for Infocyle, handling relational PostgreSQL schemas, role-based access control, real-time student engagement telemetry, and low-latency content delivery.",
    fullDesc:
      "Full-Stack Learning Management & Cohort Analytics Platform — engineered as Co-Founder & CTO at Infocyle.",
    tags: ["Next.js", "TypeScript", "FastAPI", "Supabase", "PostgreSQL", "Tailwind CSS"],
    stack: ["Next.js", "TypeScript", "FastAPI", "Supabase", "PostgreSQL", "Tailwind CSS"],
    highlights: [
      "Designed multi-tenant relational schemas and REST/WebSocket APIs using FastAPI and Supabase.",
      "Integrated real-time student cohort tracking and automated media processing workflows for scalable course delivery.",
      "Built a responsive, theme-adaptive Next.js interface with modular dashboard components.",
    ],
    githubUrl: "https://github.com/sreeragpp86",
    liveUrl: "https://vectralabs.vercel.app",
  },
];
