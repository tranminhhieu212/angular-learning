# Survey Builder Feature Guide

This guide explains the Survey Builder feature - a comprehensive learning project demonstrating advanced Angular concepts including JSON configuration, FormArray, dynamic forms, and reactive programming.

## Features Implemented

### 1. **JSON-Based Configuration**
- Load survey structure from JSON files
- Define sections, questions, and validation rules declaratively
- Import/Export surveys as JSON

### 2. **Two-Layer Architecture**
- **Sections (FormArray)**: Top-level organization of survey content
- **Questions (FormArray)**: Nested within sections, each with dynamic controls

### 3. **Multiple Field Types**
- Text input
- Number input
- Textarea
- Select dropdown
- Radio buttons
- Checkboxes

### 4. **Dynamic Validation**
- Required fields
- Email validation
- Min/Max length
- Min/Max value
- Custom error messages per validation rule

### 5. **Save/Load Functionality**
- LocalStorage persistence
- Save survey configurations
- Save user responses
- Load and edit existing surveys

## File Structure

```
src/app/
├── models/
│   └── survey.model.ts              # TypeScript interfaces for survey structure
├── services/
│   └── survey.service.ts            # Service for CRUD operations and state management
├── components/
│   ├── survey-builder/              # Survey management interface
│   │   ├── survey-builder.component.ts
│   │   ├── survey-builder.component.html
│   │   └── survey-builder.component.scss
│   └── survey-renderer/             # Dynamic form renderer
│       ├── survey-renderer.component.ts
│       ├── survey-renderer.component.html
│       └── survey-renderer.component.scss
```

## How to Use

### 1. Access the Survey Builder

Navigate to the home page and click on the **"Survey Builder"** card (purple gradient).

### 2. Create a New Survey

1. Click the **"Create Survey"** button
2. You'll see a JSON editor with a default template
3. Click **"Load Example Survey"** to see a complete example
4. Customize the JSON to define your survey structure
5. Click **"Save"** to create the survey

### 3. Survey JSON Structure

```json
{
  "id": "unique-survey-id",
  "title": "Survey Title",
  "description": "Survey description",
  "sections": [
    {
      "id": "section-1",
      "title": "Section Title",
      "description": "Section description",
      "order": 1,
      "questions": [
        {
          "id": "question-1",
          "label": "Question Label",
          "type": "text",
          "placeholder": "Placeholder text",
          "order": 1,
          "validations": [
            {
              "type": "required",
              "message": "This field is required"
            },
            {
              "type": "minLength",
              "value": 3,
              "message": "Minimum 3 characters"
            }
          ]
        }
      ]
    }
  ]
}
```

### 4. Question Types

#### Text Input
```json
{
  "id": "name",
  "label": "Full Name",
  "type": "text",
  "placeholder": "Enter your name",
  "order": 1
}
```

#### Number Input
```json
{
  "id": "age",
  "label": "Age",
  "type": "number",
  "placeholder": "Enter your age",
  "order": 2,
  "validations": [
    { "type": "min", "value": 18, "message": "Must be 18+" },
    { "type": "max", "value": 100, "message": "Invalid age" }
  ]
}
```

#### Select Dropdown
```json
{
  "id": "country",
  "label": "Country",
  "type": "select",
  "order": 3,
  "options": [
    { "label": "USA", "value": "us" },
    { "label": "Canada", "value": "ca" },
    { "label": "UK", "value": "uk" }
  ]
}
```

#### Radio Buttons
```json
{
  "id": "gender",
  "label": "Gender",
  "type": "radio",
  "order": 4,
  "options": [
    { "label": "Male", "value": "male" },
    { "label": "Female", "value": "female" },
    { "label": "Other", "value": "other" }
  ]
}
```

#### Checkboxes
```json
{
  "id": "interests",
  "label": "Interests",
  "type": "checkbox",
  "order": 5,
  "options": [
    { "label": "Sports", "value": "sports" },
    { "label": "Music", "value": "music" },
    { "label": "Reading", "value": "reading" }
  ]
}
```

#### Textarea
```json
{
  "id": "comments",
  "label": "Comments",
  "type": "textarea",
  "placeholder": "Enter your comments",
  "order": 6,
  "validations": [
    { "type": "maxLength", "value": 500, "message": "Max 500 characters" }
  ]
}
```

### 5. Validation Types

| Type | Description | Requires Value | Example |
|------|-------------|----------------|---------|
| `required` | Field must have a value | No | `{ "type": "required" }` |
| `email` | Must be valid email format | No | `{ "type": "email" }` |
| `minLength` | Minimum string length | Yes | `{ "type": "minLength", "value": 3 }` |
| `maxLength` | Maximum string length | Yes | `{ "type": "maxLength", "value": 100 }` |
| `min` | Minimum numeric value | Yes | `{ "type": "min", "value": 0 }` |
| `max` | Maximum numeric value | Yes | `{ "type": "max", "value": 100 }` |
| `pattern` | Regex pattern match | Yes | `{ "type": "pattern", "value": "^[0-9]+$" }` |

### 6. Preview and Fill Out Survey

1. From the Survey Builder, click **"Preview"** on any survey card
2. You'll be taken to the Survey Renderer
3. Fill out the form section by section
4. Use **"Next"** and **"Previous"** buttons to navigate
5. Submit the survey when complete
6. Responses are saved to LocalStorage

### 7. Edit Existing Survey

1. Click **"Edit"** on any survey card
2. Modify the JSON configuration
3. Click **"Save"** to update

### 8. Export Survey

1. Click **"Export"** on any survey card
2. A JSON file will be downloaded
3. You can share this file with others or use it as a backup

### 9. Delete Survey

1. Click **"Delete"** on any survey card
2. Confirm the deletion
3. The survey and all its responses will be removed

## Key Learning Concepts

### 1. **FormArray for Dynamic Forms**
The survey uses nested FormArrays:
```typescript
// Section level FormArray
this.surveyForm = this.fb.group({
  sections: this.fb.array([...])
});

// Question level FormArray within each section
createSectionFormGroup(section: Section): FormGroup {
  return this.fb.group({
    questions: this.fb.array([...])
  });
}
```

### 2. **Dynamic Validators**
Validators are created dynamically based on JSON config:
```typescript
getValidators(validations: ValidationRule[]): ValidatorFn[] {
  return validations.map(v => {
    switch(v.type) {
      case 'required': return Validators.required;
      case 'email': return Validators.email;
      // ... more validators
    }
  });
}
```

### 3. **RxJS State Management**
Using BehaviorSubject for reactive state:
```typescript
private surveysSubject = new BehaviorSubject<SurveyConfig[]>([]);
public surveys$ = this.surveysSubject.asObservable();
```

### 4. **Type-Safe Models**
Strong typing throughout the application:
```typescript
export interface SurveyConfig {
  id: string;
  title: string;
  description?: string;
  sections: Section[];
}
```

### 5. **LocalStorage Persistence**
Automatic save/load from browser storage:
```typescript
saveSurveysToStorage(): void {
  localStorage.setItem('surveys', JSON.stringify(this.surveysSubject.value));
}
```

## Advanced Features to Explore

1. **Conditional Questions**: Show/hide questions based on previous answers
2. **File Upload**: Add file upload question type
3. **Multi-Page Forms**: Implement pagination within sections
4. **Response Analytics**: Visualize survey responses with charts
5. **Export to PDF**: Generate PDF reports of responses
6. **Template Library**: Create reusable question templates
7. **Drag & Drop Builder**: Visual survey builder instead of JSON
8. **Real-time Validation**: Validate as user types
9. **Auto-save**: Save form progress automatically
10. **Branching Logic**: Skip sections based on answers

## Troubleshooting

### Survey Not Showing in Renderer
- Ensure you clicked "Preview" from the Survey Builder
- Check browser console for errors
- Verify the survey JSON structure is valid

### Validation Not Working
- Check that validations array is properly formatted
- Ensure validation types match supported types
- Custom error messages are optional

### Data Not Persisting
- Check browser LocalStorage is enabled
- Clear LocalStorage if data seems corrupted: `localStorage.clear()`
- Check browser console for storage errors

## Example Use Cases

1. **Customer Feedback**: Collect product feedback with ratings and comments
2. **Event Registration**: Register attendees with personal info and preferences
3. **Job Application**: Multi-section form with work history and skills
4. **Research Survey**: Academic research with various question types
5. **Health Assessment**: Medical questionnaire with conditional logic

## Next Steps

Try building these surveys to practice:
1. A simple contact form (1 section, 4 questions)
2. A customer satisfaction survey (2 sections, 8 questions)
3. A comprehensive job application (4+ sections, 15+ questions)

Happy Learning! 🚀