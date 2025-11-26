import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormArray } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { DynamicFormService } from '../form-builder/dynamic-form.service';
import { NzCardModule } from "ng-zorro-antd/card";
import { NzGridModule } from "ng-zorro-antd/grid";
import { NzSelectModule } from "ng-zorro-antd/select";
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCollapseModule } from 'ng-zorro-antd/collapse';

@Component({
  selector: 'app-application-dynamic-form',
  standalone: true,
  templateUrl: './dynamic-form.component.html',
  styleUrls: ['./dynamic-form.component.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzCardModule,
    NzGridModule,
    NzSelectModule,
    NzFormModule,
    NzInputModule,
    NzInputNumberModule,
    NzCheckboxModule,
    NzButtonModule,
    NzCollapseModule
  ]
})
export class DynamicFormComponent implements OnInit {
  @Input() config: any;
  @Input() storageKey: string = 'formData';
  @Input() showAllData: boolean = false;

  form!: FormGroup;
  submitted = false;
  allTabsData: any = {};

  constructor(
    private dynamicFormService: DynamicFormService,
    private message: NzMessageService
  ) {}

  ngOnInit() {
    // Ensure config is provided
    if (!this.config) {
      console.error('No config provided to dynamic-form component');
      return;
    }

    // Build form from config
    this.form = this.dynamicFormService.buildForm(this.config);

    // Load all tabs data if showAllData is enabled (for Final Decision tab)
    if (this.showAllData) {
      this.loadAllTabsData();
    }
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

    // Save to localStorage using the provided storageKey
    localStorage.setItem(this.storageKey, JSON.stringify(formData));

    // If this is the final decision tab, save complete application
    if (this.showAllData) {
      const completeApplication = {
        ...this.allTabsData,
        finalDecision: formData,
        submittedAt: new Date().toISOString()
      };
      localStorage.setItem('completeApplication', JSON.stringify(completeApplication));
      this.message.success('Application submitted successfully!');
      console.log('Complete Application:', completeApplication);
    } else {
      this.message.success('Form submitted successfully!');
    }

    this.submitted = false;
  }

  loadSavedData() {
    const savedData = localStorage.getItem(this.storageKey);
    if (savedData) {
      this.dynamicFormService.loadFormData(this.form, JSON.parse(savedData));
      this.message.info('Saved data loaded successfully');
    } else {
      this.message.warning('No saved data found');
    }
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