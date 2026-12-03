import type { Metadata } from "next";
import ProjectsCatalogContent from "../components/ProjectsCatalogContent";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore the production platforms, B2B web systems, landing pages, and UI projects built by Joji Ariki.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return <ProjectsCatalogContent />;
}
