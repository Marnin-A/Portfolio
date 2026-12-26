import { Metadata } from "next";
import ProjectsContent from "@/components/page-content/projects";

export const metadata: Metadata = {
  title: "Marnin Audu | Projects",
  description: "Engineering case studies and selected software projects by Marnin Audu",
};

export default function ProjectsPage() {
  return (
    <ProjectsContent />
  );
}
