export interface Experience {
  date: string;
  title: string;
  company: string;
  description: string[];
  companyUrl?: string;
}

export const experienceData: Experience[] = [
  {
    date: "Sept 2023 – Present",
    title: "Full Stack Web Developer",
    company: "Freelance",
    description: [
      "Delivered full-stack web applications for clients across various industries, from business management systems to portfolio and marketing sites.",
      "Built full-stack web applications using Laravel, Livewire, Alpine.js and Tailwind CSS, focusing on performance, usability, and responsive design.",
      "Collaborated closely with clients to translate business requirements into scalable, modern web solutions.",
      "Projects showcase a mix of custom dashboards, portfolio sites, and business management systems — full details and screenshots are available in the portfolio section above.",
    ],

    companyUrl: "",
  },

  {
    date: "Jul 2016 – Sep 2023",
    title: "Market Programmer",
    company: "Yamaha Motor Philippines Inc.",
    description: [
      "Developed an online Management Information System tailored for a specific department’s internal processes, focusing on managing and profiling critical information.",
      "Revamped the existing Time Commitment Service (TCS) system into a standalone, web-based application for better performance and accessibility.",
      "Supported the TCS project by:",
      "Ensuring data accuracy and consistency across multiple systems.",
      "Conducting data analysis and reporting for the project.",
      "Collaborating with cross-functional teams to align shop operations with company objectives.",
    ],

    companyUrl: "https://www.yamaha-motor.com.ph",
  },

  {
    date: "Oct 2014 – Jul 2016",
    title: "Junior Programmer",
    company: "ICLICK DIGISHOP INC.",
    description: [
      "Developed a custom web application integrated with NetSuite Cloud ERP using the NetSuite PHP Toolkit API.",
      "Supports and maintains NetSuite Cloud accounts, ensuring smooth ERP operations.",
      "Generated and analyzed reports based on collected data to aid business decisions.",
    ],

    companyUrl: "https://www.facebook.com/iclickdigishop/",
  },
];
