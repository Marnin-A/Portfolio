import { Metadata } from "next";
import ExperienceContent from "@/components/page-content/experience";

export const metadata: Metadata = {
  title: "Marnin Audu | Career Blueprint",
  description: "Marnin Audu's software and platform engineering experience and education",
};

export default function ExperiencePage() {
  return (
    <ExperienceContent />
  );
}
