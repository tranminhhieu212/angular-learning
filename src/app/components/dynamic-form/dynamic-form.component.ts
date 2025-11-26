import { Component, OnInit } from '@angular/core';
import { FormGroup, FormArray } from '@angular/forms';
import { DynamicFormService } from '../../services/dynamic-form.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-dynamic-form',
  templateUrl: './dynamic-form.component.html',
  styleUrls: ['./dynamic-form.component.scss']
})
export class DynamicFormComponent implements OnInit {
  form!: FormGroup;
  config: any;
  submitted = false;

  constructor(
    private dynamicFormService: DynamicFormService,
    private message: NzMessageService
  ) {}

  ngOnInit() {
    // Load config from JSON
    this.config = {
      formTitle: "Customer Survey",
      sections: [
        {
          id: "personal",
          title: "Personal Information",
          questions: [
            {
              id: "name",
              label: "Full Name",
              type: "text",
              required: true,
              validation: { minLength: 3, maxLength: 50 }
            },
            {
              id: "email",
              label: "Email",
              type: "text",
              required: true,
              validation: { pattern: "^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$" }
            },
            {
              id: "age",
              label: "Age",
              type: "number",
              required: true,
              validation: { min: 18, max: 100 }
            }
          ]
        },
        {
          id: "experience",
          title: "Experience",
          questions: [
            {
              id: "rating",
              label: "Rate our service",
              type: "select",
              options: ["Excellent", "Good", "Fair", "Poor"],
              required: true
            },
            {
              id: "recommend",
              label: "Would you recommend us?",
              type: "checkbox",
              required: false, 
              value: false
            },
            {
              id: "comments",
              label: "Additional Comments",
              type: "textarea",
              required: false,
              validation: { maxLength: 500 }
            }
          ]
        },
        {
          id: "education", title: "Education", questions: [
            {
              id: "university",
              label: "What your school?",
              type: "text",
              required: false
            },
            {
              id: "graduated",
              label: "Are you graduated?",
              type: "checkbox",
              required: false
            }
          ]
        }
      ]
    };

    // Build form from config
    this.form = this.dynamicFormService.buildForm(this.config);
  }

  get sections(): FormArray {
    return this.form.get('sections') as FormArray;
  }

  getQuestions(sectionIndex: number): FormArray {
    return this.sections.at(sectionIndex).get('questions') as FormArray;
  }

  getQuestionConfig(sectionIndex: number, questionIndex: number) {
    return this.config.sections[sectionIndex].questions[questionIndex];
  }

  onSubmit() {
    this.submitted = true;

    if (this.form.invalid) {
      console.log('Form invalid');
      this.markFormGroupTouched(this.form);
      this.message.error('Please fill in all required fields correctly');
      return;
    }

    const formData = this.dynamicFormService.extractFormData(this.form);
    console.log('Form Data:', formData);

    // Save to localStorage
    localStorage.setItem('surveyData', JSON.stringify(formData));
    this.message.success('Form submitted successfully!');
    this.submitted = false;
  }

  loadSavedData() {
    const savedData = localStorage.getItem('surveyData');
    if (savedData) {
      this.dynamicFormService.loadFormData(this.form, JSON.parse(savedData));
      this.message.info('Saved data loaded successfully');
    } else {
      this.message.warning('No saved data found');
    }
  }

  private markFormGroupTouched(formGroup: FormGroup | FormArray) {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup || control instanceof FormArray) {
        this.markFormGroupTouched(control);
      }
    });
  }
}