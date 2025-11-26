export const basicInformationConfig = {
  formTitle: "Basic Information",
  sections: [
    {
      id: "personal",
      title: "Personal Information",
      questions: [
        {
          id: "fullName",
          label: "Full Name",
          type: "text",
          required: true,
          validation: { minLength: 3, maxLength: 50 }
        },
        {
          id: "email",
          label: "Email Address",
          type: "text",
          required: true,
          validation: { pattern: "^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$" }
        },
        {
          id: "phone",
          label: "Phone Number",
          type: "text",
          required: true,
          validation: { minLength: 10, maxLength: 15 }
        },
        {
          id: "dateOfBirth",
          label: "Date of Birth",
          type: "text",
          required: true
        }
      ]
    },
    {
      id: "address",
      title: "Address Information",
      questions: [
        {
          id: "street",
          label: "Street Address",
          type: "text",
          required: true
        },
        {
          id: "city",
          label: "City",
          type: "text",
          required: true
        },
        {
          id: "state",
          label: "State/Province",
          type: "text",
          required: true
        },
        {
          id: "zipCode",
          label: "Zip/Postal Code",
          type: "text",
          required: true
        }
      ]
    }
  ]
};