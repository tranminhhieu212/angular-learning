import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { DynamicFormService } from '../../../../services/dynamic-form.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-basic-infor',
  templateUrl: './basic-infor.component.html',
  styleUrls: ['./basic-infor.component.scss']
})
export class BasicInforComponent implements OnInit {
  form!: FormGroup;
  config: any;
  submitted = false;

  constructor(
    private dynamicFormService: DynamicFormService,
    private message: NzMessageService
  ) {}

  ngOnInit() {
    this.config = {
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

    this.form = this.dynamicFormService.buildForm(this.config);
  }

  onSubmit() {
    this.submitted = true;

    if (this.form.invalid) {
      this.message.error('Please fill in all required fields correctly');
      return;
    }

    const formData = this.dynamicFormService.extractFormData(this.form);
    console.log('Basic Info Data:', formData);

    localStorage.setItem('basicInfo', JSON.stringify(formData));
    this.message.success('Basic information saved successfully!');
  }

  loadSavedData() {
    const savedData = localStorage.getItem('basicInfo');
    if (savedData) {
      this.dynamicFormService.loadFormData(this.form, JSON.parse(savedData));
      this.message.info('Saved data loaded successfully');
    } else {
      this.message.warning('No saved data found');
    }
  }
}
