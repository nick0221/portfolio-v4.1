export enum Section {
  Work = "Work",
  Experience = "Experience",
  Skills = "Skills",
  Certification = "Certification",
  Education = "Education",
  Contact = "Contact",
}

export const sectionOrder = [
  Section.Work,
  Section.Experience,
  Section.Skills,
  Section.Certification,
  Section.Education,
  Section.Contact,
];

export const sectionIds: Record<Section, string> = {
  [Section.Work]: "work",
  [Section.Experience]: "experience",
  [Section.Skills]: "skills",
  [Section.Certification]: "certifications",
  [Section.Education]: "education",
  [Section.Contact]: "contact",
};

export const sectionLabels: Record<Section, string> = {
  [Section.Work]: "Work",
  [Section.Experience]: "Experience",
  [Section.Skills]: "Skills",
  [Section.Certification]: "Certifications",
  [Section.Education]: "Education",
  [Section.Contact]: "Contact",
};
