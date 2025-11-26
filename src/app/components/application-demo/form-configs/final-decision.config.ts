export const finalDecisionConfig = {
  formTitle: "Final Decision",
  sections: [
    {
      id: "review",
      title: "Application Review",
      questions: [
        {
          id: "decision",
          label: "Application Decision",
          type: "select",
          options: ["Approved", "Rejected", "Pending", "Need More Information"],
          required: true
        },
        {
          id: "positionOffered",
          label: "Position Offered",
          type: "text",
          required: false
        },
        {
          id: "salaryOffered",
          label: "Salary Offered",
          type: "number",
          required: false,
          validation: { min: 0 }
        },
        {
          id: "startDate",
          label: "Expected Start Date",
          type: "text",
          required: false
        }
      ]
    },
    {
      id: "notes",
      title: "Reviewer Notes",
      questions: [
        {
          id: "strengths",
          label: "Candidate Strengths",
          type: "textarea",
          required: false,
          validation: { maxLength: 500 }
        },
        {
          id: "concerns",
          label: "Concerns or Areas for Improvement",
          type: "textarea",
          required: false,
          validation: { maxLength: 500 }
        },
        {
          id: "finalComments",
          label: "Final Comments",
          type: "textarea",
          required: true,
          validation: { maxLength: 500 }
        }
      ]
    }
  ]
};
