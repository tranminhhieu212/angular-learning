import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { DynamicFormService } from '../../../../services/dynamic-form.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-data-gather',
  templateUrl: './data-gather.component.html',
  styleUrls: ['./data-gather.component.scss']
})
export class DataGatherComponent implements OnInit {
  form!: FormGroup;
  config: any;
  submitted = false;

  constructor(
    private dynamicFormService: DynamicFormService,
    private message: NzMessageService
  ) {}

  ngOnInit() {
    this.config = {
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

    this.form = this.dynamicFormService.buildForm(this.config);
  }

  onSubmit() {
    this.submitted = true;

    if (this.form.invalid) {
      this.message.error('Please fill in all required fields correctly');
      return;
    }

    const formData = this.dynamicFormService.extractFormData(this.form);
    console.log('Data Gathering:', formData);

    localStorage.setItem('dataGathering', JSON.stringify(formData));
    this.message.success('Personal & payroll information saved successfully!');
  }

  loadSavedData() {
    const savedData = localStorage.getItem('dataGathering');
    if (savedData) {
      this.dynamicFormService.loadFormData(this.form, JSON.parse(savedData));
      this.message.info('Saved data loaded successfully');
    } else {
      this.message.warning('No saved data found');
    }
  }
}
