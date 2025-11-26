# Survey Builder - Quick Start Guide

## Run the Application

```bash
npm start
# or
ng serve
```

Visit `http://localhost:4200` and click on **Survey Builder**.

## Create Your First Survey - 3 Steps

### Step 1: Click "Create Survey"

### Step 2: Copy and Paste This Template

```json
{
  "id": "my-first-survey",
  "title": "My First Survey",
  "description": "A simple survey to get started",
  "sections": [
    {
      "id": "section-1",
      "title": "Basic Information",
      "order": 1,
      "questions": [
        {
          "id": "name",
          "label": "What is your name?",
          "type": "text",
          "placeholder": "Enter your name",
          "order": 1,
          "validations": [
            { "type": "required", "message": "Name is required" }
          ]
        },
        {
          "id": "rating",
          "label": "How would you rate this app?",
          "type": "select",
          "order": 2,
          "options": [
            { "label": "Excellent", "value": 5 },
            { "label": "Good", "value": 4 },
            { "label": "Average", "value": 3 },
            { "label": "Poor", "value": 2 }
          ],
          "validations": [
            { "type": "required", "message": "Rating is required" }
          ]
        }
      ]
    }
  ]
}
```

### Step 3: Click "Save" and then "Preview"

That's it! You've created your first survey.

## Key Concepts

### 1. **Two-Layer FormArray Structure**

```
SurveyForm (FormGroup)
  └─ Sections (FormArray)
      └─ Questions (FormArray)
          └─ Question Value (FormControl)
```

### 2. **Field Types Available**

- `text` - Text input
- `number` - Number input
- `select` - Dropdown
- `radio` - Radio buttons
- `checkbox` - Multiple selection
- `textarea` - Multi-line text

### 3. **Validation Types**

- `required` - Field cannot be empty
- `email` - Must be valid email
- `minLength` - Minimum text length
- `maxLength` - Maximum text length
- `min` - Minimum number value
- `max` - Maximum number value
- `pattern` - Regex pattern

## Example Templates

Check the `survey-templates/` folder for ready-to-use examples:
- `simple-contact-form.json` - Basic contact form
- `example-survey.json` - Comprehensive customer feedback survey

## Learning Objectives

This project teaches you:

✅ **FormArray** - Managing dynamic form controls
✅ **Nested FormGroups** - Complex form structures
✅ **Dynamic Validators** - Validation based on config
✅ **RxJS** - Reactive state management
✅ **Services** - Business logic separation
✅ **LocalStorage** - Data persistence
✅ **TypeScript Interfaces** - Type safety
✅ **Component Communication** - Service-based data sharing

## Next Steps

1. Explore the existing templates
2. Modify a template and create your own survey
3. Try all different question types
4. Add custom validations
5. Create a multi-section survey

For detailed documentation, see [SURVEY_BUILDER_GUIDE.md](./SURVEY_BUILDER_GUIDE.md)

Happy coding! 🚀
