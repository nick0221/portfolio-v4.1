export interface TechnicalSkill {
  category: string;
  skills: string[];
}

export const technicalSkillsData: TechnicalSkill[] = [
  {
    category: "Backend",
    skills: ["Laravel", "PHP", "REST APIs", "Node.js", "Express.js"],
  },
  {
    category: "Frontend",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Alpine.js",
      "Livewire",
      "Bootstrap",
      "jQuery",
      "Vue.js",
    ],
  },
  {
    category: "Database",
    skills: ["MySQL", "MariaDB", "SQLite", "MongoDB", "MS SQL Server"],
  },
  {
    category: "Cloud & Hosting",
    skills: ["Vercel", "AWS", "Hostinger", "Render", "Firebase", "Google Cloud"],
  },
  {
    category: "Tools & DevOps",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Linux",
      "Nginx",
      "Apache",
      "Postman",
      "VS Code",
      "PhpStorm",
      "Laravel Herd",
    ],
  },
];

export default technicalSkillsData;
