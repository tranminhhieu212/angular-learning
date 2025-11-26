import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { DynamicFormService } from '../../../../services/dynamic-form.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-final-decision',
  templateUrl: './final-decision.component.html',
  styleUrls: ['./final-decision.component.scss']
})
export class FinalDecisionComponent implements OnInit {
  form!: FormGroup;
  config: any;
  submitted = false;
  allTabsData: any = {};

  constructor(
    private dynamicFormService: DynamicFormService,
    private message: NzMessageService
  ) {}

  ngOnInit() {
    this.config = {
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

    this.form = this.dynamicFormService.buildForm(this.config);
    this.loadAllTabsData();
  }

  loadAllTabsData() {
    const basicInfo = localStorage.getItem('basicInfo');
    const expEdu = localStorage.getItem('experienceEducation');
    const dataGather = localStorage.getItem('dataGathering');

    this.allTabsData = {
      basicInfo: basicInfo ? JSON.parse(basicInfo) : null,
      experienceEducation: expEdu ? JSON.parse(expEdu) : null,
      dataGathering: dataGather ? JSON.parse(dataGather) : null
    };
  }

  onSubmit() {
    this.submitted = true;

    if (this.form.invalid) {
      this.message.error('Please fill in all required fields correctly');
      return;
    }

    const formData = this.dynamicFormService.extractFormData(this.form);
    console.log('Final Decision Data:', formData);

    // Combine all data
    const completeApplication = {
      ...this.allTabsData,
      finalDecision: formData,
      submittedAt: new Date().toISOString()
    };

    localStorage.setItem('finalDecision', JSON.stringify(formData));
    localStorage.setItem('completeApplication', JSON.stringify(completeApplication));

    this.message.success('Application submitted successfully!');
    console.log('Complete Application:', completeApplication);
  }

  loadSavedData() {
    const savedData = localStorage.getItem('finalDecision');
    if (savedData) {
      this.dynamicFormService.loadFormData(this.form, JSON.parse(savedData));
      this.message.info('Saved data loaded successfully');
    } else {
      this.message.warning('No saved data found');
    }
  }

  clearAllData() {
    localStorage.removeItem('basicInfo');
    localStorage.removeItem('experienceEducation');
    localStorage.removeItem('dataGathering');
    localStorage.removeItem('finalDecision');
    localStorage.removeItem('completeApplication');
    this.form.reset();
    this.allTabsData = {};
    this.message.success('All application data cleared');
  }
}
