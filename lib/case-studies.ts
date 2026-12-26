export interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  summary: string;
  sections: { title: string; body: string }[];
  technologies: string[];
}
export const caseStudies: CaseStudy[] = [
  {
    slug: "platform-release-engineering",
    title: "NexDiscovery — Platform & Release Engineering",
    category: "Platform engineering",
    summary: "Improving release automation, container delivery and operational workflows while keeping security verification intact.",
    technologies: ["AWS", "Linux", "Docker", "GitHub Actions"],
    sections: [
      { title: "Problem", body: "Delivering an AI-powered data intelligence platform involves coordinating tests, security checks, container builds and deployment across environments. Slow or fragile release paths increase the effort required to ship fixes and features." },
      { title: "Engineering decisions", body: "I worked on automating release checks and deployments, separating resource-intensive build work when CI runners encountered storage pressure, and preserving verification of the artifacts being delivered. The trade-off is balancing parallelism against setup cost, reproducibility and release evidence." },
      { title: "What I implemented", body: "Automated testing, vulnerability scanning and deployments; addressed runner capacity constraints in AWS Marketplace delivery; documented release and operational workflows." },
      { title: "Outcome", body: "The release process was reported to decrease from nearly two hours to around one hour. The exact comparison depends on the workflow and run conditions; continued measurement is needed to establish a representative baseline." },
    ],
  },
  {
    slug: "observability-reliability",
    title: "NexDiscovery — Observability & Reliability",
    category: "Systems reliability",
    summary: "Making API and connector health observable and validating that restored data is structurally usable.",
    technologies: ["Grafana", "Neo4j", "Docker", "Linux"],
    sections: [
      { title: "Problem", body: "A service can appear available while a user-facing workflow fails. Similarly, a successful backup does not establish that the recovered database is usable." },
      { title: "Engineering decisions", body: "I approached monitoring around operational workflows and added structural validation for recovery. Targeted checks are useful when they catch meaningful discrepancies without hiding failures behind a single aggregate health status." },
      { title: "What I implemented", body: "Created Grafana dashboards for API performance and connector health; extended Neo4j recovery checks to verify schema constraints, indexes and recovery markers. Tested checks against deliberately introduced discrepancies in isolated restores." },
      { title: "Outcome and next steps", body: "The dashboards support investigation of service and connector health, while recovery checks give operators additional evidence of restore integrity. Fleet-wide visibility, external probes and data freshness are further areas to evaluate; measured production recovery targets are not claimed here." },
    ],
  },
];
