"use client";

import type { CSSProperties, ReactNode } from "react";

interface TechMeta {
  color: string;
  icon: ReactNode;
}

const CSHARP_SVG = (
  <svg viewBox="0 0 24 24" fill="#A855F7" aria-hidden="true">
    <path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.109c-3.92 0-7.109-3.189-7.109-7.109S8.08 4.891 12 4.891a7.133 7.133 0 0 1 6.156 3.552l-3.076 1.781A3.567 3.567 0 0 0 12 8.445c-1.96 0-3.554 1.595-3.554 3.555S10.04 15.555 12 15.555a3.57 3.57 0 0 0 3.08-1.778l3.077 1.78A7.135 7.135 0 0 1 12 19.109zm7.109-6.714h-.75v.75h-.75v-.75h-.75v-.75h.75v-.75h.75v.75h.75v.75zm2.141 0h-.75v.75h-.75v-.75h-.75v-.75h.75v-.75h.75v.75h.75v.75z" />
  </svg>
);

const BLAZOR_SVG = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#512BD4" />
    <path
      d="M13.5 4.2c.4-.2.8.2.6.7l-1.9 5h4.2c.5 0 .8.6.4 1l-6.4 8.7c-.3.4-.9.1-.7-.4l1.6-5.2H7.6c-.5 0-.8-.5-.5-1l6.4-8.8z"
      fill="#C4B5FD"
    />
  </svg>
);

const DOTNET_SVG = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#512BD4" />
    <path
      d="M6.8 15.2V8.8l4.2 6.4V8.8M14 9h3.2M14 12h2.5M14 15h3.2"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ABP_SVG = (
  <svg viewBox="0 0 24 24" fill="none" stroke="#22D3EE" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3 3.5 19.5h17L12 3z" fill="rgba(34, 211, 238, 0.14)" />
    <path d="M8.5 14.5h7M12 3v16.5" />
  </svg>
);

const MUDBLAZOR_SVG = (
  <svg viewBox="0 0 24 24" fill="none" stroke="#818CF8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4.5 18V6l7.5 7 7.5-7v12" />
    <circle cx="12" cy="13" r="1.4" fill="#38BDF8" stroke="none" />
  </svg>
);

const DDD_SVG = (
  <svg viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5z" fill="rgba(56, 189, 248, 0.14)" />
    <path d="M4 7l8 4.5 8-4.5M12 11.5V21" />
  </svg>
);

const NEXTJS_SVG = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="9.6" fill="#0B1120" stroke="#FFFFFF" strokeWidth="1.5" />
    <path
      d="M8.5 15.8V8.2l7.4 9.2"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <line x1="15.5" y1="8.2" x2="15.5" y2="12.8" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

const TYPESCRIPT_SVG = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
    <path
      d="M7 11.2h4.6M9.3 11.2v6.6"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M17.2 12c-.45-.45-1.08-.68-1.85-.68-1.15 0-1.9.58-1.9 1.42 0 .92.82 1.22 1.92 1.52 1.12.3 1.92.65 1.92 1.62 0 .92-.82 1.55-2.02 1.55-.92 0-1.62-.25-2.12-.72"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const REACT_SVG = (
  <svg viewBox="-11.5 -10.23174 23 20.46348" fill="#61DAFB" aria-hidden="true">
    <circle cx="0" cy="0" r="2.15" fill="#61DAFB" />
    <g stroke="#61DAFB" strokeWidth="1.25" fill="none">
      <ellipse rx="10.5" ry="4" />
      <ellipse rx="10.5" ry="4" transform="rotate(60)" />
      <ellipse rx="10.5" ry="4" transform="rotate(120)" />
    </g>
  </svg>
);

const TAILWIND_SVG = (
  <svg viewBox="0 0 24 24" fill="#38BDF8" aria-hidden="true">
    <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z" />
  </svg>
);

const SEO_SVG = (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="10.5" cy="10.5" r="6" stroke="#10B981" fill="rgba(16, 185, 129, 0.14)" />
    <path d="m20 20-4.35-4.35" stroke="#10B981" />
    <path d="M8 11.8 9.8 10l1.2 1.1 2.2-2.4" stroke="#34D399" />
  </svg>
);

const BOOTSTRAP_SVG = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M5 6.5C5 4.8 6.3 3.5 8 3.5h8c1.7 0 3 1.3 3 3v3.2c0 .9.5 1.7 1.3 2.3-.8.6-1.3 1.4-1.3 2.3v3.2c0 1.7-1.3 3-3 3H8c-1.7 0-3-1.3-3-3v-3.2c0-.9-.5-1.7-1.3-2.3.8-.6 1.3-1.4 1.3-2.3V6.5z"
      fill="#7952B3"
    />
    <path
      d="M9.8 8.3h2.9a2 2 0 0 1 0 3.9H9.8V8.3zm0 3.9h3.1a2.1 2.1 0 0 1 0 4.2H9.8v-4.2z"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const AZURE_DEVOPS_SVG = (
  <svg viewBox="0 0 24 24" fill="#0EA5E9" aria-hidden="true">
    <path d="M22 6.8v10.4l-5.2 4.3-8.1-2.9V21L3.5 14.5l14.7 1.1V6.5L22 6.8zm-4.1-3.3L10.7 2v3.3L3.7 7.4 2 10.6v5.2l2.9-1.2V9.3l6.4-1.7 6.6-4.1z" />
  </svg>
);

const FIGMA_SVG = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M9 2h3v6H9a3 3 0 0 1 0-6z" fill="#F24E1E" />
    <path d="M12 2h3a3 3 0 0 1 0 6h-3V2z" fill="#FF7262" />
    <path d="M12 11a3 3 0 1 1 6 0 3 3 0 0 1-6 0z" fill="#1ABCFE" />
    <path d="M6 17a3 3 0 0 1 3-3h3v3a3 3 0 0 1-6 0z" fill="#0ACF83" />
    <path d="M6 11a3 3 0 0 1 3-3h3v6H9a3 3 0 0 1-3-3z" fill="#A259FF" />
  </svg>
);

const JAVASCRIPT_SVG = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
    <path
      d="M10.5 10.8v4.3c0 1.1-.6 1.7-1.6 1.7-.7 0-1.2-.3-1.5-.8"
      fill="none"
      stroke="#111827"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M17.1 11.6c-.4-.45-1-.7-1.75-.7-1.05 0-1.75.55-1.75 1.35 0 .85.75 1.15 1.8 1.45 1.05.3 1.8.65 1.8 1.6 0 .9-.8 1.5-1.95 1.5-.9 0-1.6-.25-2.05-.7"
      fill="none"
      stroke="#111827"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const COMPONENT_BASED_SVG = (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="7.5" height="7.5" rx="1.6" stroke="#60A5FA" fill="rgba(96, 165, 250, 0.18)" />
    <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6" stroke="#38BDF8" fill="rgba(56, 189, 248, 0.18)" />
    <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6" stroke="#818CF8" fill="rgba(129, 140, 248, 0.18)" />
    <path d="M17.25 13.5v7.5M13.5 17.25H21" stroke="#93C5FD" />
  </svg>
);

const UX_UI_SVG = (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="#F472B6" fill="rgba(244, 114, 182, 0.14)" />
    <path d="M3 9h18M9 9v11" stroke="#F472B6" />
    <circle cx="15" cy="14.5" r="2.1" fill="#38BDF8" stroke="none" />
  </svg>
);

const DESIGN_SYSTEM_SVG = (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="7.5" cy="7.5" r="3" stroke="#F472B6" fill="rgba(244, 114, 182, 0.18)" />
    <rect x="13.5" y="4.5" width="6" height="6" rx="1.5" stroke="#38BDF8" fill="rgba(56, 189, 248, 0.18)" />
    <rect x="4.5" y="13.5" width="6" height="6" rx="1.5" stroke="#34D399" fill="rgba(52, 211, 153, 0.18)" />
    <path d="M16.5 13.5 19.5 19.5h-6l3-6z" stroke="#C084FC" fill="rgba(192, 132, 252, 0.18)" />
  </svg>
);

const PROTOTYPING_SVG = (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="7" height="14" rx="1.5" stroke="#38BDF8" fill="rgba(56, 189, 248, 0.14)" />
    <rect x="14" y="5" width="7" height="14" rx="1.5" stroke="#A78BFA" fill="rgba(167, 139, 250, 0.14)" />
    <path d="M10 10h4m-1.5-2 2 2-2 2" stroke="#60A5FA" />
  </svg>
);

const CLICKUP_SVG = (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6.5 11.2 5.5-5 5.5 5" stroke="#FF02F0" />
    <path d="M6.5 15.6c1.5 2.2 3.4 3.2 5.5 3.2s4-1 5.5-3.2" stroke="#49CCF9" />
  </svg>
);

const NODEJS_SVG = (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2.5 20.5 7.2v9.6L12 21.5l-8.5-4.7V7.2L12 2.5z" fill="rgba(95, 160, 78, 0.2)" stroke="#5FA04E" />
    <path d="M9.5 15V9l5 6V9" stroke="#83CD29" />
  </svg>
);

const POSTGRES_SVG = (
  <svg viewBox="0 0 24 24" fill="none" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <ellipse cx="12" cy="5.5" rx="8" ry="2.9" fill="rgba(51, 103, 145, 0.35)" />
    <path d="M4 5.5v13c0 1.6 3.58 2.9 8 2.9s8-1.3 8-2.9v-13" fill="rgba(51, 103, 145, 0.22)" />
    <path d="M4 12c0 1.6 3.58 2.9 8 2.9s8-1.3 8-2.9" />
  </svg>
);

const SQLSERVER_SVG = (
  <svg viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="6" rx="1.6" fill="rgba(239, 68, 68, 0.16)" />
    <rect x="3" y="14" width="18" height="6" rx="1.6" fill="rgba(239, 68, 68, 0.16)" />
    <circle cx="7" cy="7" r="1.1" fill="#FCA5A5" stroke="none" />
    <circle cx="7" cy="17" r="1.1" fill="#FCA5A5" stroke="none" />
  </svg>
);

const DOCKER_SVG = (
  <svg viewBox="0 0 24 24" fill="#2496ED" aria-hidden="true">
    <path d="M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.119a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 0 0 .186-.186V6.29a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 0 0 .184-.186V6.29a.185.185 0 0 0-.185-.185H8.1a.185.185 0 0 0-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 0 0 .185-.186V6.29a.185.185 0 0 0-.185-.185H5.136a.186.186 0 0 0-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 0 0 .185-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.186.186 0 0 0-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 0 0-.75.748 11.376 11.376 0 0 0 .692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 0 0 3.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288z" />
  </svg>
);

const CLOUD_SVG = (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path
      d="M17.5 16.5H7a4.2 4.2 0 0 1-.4-8.38A5.7 5.7 0 0 1 18.2 6.8a3.8 3.8 0 0 1-.7 9.7z"
      stroke="#38BDF8"
      fill="rgba(56, 189, 248, 0.16)"
    />
    <path d="M6.5 19.2c3.2 1.8 7.8 1.8 11 0" stroke="#FF9900" />
    <path d="m16.2 18.7 1.5.4-.4 1.5" stroke="#FF9900" />
  </svg>
);

const GSAP_SVG = (
  <svg viewBox="0 0 24 24" fill="none" stroke="#88CE02" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 17c3-9 6-9 8 0s5 9 8-10" />
    <circle cx="4" cy="17" r="1.7" fill="#88CE02" stroke="none" />
    <circle cx="20" cy="7" r="1.7" fill="#88CE02" stroke="none" />
  </svg>
);

const AI_AGENTS_SVG = (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path
      d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"
      stroke="#38BDF8"
    />
    <circle cx="12" cy="12" r="3.4" stroke="#A78BFA" fill="rgba(167, 139, 250, 0.28)" />
  </svg>
);

const FALLBACK_SVG = (
  <svg viewBox="0 0 24 24" fill="none" stroke="#60A5FA" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5.5l-3 13" />
  </svg>
);

const TECH_META: Record<string, TechMeta> = {
  "C# / .NET": { color: "#A855F7", icon: CSHARP_SVG },
  "C# / .NET 8": { color: "#A855F7", icon: CSHARP_SVG },
  "C# / .NET 10": { color: "#A855F7", icon: CSHARP_SVG },
  "C#": { color: "#A855F7", icon: CSHARP_SVG },
  "ASP.NET Core MVC": { color: "#818CF8", icon: DOTNET_SVG },
  "ABP Framework": { color: "#22D3EE", icon: ABP_SVG },
  Blazor: { color: "#8B5CF6", icon: BLAZOR_SVG },
  "Blazor Web App": { color: "#8B5CF6", icon: BLAZOR_SVG },
  MudBlazor: { color: "#818CF8", icon: MUDBLAZOR_SVG },
  DDD: { color: "#38BDF8", icon: DDD_SVG },
  "Next.js": { color: "#FFFFFF", icon: NEXTJS_SVG },
  TypeScript: { color: "#3178C6", icon: TYPESCRIPT_SVG },
  React: { color: "#61DAFB", icon: REACT_SVG },
  "Tailwind CSS": { color: "#38BDF8", icon: TAILWIND_SVG },
  SEO: { color: "#10B981", icon: SEO_SVG },
  Bootstrap: { color: "#8B5CF6", icon: BOOTSTRAP_SVG },
  "Azure DevOps": { color: "#0EA5E9", icon: AZURE_DEVOPS_SVG },
  Figma: { color: "#F24E1E", icon: FIGMA_SVG },
  JavaScript: { color: "#F7DF1E", icon: JAVASCRIPT_SVG },
  "Component-Based": { color: "#60A5FA", icon: COMPONENT_BASED_SVG },
  "UX/UI": { color: "#F472B6", icon: UX_UI_SVG },
  "Design System": { color: "#C084FC", icon: DESIGN_SYSTEM_SVG },
  "UI Prototyping": { color: "#38BDF8", icon: PROTOTYPING_SVG },
  ClickUp: { color: "#49CCF9", icon: CLICKUP_SVG },
  "Node.js": { color: "#5FA04E", icon: NODEJS_SVG },
  PostgreSQL: { color: "#60A5FA", icon: POSTGRES_SVG },
  "SQL Server": { color: "#EF4444", icon: SQLSERVER_SVG },
  Docker: { color: "#2496ED", icon: DOCKER_SVG },
  "Azure & AWS": { color: "#38BDF8", icon: CLOUD_SVG },
  GSAP: { color: "#88CE02", icon: GSAP_SVG },
  "AI Agents": { color: "#A78BFA", icon: AI_AGENTS_SVG },
};

const SIZE_CONFIG = {
  sm: { circle: "36px", icon: "18px", gap: "0.5rem" },
  md: { circle: "40px", icon: "20px", gap: "0.55rem" },
  lg: { circle: "52px", icon: "26px", gap: "0.75rem" },
} as const;

export default function TechIconList({
  techs,
  size = "sm",
  itemClassName,
}: {
  techs: string[];
  size?: "sm" | "md" | "lg";
  itemClassName?: string;
}) {
  const dims = SIZE_CONFIG[size];

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: dims.gap,
      }}
    >
      {techs.map((techName) => {
        const meta = TECH_META[techName] ?? { color: "#60A5FA", icon: FALLBACK_SVG };
        return (
          <span
            key={techName}
            className={`tech-circle-wrap ${itemClassName ?? ""}`.trim()}
            tabIndex={0}
            aria-label={techName}
            style={
              {
                "--tech-color": meta.color,
                "--tech-size": dims.circle,
                "--tech-icon-size": dims.icon,
              } as CSSProperties
            }
          >
            <span className="tech-circle-btn">{meta.icon}</span>
            <span className="tech-circle-tooltip" role="tooltip">
              {techName}
            </span>
          </span>
        );
      })}

      <style>{`
        .tech-circle-wrap {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          outline: none;
        }
        .tech-circle-btn {
          width: var(--tech-size, 36px);
          height: var(--tech-size, 36px);
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(
            circle at 30% 25%,
            color-mix(in srgb, var(--tech-color, #60a5fa) 16%, transparent),
            rgba(5, 8, 17, 0.92) 72%
          );
          backdrop-filter: blur(8px);
          border: 1px solid color-mix(in srgb, var(--tech-color, #60a5fa) 32%, rgba(148, 163, 184, 0.2));
          color: var(--tech-color, #60a5fa);
          cursor: default;
          transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
        }
        .tech-circle-btn svg {
          width: var(--tech-icon-size, 18px);
          height: var(--tech-icon-size, 18px);
          display: block;
          flex-shrink: 0;
        }
        .tech-circle-wrap:hover .tech-circle-btn,
        .tech-circle-wrap:focus-visible .tech-circle-btn {
          transform: translateY(-3px);
          border-color: var(--tech-color, #60a5fa);
          background: radial-gradient(
            circle at 30% 25%,
            color-mix(in srgb, var(--tech-color, #60a5fa) 26%, transparent),
            rgba(15, 23, 42, 0.96) 74%
          );
          box-shadow: 0 8px 20px rgba(5, 8, 17, 0.7), 0 0 16px color-mix(in srgb, var(--tech-color, #60a5fa) 36%, transparent);
        }
        .tech-circle-tooltip {
          position: absolute;
          bottom: calc(100% + 9px);
          left: 50%;
          transform: translateX(-50%) translateY(4px);
          padding: 0.32rem 0.62rem;
          border-radius: 6px;
          background-color: #0f172a;
          border: 1px solid rgba(96, 165, 250, 0.38);
          color: #f8fafc;
          font-family: var(--font-body);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          white-space: nowrap;
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.55);
          opacity: 0;
          pointer-events: none;
          z-index: 40;
          transition: opacity 0.16s ease, transform 0.16s ease;
        }
        .tech-circle-tooltip::after {
          content: "";
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          border-width: 5px;
          border-style: solid;
          border-color: #0f172a transparent transparent transparent;
        }
        .tech-circle-wrap:hover .tech-circle-tooltip,
        .tech-circle-wrap:focus-visible .tech-circle-tooltip {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
      `}</style>
    </div>
  );
}
