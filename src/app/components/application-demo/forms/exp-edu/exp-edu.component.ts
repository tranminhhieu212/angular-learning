import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { DynamicFormService } from '../../../../services/dynamic-form.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-exp-edu',
  templateUrl: './exp-edu.component.html',
  styleUrls: ['./exp-edu.component.scss']
})
export class ExpEduComponent implements OnInit {
  form!: FormGroup;
  config: any;
  submitted = false;

  constructor(
    private dynamicFormService: DynamicFormService,
    private message: NzMessageService
  ) {}

  ngOnInit() {
    this.config = {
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

    this.form = this.dynamicFormService.buildForm(this.config);
  }

  onSubmit() {
    this.submitted = true;

    if (this.form.invalid) {
      this.message.error('Please fill in all required fields correctly');
      return;
    }

    const formData = this.dynamicFormService.extractFormData(this.form);
    console.log('Experience & Education Data:', formData);

    localStorage.setItem('experienceEducation', JSON.stringify(formData));
    this.message.success('Experience & education saved successfully!');
  }

  loadSavedData() {
    const savedData = localStorage.getItem('experienceEducation');
    if (savedData) {
      this.dynamicFormService.loadFormData(this.form, JSON.parse(savedData));
      this.message.info('Saved data loaded successfully');
    } else {
      this.message.warning('No saved data found');
    }
  }
}
