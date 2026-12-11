import type { Experience } from "./types";

/** Listed in display order (most recent first). */
export const experience: Experience[] = [
    {
    kind: "work",
    organization: "SoFi Technologies, Inc.",
    role: "Software Engineer",
    period: "2025–Present",
    location: "Helena, Montana",
    highlights: [
      `Build Java and Kotlin services, GraphQl APIs, and gRPC integrations for digital lending platforms`,
      `Design resilient distributed workflows, service-level error handling, and automated testing to streamline agent-driven processes`,
      `Define observability standards and telemetry strategies that make distributed systems measurable and resilient at scale`,
    ],
    tags: ["Kotlin", "TypeScript", "Next.js", "gRPC", "Temporal"],
  },
  {
    kind: "work",
    organization: "IngenID LLC",
    role: "Software Engineer",
    period: "2024–2025",
    location: "Rochester, New York",
    highlights: [
      "Leveraged Google Cloud and Firebase Cloud Messaging voice authentication requests to a target user device.",
      "Achieved a significant reduction in prototyping sprint for Deep Learning models by utilizing Python and Docker to streamline the CI/CD process.",
    ],
    tags: ["Flutter", "React", "Docker"],
  },
  {
    kind: "work",
    organization: "IngenID LLC",
    role: "Software Engineer Intern",
    period: "2022–2023",
    location: "Rochester, New York",
    highlights: [
      "Containerized the previously built websites using Docker and wrote new RESTful APIs to serve backend functionalities.",
      "Created a no-code drag-and-drop plugin for their voice authentication system to be deployed on the Bubble.io platform.",
      "Developed a cross-platform mobile app to augment their supported platforms to perform voice authentication (from the previous IVR and WebRTC-based systems).",
      "Redesigned their internal tools architecture and developed websites using the MERN stack.",
    ],
    tags: ["React", "Docker", "MongoDB"],
  },
  {
    kind: "work",
    organization: "Tata Consultancy Services Ltd.",
    role: "Assistant Systems Engineer",
    period: "2021",
    location: "Mumbai, India",
    highlights: [
      "Tested and debugged a .Net-based system, successfully resolving a significant data discrepancy issue and saving over 35 hours of manual data correction processes undertaken every quarter.",
      "Initiated root cause analysis and drafted standard operating procedures for resolving 100+ issues encountered by users and other associates.",
    ],
    tags: ["SQL", "GitLab", "Excel"],
  },
  {
    kind: "education",
    organization: "Rochester Institute of Technology",
    role: "Master of Science in Computer Science",
    period: "2021–2024",
    location: "Rochester, New York",
    highlights: [
      "Relevant Coursework: Artificial Intelligence, Computer Vision, Machine Learning, Deep Learning Security, Biologically-Inspired Machine Learning",
    ],
  },
  {
    kind: "education",
    organization: "University of Mumbai",
    role: "Bachelor of Engineering in Computer Engineering",
    period: "2016–2020",
    location: "Mumbai, India",
    highlights: [
      "Researched and published a deep learning pipeline that classifies people based on their gait pattern.",
      "Relevant Coursework: Artificial Intelligence and Soft Computing, Machine Learning, Cloud Computing",
    ],
  },
];
