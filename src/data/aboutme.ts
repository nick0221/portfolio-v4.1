export interface AboutMe {
  name: string;
  title: string;
  headline: string;
  description: string;
  email: string;
  imageUrl?: string;
  cvUrl?: string;
  githubUsername?: string;
  linkedinUsername?: string;
  available: boolean;
  coreStack: string[];
}

export const aboutMe: AboutMe = {
  name: "Romnick S. Sevilla",
  title: "Full Stack Web Developer & DevOps Enthusiast",
  headline: "I build Laravel backends and Next.js frontends that stay fast and maintainable.",
  description:
    "Full-stack web developer with over a decade of experience designing and building modern web applications â€” from Laravel management systems to Next.js marketing sites â€” with a focus on performance, usability, and clean architecture.",
  email: "nick022190@gmail.com",
  imageUrl: "/profile-pic-v2.webp",
  githubUsername: "nick0221",
  linkedinUsername: "nickzworld",
  cvUrl: "/cv/Romnick_Sevilla_Fullstack_web_Developer.pdf",
  available: true,
  coreStack: ["Laravel", "Next.js", "React", "TypeScript", "Tailwind CSS", "MySQL"],
};
