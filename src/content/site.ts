import type { NavLink, SocialLink } from "./types";

export const site = {
  name: "Jay",
  fullName: "Abhijay Nair",
  /** Each string renders as its own paragraph. */
  about: [
    "I hold a Master's degree in Computer Science with a specialization in Artificial Intelligence, having graduated in May 2024. My studies encompassed a broad range of Computer Vision applications, particularly in depth and pose estimation, generative AI and AI detection utilizing the frequency spectrum.",
    "Additionally, I have a keen interest in metaheuristics and optimization algorithms, which I have explored through various projects and academic pursuits.",
  ],
};

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];

export const socialLinks: SocialLink[] = [
  { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/abhijaynair" },
  { platform: "github", label: "GitHub", href: "https://github.com/AbhijayNair" },
  { platform: "instagram", label: "Instagram", href: "https://instagram.com/abhijaynair" },
];
