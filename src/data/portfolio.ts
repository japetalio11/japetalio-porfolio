export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  role: string;
  year: string;
  status: "active" | "shipped" | "infrastructure";
  summary: string;
  problem: string;
  built: string;
  impact: string;
  architecture: string[];
  stack: string[];
  accentHue: string;
  previewLabel: string;
  previewMetrics: { label: string; value: string }[];
  links?: { label: string; href: string }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  active: boolean;
  summary: string;
  highlights: string[];
}

export interface StackCategory {
  category: string;
  items: { name: string; note: string }[];
}

export interface RecognitionItem {
  date: string;
  title: string;
  organization: string;
  kind: "education" | "award";
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export const SITE_META = {
  name: "Joseph Angelo Petalio",
  shortName: "JAP",
  role: "Full Stack Software Engineer & Product Developer",
  location: "Pili, PH",
  city: "Naga City, Philippines",
  email: "josephangelopetalio@gmail.com",
  phone: "+63 919 343 0640",
  availability: "Available for engineering & product roles",
  cvPath: "/JAP_CV.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/josephangelopetalio" },
    { label: "LinkedIn", href: "https://linkedin.com/in/josephangelopetalio" },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "unite",
    index: "01",
    name: "UNITE",
    role: "Co-Founder & Technical Lead",
    year: "2025 — Present",
    status: "active",
    summary:
      "Cloud-native blood transfusion ecosystem with WebSockets for real-time blood inventory tracking, emergency broadcast dispatches, and low-latency donor matching.",
    problem:
      "Regional blood banks and hospitals rely on fragmented manual coordination during critical shortages, causing avoidable delays in matching compatible blood units.",
    built:
      "Architected a real-time cloud-native transfusion platform with WebSocket event streams for live inventory synchronization, geo-aware emergency broadcast dispatches, and automated donor-to-request matching.",
    impact:
      "Selected as Top 17 Finalist at NagaNext Idea2Startup Year 5 and 3rd Runner Up at the Regional Philippine Startup Challenge XI (DICT Region V).",
    architecture: [
      "Bi-directional WebSocket gateway for sub-second blood unit availability updates across hospital nodes.",
      "Low-latency compatibility matching engine prioritizing blood type, proximity, and urgency tier.",
      "Role-based access control separating hospital staff, blood bank coordinators, and verified donors.",
    ],
    stack: ["React", "TypeScript", "Node.js", "WebSockets", "PostgreSQL", "Tailwind CSS", "Docker"],
    accentHue: "from-rose-500/20 via-red-500/10 to-amber-500/15",
    previewLabel: "REAL-TIME TRANSFUSION TELEMETRY",
    previewMetrics: [
      { label: "DISPATCH", value: "< 180ms" },
      { label: "SYNC", value: "WS LIVE" },
      { label: "REGION", value: "BICOL" },
    ],
  },
  {
    id: "silang",
    index: "02",
    name: "Silang",
    role: "Full Stack Developer & Lead Designer",
    year: "2025",
    status: "shipped",
    summary:
      "Offline-first maternal & neonatal birth monitoring capstone featuring local state synchronization, clinical decision support, and low-bandwidth telemetry.",
    problem:
      "Rural maternal health clinics frequently operate under intermittent connectivity, making cloud-only patient monitoring unreliable during active labor and neonatal care.",
    built:
      "Designed and engineered an offline-first Progressive Web App with local-first IndexedDB state persistence, conflict-resilient background sync, and structured clinical decision prompts.",
    impact:
      "Enabled uninterrupted birth monitoring workflows on low-end devices with resilient sync queues over unstable cellular links.",
    architecture: [
      "Local-first persistence layer with deterministic queue replay when connectivity returns.",
      "Clinical decision support ruleset flagging high-risk maternal and neonatal vitals in real time.",
      "Compact payload serialization optimized for 2G/3G rural health unit bandwidth.",
    ],
    stack: ["React", "TypeScript", "PWA", "IndexedDB", "Supabase", "Tailwind CSS", "Figma"],
    accentHue: "from-emerald-500/20 via-teal-500/10 to-cyan-500/15",
    previewLabel: "OFFLINE-FIRST MATERNAL CARE",
    previewMetrics: [
      { label: "MODE", value: "OFFLINE" },
      { label: "SYNC", value: "CRDT / Q" },
      { label: "TARGET", value: "RHU PWA" },
    ],
  },
  {
    id: "baylan",
    index: "03",
    name: "Baylan",
    role: "Full Stack Developer",
    year: "2025",
    status: "shipped",
    summary:
      "High-performance pharmaceutical search index and automated delivery dispatch portal connecting patients, local pharmacies, and regional health networks.",
    problem:
      "Patients searching for essential medications often visit multiple pharmacies blindly due to zero visibility into local stock and pricing.",
    built:
      "Built a fast pharmaceutical search index and automated dispatch portal linking patient prescriptions with verified local pharmacy inventory and courier routing.",
    impact:
      "Streamlined medication discovery and last-mile fulfillment across regional pharmacy partners.",
    architecture: [
      "Indexed full-text pharmaceutical catalog with generic/brand equivalence lookup.",
      "Automated order routing and dispatch state machine for participating pharmacies.",
      "API-first backend with strict input validation and audit logging.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "REST APIs", "Tailwind CSS", "Vercel"],
    accentHue: "from-sky-500/20 via-blue-500/10 to-indigo-500/15",
    previewLabel: "PHARMA INDEX & DISPATCH",
    previewMetrics: [
      { label: "SEARCH", value: "INDEXED" },
      { label: "NETWORK", value: "MULTI-RX" },
      { label: "API", value: "REST" },
    ],
  },
  {
    id: "dalan",
    index: "04",
    name: "DALAN",
    role: "Full Stack Developer & Designer",
    year: "2024",
    status: "shipped",
    summary:
      "Event & theater ticketing system featuring real-time interactive seat selection, optimistic UI rendering, and atomic booking transactions.",
    problem:
      "High-demand local theater and campus events suffered from double-bookings, slow checkout flows, and manual seat reconciliation.",
    built:
      "Engineered an interactive seat-map ticketing platform with optimistic UI selection, temporary seat holds, and atomic database transactions.",
    impact:
      "Eliminated race-condition double bookings while delivering a crisp, sub-second seat selection experience.",
    architecture: [
      "Transactional row-level locking with TTL seat-hold expiration to prevent double allocation.",
      "Optimistic client state updates with immediate rollback on contention.",
      "Interactive vector venue layout supporting zoom, section filtering, and instant QR ticket issuance.",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS", "Figma"],
    accentHue: "from-amber-500/20 via-orange-500/10 to-yellow-500/15",
    previewLabel: "ATOMIC SEAT RESERVATIONS",
    previewMetrics: [
      { label: "BOOKING", value: "ATOMIC" },
      { label: "UI", value: "OPTIMISTIC" },
      { label: "SEATS", value: "INTERACTIVE" },
    ],
  },
  {
    id: "clerqy",
    index: "05",
    name: "CLERQY",
    role: "Full Stack Developer",
    year: "2024",
    status: "shipped",
    summary:
      "Secure legal practice management software with end-to-end encrypted document storage, automated client onboarding, and role-based access control (RBAC).",
    problem:
      "Small legal practices manage sensitive case files across ad-hoc email threads and unsecured cloud folders without granular permissions.",
    built:
      "Developed a security-first legal practice portal featuring end-to-end encrypted document vaults, guided client intake workflows, and strict RBAC.",
    impact:
      "Centralized case documentation and client onboarding under verifiable encryption and role boundaries.",
    architecture: [
      "Client-side cryptographic envelope encryption for privileged legal documents.",
      "Fine-grained RBAC middleware enforcing partner, paralegal, and client scopes.",
      "Structured onboarding pipelines with automated status tracking and audit trails.",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "E2EE", "RBAC", "JWT"],
    accentHue: "from-violet-500/20 via-purple-500/10 to-slate-500/15",
    previewLabel: "ENCRYPTED LEGAL PRACTICE",
    previewMetrics: [
      { label: "STORAGE", value: "E2EE" },
      { label: "ACCESS", value: "RBAC" },
      { label: "AUTH", value: "JWT / OAUTH" },
    ],
  },
  {
    id: "prometheus",
    index: "06",
    name: "Prometheus",
    role: "Home Server Administrator",
    year: "2024 — Present",
    status: "infrastructure",
    summary:
      "Self-hosted Debian Linux home lab infrastructure running containerized workloads, local services, and custom network management.",
    problem:
      "Needed a deterministic, always-on personal infrastructure environment for staging distributed services, testing Linux networking, and hosting internal tools.",
    built:
      "Provisioned and maintain a hardened Debian Linux home server running isolated Docker workloads, reverse proxies, automated backups, and custom network routing.",
    impact:
      "Provides zero-cost staging parity, continuous uptime for personal services, and hands-on systems engineering practice.",
    architecture: [
      "Debian Linux host hardened with SSH key-only auth, firewall rules, and unattended security updates.",
      "Docker Compose service topology with reverse proxy routing and isolated bridge networks.",
      "Automated health checks, log rotation, and scheduled snapshot backups.",
    ],
    stack: ["Debian Linux", "Docker", "Networking", "Reverse Proxy", "CI/CD", "Bash"],
    accentHue: "from-zinc-500/25 via-stone-500/15 to-neutral-500/15",
    previewLabel: "DEBIAN HOME LAB INFRA",
    previewMetrics: [
      { label: "HOST", value: "DEBIAN" },
      { label: "RUNTIME", value: "DOCKER" },
      { label: "UPTIME", value: "SELF-HOSTED" },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "southfound",
    company: "Southfound",
    role: "Full Stack Developer & UI/UX Designer",
    location: "Naga City, PH",
    period: "2025 — Present",
    active: true,
    summary:
      "Architect, prototype, and ship high-concurrency web applications and enterprise UI/UX designs, optimizing core workflow automation and digital product integration.",
    highlights: [
      "Own end-to-end delivery from Figma system architecture to production React, TypeScript, and Node.js deployments.",
      "Streamline enterprise workflow automation and digital product integrations for regional clients.",
    ],
  },
  {
    id: "unite-exp",
    company: "UNITE (Unifying Neighborhoods in Transfusion Ecosystem)",
    role: "Co-Founder, CMO & Technical Lead",
    location: "Naga City, PH",
    period: "2025 — Present",
    active: true,
    summary:
      "Lead technical architecture and product design for a cloud-native healthcare platform with real-time data pipelines and low-latency matching algorithms.",
    highlights: [
      "Directed system architecture for real-time blood inventory tracking and emergency donor dispatch.",
      "Represented the venture across regional startup incubators and pitch competitions.",
    ],
  },
];

export const STACK: StackCategory[] = [
  {
    category: "Frontend & Design",
    items: [
      { name: "React", note: "Component architecture, hooks & concurrent UI" },
      { name: "Next.js", note: "SSR, App Router & full-stack web apps" },
      { name: "TypeScript", note: "Strict end-to-end type safety" },
      { name: "Vite", note: "Fast builds & modern frontend tooling" },
      { name: "Tailwind CSS", note: "Design tokens & precision utility styling" },
      { name: "PWA", note: "Offline-first caching & installable web apps" },
      { name: "State Management", note: "Predictable client & server state sync" },
      { name: "Figma", note: "Design systems & interactive prototypes" },
      { name: "UI/UX Prototyping", note: "High-craft interaction & editorial layouts" },
    ],
  },
  {
    category: "Backend & Data",
    items: [
      { name: "Node.js", note: "Event-driven APIs & WebSocket services" },
      { name: "REST APIs", note: "Resource-oriented, versioned HTTP contracts" },
      { name: "C++", note: "Systems fundamentals & algorithmic performance" },
      { name: "Python", note: "Scripting, automation & backend services" },
      { name: "PostgreSQL", note: "Relational modeling & atomic transactions" },
      { name: "MySQL", note: "Structured relational data stores" },
      { name: "Supabase", note: "Postgres, auth & real-time subscriptions" },
      { name: "Firebase", note: "Rapid cloud messaging & document stores" },
    ],
  },
  {
    category: "Systems & DevOps",
    items: [
      { name: "Linux (Debian, Arch w/ CachyOS kernel)", note: "Daily driver & server administration" },
      { name: "Docker", note: "Containerized workloads & reproducible envs" },
      { name: "Git", note: "Clean history & collaborative branching" },
      { name: "GitHub", note: "Code review, issues & workflow automation" },
      { name: "CI/CD Pipelines", note: "Automated builds, checks & deployments" },
      { name: "Cloud Architectures", note: "Resilient, low-latency distributed systems" },
      { name: "Vercel", note: "Edge deployments & preview environments" },
    ],
  },
  {
    category: "Security & Practices",
    items: [
      { name: "RBAC", note: "Granular role-based access control" },
      { name: "End-to-End Encryption", note: "Client-side cryptographic data protection" },
      { name: "JWT", note: "Stateless signed session tokens" },
      { name: "OAuth", note: "Delegated third-party authentication flows" },
      { name: "Agile/Scrum", note: "Iterative delivery & sprint execution" },
      { name: "API-First Architecture", note: "Contract-driven frontend/backend decoupling" },
    ],
  },
];

export const EDUCATION: RecognitionItem[] = [
  {
    date: "2023 — Present",
    title: "BS Information Technology",
    organization: "Ateneo de Naga University",
    kind: "education",
  },
  {
    date: "2021 — 2023",
    title: "STEM (Science, Technology, Engineering & Mathematics)",
    organization: "University of Nueva Caceres",
    kind: "education",
  },
];

export const AWARDS: RecognitionItem[] = [
  {
    date: "Dec 2026",
    title: "Top 17 Finalists — NagaNext Idea2Startup Program Year 5",
    organization: "Naga City DIH",
    kind: "award",
  },
  {
    date: "Oct 2026",
    title: "3rd Runner Up — Regional Philippine Startup Challenge XI",
    organization: "DICT Region V",
    kind: "award",
  },
  {
    date: "May 2026",
    title: "2nd Honor (1st Sem SY 2025–2026)",
    organization: "ADNU College of Computer Studies",
    kind: "award",
  },
  {
    date: "Oct 2025",
    title: "1st Place — Sparklab Hackathon",
    organization: "TACTICS",
    kind: "award",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: "IGNITE Incubation Program Cohort 2", issuer: "ADNU MAGIS TBI" },
  { title: "Cisco IT Essentials", issuer: "Cisco Networking Academy" },
  { title: "Cisco IoT Fundamentals", issuer: "Cisco Networking Academy" },
  { title: "Trend Micro University CTF", issuer: "Trend Micro" },
  { title: "Sparklab Hackathon", issuer: "TACTICS" },
  { title: "Innolab Hackathon", issuer: "Innolab" },
  { title: "FLIP Challenge", issuer: "CEELI" },
];
