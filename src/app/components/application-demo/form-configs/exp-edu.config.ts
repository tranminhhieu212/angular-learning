export const experienceEducationConfig = {
  formTitle: "Experience & Education",
  sections: [
    {
      id: "education",
      title: "Educational Background",
      questions: [
        {
          id: "highestDegree",
          label: "Highest Degree",
          type: "select",
          options: ["High School", "Associate", "Bachelor's", "Master's", "PhD"],
          required: true
        },
        {
          id: "university",
          label: "University/School Name",
          type: "text",
          required: true
        },
        {
          id: "fieldOfStudy",
          label: "Field of Study",
          type: "text",
          required: true
        },
        {
          id: "graduationYear",
          label: "Graduation Year",
          type: "number",
          required: true,
          validation: { min: 1950, max: 2030 }
        }
      ]
    },
    {
      id: "experience",
      title: "Work Experience",
      questions: [
        {
          id: "yearsOfExperience",
          label: "Years of Experience",
          type: "number",
          required: true,
          validation: { min: 0, max: 50 }
        },
        {
          id: "currentCompany",
          label: "Current/Last Company",
          type: "text",
          required: false
        },
        {
          id: "currentPosition",
          label: "Current/Last Position",
          type: "text",
          required: false
        },
        {
          id: "responsibilities",
          label: "Key Responsibilities",
          type: "textarea",
          required: false,
          validation: { maxLength: 500 }
        }
      ]
    },
    {
      id: "skills",
      title: "Skills & Certifications",
      questions: [
        {
          id: "technicalSkills",
          label: "Technical Skills",
          type: "textarea",
          required: true,
          validation: { maxLength: 300 }
        },
        {
          id: "certifications",
          label: "Certifications",
          type: "textarea",
          required: false,
          validation: { maxLength: 300 }
        }
      ]
    }
  ]
};
