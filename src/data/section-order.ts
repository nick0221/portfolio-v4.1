export enum Section {
  Education = "Education",
  Experience = "Experience",
  Portfolio = "Portfolio",
  technical = "Techstacks",
  Certification = "Certification",
  Contact = "Contact",
}

export const sectionOrder = [
  Section.Education,
  Section.Experience,
  Section.technical,
  Section.Portfolio,
  Section.Certification,
  Section.Contact,
];

export const sectionIds: Record<Section, string> = {
  [Section.Education]: "education",
  [Section.Experience]: "experience",
  [Section.technical]: "techStacks",
  [Section.Portfolio]: "portfolio",
  [Section.Certification]: "certifications",
  [Section.Contact]: "contact",
};

export const sectionLabels: Record<Section, string> = {
  [Section.Education]: "Education",
  [Section.Experience]: "Experience",
  [Section.technical]: "Tech Stacks",
  [Section.Portfolio]: "Portfolio",
  [Section.Certification]: "Certifications",
  [Section.Contact]: "Contact",
};
