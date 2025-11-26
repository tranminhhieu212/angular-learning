export const dataGatheringConfig = {
  formTitle: "Personal & Payroll Information",
  sections: [
    {
      id: "personal",
      title: "Personal Details",
      questions: [
        {
          id: "maritalStatus",
          label: "Marital Status",
          type: "select",
          options: ["Single", "Married", "Divorced", "Widowed"],
          required: true
        },
        {
          id: "emergencyContact",
          label: "Emergency Contact Name",
          type: "text",
          required: true
        },
        {
          id: "emergencyPhone",
          label: "Emergency Contact Phone",
          type: "text",
          required: true,
          validation: { minLength: 10, maxLength: 15 }
        },
        {
          id: "hasDisability",
          label: "Do you have any disability that requires accommodation?",
          type: "checkbox",
          required: false,
          value: false
        }
      ]
    },
    {
      id: "payroll",
      title: "Payroll Information",
      questions: [
        {
          id: "bankName",
          label: "Bank Name",
          type: "text",
          required: true
        },
        {
          id: "accountNumber",
          label: "Account Number",
          type: "text",
          required: true
        },
        {
          id: "routingNumber",
          label: "Routing Number",
          type: "text",
          required: true
        },
        {
          id: "taxId",
          label: "Tax ID / SSN (Last 4 digits)",
          type: "text",
          required: true,
          validation: { minLength: 4, maxLength: 4 }
        }
      ]
    },
    {
      id: "preferences",
      title: "Work Preferences",
      questions: [
        {
          id: "workSchedule",
          label: "Preferred Work Schedule",
          type: "select",
          options: ["Full-time", "Part-time", "Contract", "Flexible"],
          required: true
        },
        {
          id: "remoteWork",
          label: "Interested in remote work?",
          type: "checkbox",
          required: false,
          value: false
        },
        {
          id: "startDate",
          label: "Preferred Start Date",
          type: "text",
          required: true
        },
        {
          id: "additionalInfo",
          label: "Additional Information",
          type: "textarea",
          required: false,
          validation: { maxLength: 500 }
        }
      ]
    }
  ]
};
