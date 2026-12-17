export interface Experience {
  date: string;
  title: string;
  company: string;
  description: string[];
  companyUrl?: string;
}

export const experienceData: Experience[] = [
  {
    date: "Sept 2023 — Present",
    title: "Full Stack Web Developer",
    company: "Freelance",
    description: [
      "Delivered full-stack web applications for clients across various industries, from business management systems to portfolio and marketing sites.",
      "Built full-stack web applications using Laravel, Livewire, Alpine.js and Tailwind CSS, focusing on performance, usability, and responsive design.",
      "Collaborated closely with clients to translate business requirements into scalable, modern web solutions.",
      "Projects include custom dashboards, portfolio sites, and business management systems — details and screenshots are in the work section above.",
    ],
  },
  {
    date: "Jul 2016 — Sep 2023",
    title: "Market Programmer",
    company: "Yamaha Motor Philippines Inc.",
    companyUrl: "https://www.yamaha-motor.com.ph",
    description: [
      "Developed an online Management Information System tailored for a specific department's internal processes, focusing on managing and profiling critical information.",
      "Revamped the existing Time Commitment Service (TCS) system into a standalone, web-based application for better performance and accessibility.",
      "Ensured data accuracy and consistency across multiple systems, and conducted data analysis and reporting for the project.",
      "Collaborated with cross-functional teams to align shop operations with company objectives.",
    ],
  },
  {
    date: "Oct 2014 — Jul 2016",
    title: "Junior Programmer",
    company: "ICLICK DIGISHOP INC.",
    companyUrl: "https://www.facebook.com/iclickdigishop/",
    description: [
      "Developed a custom web application integrated with NetSuite Cloud ERP using the NetSuite PHP Toolkit API.",
      "Supported and maintained NetSuite Cloud accounts, ensuring smooth ERP operations.",
      "Generated and analyzed reports based on collected data to aid business decisions.",
    ],
  },
];
