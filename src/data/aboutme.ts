export interface AboutMe {
  name: string;
  title: string;
  institution: string;
  description: string;
  email: string;
  imageUrl?: string;
  blogUrl?: string;
  cvUrl?: string;
  googleScholarUrl?: string;
  twitterUsername?: string;
  githubUsername?: string;
  linkedinUsername?: string;
  funDescription?: string; // Gets placed in the left sidebar
  secretDescription?: string; // Gets placed in the bottom
  altName?: string;
  institutionUrl?: string;
}

export const aboutMe: AboutMe = {
  name: "Romnick S. Sevilla",
  title: "Full Stack Web Developer & DevOps Enthusiast",
  institution: "",
  // Note that links work in the description
  description:
    "Full-stack web developer with over a decade of experience designing and building modern web applications — from Laravel management systems to Next.js marketing sites — with a focus on performance, usability, and clean architecture.",
  email: "nick022190@gmail.com",
  imageUrl: "/profile-pic.webp",
  // googleScholarUrl: "https://",
  githubUsername: "nick0221",
  linkedinUsername: "nickzworld",
  twitterUsername: "",
  // blogUrl: "https://",
  cvUrl: "/cv/Romnick_Sevilla_Fullstack_web_Developer.pdf",
  // institutionUrl: "https://www.stanford.edu",
  // altName: "Nick",
  // secretDescription: "I like dogs.",
};
