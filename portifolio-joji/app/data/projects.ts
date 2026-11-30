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
  image: string;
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
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "bayer",
    company: "BP One Group",
    year: "2024",
    role: "fullstack",
    image: "/images/cases/bayer-case.jpg",
    accent: "#3b82f6",
    imagePosition: "50% 44%",
    tech: ["C# / .NET", "ABP Framework", "Blazor", "MudBlazor", "DDD"],
  },
  {
    id: "alexa",
    company: "BP One Group",
    year: "2024",
    role: "frontend",
    image: "/images/cases/amazon-alexa-case.jpg",
    accent: "#60a5fa",
    imagePosition: "50% 26%",
    tech: ["Next.js", "TypeScript", "React", "Tailwind CSS", "SEO"],
  },
  {
    id: "wtc",
    company: "Nova Singular",
    year: "2024",
    role: "fullstack",
    image: "/images/cases/wtcrp-case.jpg",
    accent: "#2563eb",
    imagePosition: "50% 30%",
    tech: ["C# / .NET", "Blazor Web App", "Bootstrap", "Azure DevOps", "Figma"],
  },
  {
    id: "brahma",
    company: "Nova Singular",
    year: "2024",
    role: "frontend",
    image: "/images/cases/brahma-case.jpg",
    accent: "#3b82f6",
    imagePosition: "50% 28%",
    tech: ["C# / .NET 8", "Blazor Web App", "Bootstrap", "JavaScript", "Azure DevOps"],
  },
  {
    id: "spl",
    company: "Nova Singular",
    year: "2024",
    role: "fullstack",
    image: "/images/cases/spl-case.jpg",
    accent: "#60a5fa",
    imagePosition: "50% 34%",
    tech: ["C# / .NET 10", "Blazor Web App", "Component-Based", "Bootstrap", "JavaScript", "Azure DevOps"],
  },
  {
    id: "dabi",
    company: "Nova Singular",
    year: "2024",
    role: "fullstack",
    image: "/images/cases/dabi-case.jpg",
    accent: "#2563eb",
    imagePosition: "50% 32%",
    tech: ["C#", "ASP.NET Core MVC", "Bootstrap", "JavaScript", "Azure DevOps", "Figma"],
  },
  {
    id: "terrasaltas",
    company: "Nova Singular",
    year: "2023",
    role: "fullstack",
    image: "/images/cases/terras-altas-case.jpg",
    accent: "#3b82f6",
    imagePosition: "50% 34%",
    tech: ["C#", "ASP.NET Core MVC", "JavaScript", "Bootstrap", "Azure DevOps", "Figma"],
  },
  {
    id: "kipapp",
    company: "Nova Singular",
    year: "2023",
    role: "frontend",
    image: "/images/cases/kipapp-case.jpg",
    accent: "#60a5fa",
    imagePosition: "50% 42%",
    tech: ["Figma", "UX/UI", "Design System", "UI Prototyping", "ClickUp"],
  },
  {
    id: "srmenu",
    company: "Nova Singular",
    year: "2023",
    role: "frontend",
    image: "/images/cases/sr-menu-case.jpg",
    accent: "#2563eb",
    imagePosition: "50% 34%",
    tech: ["Figma", "UX/UI", "Design System", "UI Prototyping", "ClickUp"],
  },
];
