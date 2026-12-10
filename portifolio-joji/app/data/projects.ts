import type { StaticImageData } from "next/image";
import amazonAlexaCase from "@/public/images/cases/amazon-alexa-case.jpg";
import bayerCase from "@/public/images/cases/bayer-case.jpg";
import brahmaCase from "@/public/images/cases/brahma-case.jpg";
import dabiCase from "@/public/images/cases/dabi-case.jpg";
import kipappCase from "@/public/images/cases/kipapp-case.jpg";
import splCase from "@/public/images/cases/spl-case.jpg";
import srMenuCase from "@/public/images/cases/sr-menu-case.jpg";
import terrasAltasCase from "@/public/images/cases/terras-altas-case.jpg";
import wtcrpCase from "@/public/images/cases/wtcrp-case.jpg";

export type ProjectId =
  | "bayer"
  | "alexa"
  | "wtc"
  | "brahma"
  | "spl"
  | "dabi"
  | "terrasaltas"
  | "kipapp"
  | "srmenu";

export type ProjectRole = "fullstack" | "frontend";

export interface ProjectItem {
  id: ProjectId;
  company: string;
  year: string;
  role: ProjectRole;
  image: StaticImageData;
  accent: string;
  imagePosition?: string;
  tech: string[];
  href?: string;
}

/**
 * Lista centralizada de projetos exibidos no portfólio.
 * - Para remover um projeto em que você não participou, basta apagar ou comentar o item abaixo
 *   (a numeração `01 / 09` se ajusta automaticamente e a tipagem continua válida).
 * - Para alternar a atuação exibida no card, altere `role` entre "fullstack" e "frontend".
 * - Preencha `href` com a URL em produção para ativar o botão de acesso nos cards de `/projects` e na home.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "bayer",
    company: "BP One Group",
    year: "2024",
    role: "fullstack",
    image: bayerCase,
    accent: "#3b82f6",
    imagePosition: "50% 44%",
    tech: ["C# / .NET", "ABP Framework", "Blazor", "MudBlazor", "DDD"],
    href: "https://programasuperar.bayer.com.br/",
  },
  {
    id: "alexa",
    company: "BP One Group",
    year: "2024",
    role: "frontend",
    image: amazonAlexaCase,
    accent: "#60a5fa",
    imagePosition: "50% 26%",
    tech: ["Next.js", "TypeScript", "React", "Tailwind CSS", "SEO"],
    href: "https://www.descubraalexaplus.com.br/",
  },
  {
    id: "wtc",
    company: "Nova Singular",
    year: "2024",
    role: "fullstack",
    image: wtcrpCase,
    accent: "#2563eb",
    imagePosition: "50% 30%",
    tech: ["C# / .NET", "Blazor Web App", "Bootstrap", "Azure DevOps", "Figma"],
    href: "https://www.wtcrp.com/",
  },
  {
    id: "brahma",
    company: "Nova Singular",
    year: "2024",
    role: "frontend",
    image: brahmaCase,
    accent: "#3b82f6",
    imagePosition: "50% 28%",
    tech: ["C# / .NET 8", "Blazor Web App", "Bootstrap", "JavaScript", "Azure DevOps"],
    href: "",
  },
  {
    id: "spl",
    company: "Nova Singular",
    year: "2024",
    role: "fullstack",
    image: splCase,
    accent: "#60a5fa",
    imagePosition: "50% 34%",
    tech: ["C# / .NET 10", "Blazor Web App", "Component-Based", "Bootstrap", "JavaScript", "Azure DevOps"],
    href: "https://www.spl.eng.br/",
  },
  {
    id: "dabi",
    company: "Nova Singular",
    year: "2024",
    role: "fullstack",
    image: dabiCase,
    accent: "#2563eb",
    imagePosition: "50% 32%",
    tech: ["C#", "ASP.NET Core MVC", "Bootstrap", "JavaScript", "Azure DevOps", "Figma"],
    href: "https://www.dabibusinesspark.com.br/",
  },
  {
    id: "terrasaltas",
    company: "Nova Singular",
    year: "2023",
    role: "fullstack",
    image: terrasAltasCase,
    accent: "#3b82f6",
    imagePosition: "50% 34%",
    tech: ["C#", "ASP.NET Core MVC", "JavaScript", "Bootstrap", "Azure DevOps", "Figma"],
    href: "https://vinicolaterrasaltas.com.br/",
  },
  {
    id: "kipapp",
    company: "Nova Singular",
    year: "2023",
    role: "frontend",
    image: kipappCase,
    accent: "#60a5fa",
    imagePosition: "50% 42%",
    tech: ["Figma", "UX/UI", "Design System", "UI Prototyping", "ClickUp"],
    href: "https://vinicolaterrasaltas.com.br/",
  },
  {
    id: "srmenu",
    company: "Nova Singular",
    year: "2023",
    role: "frontend",
    image: srMenuCase,
    accent: "#2563eb",
    imagePosition: "50% 34%",
    tech: ["Figma", "UX/UI", "Design System", "UI Prototyping", "ClickUp"],
    href: "https://senhormenu.com.br/",
  },
];
