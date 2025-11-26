import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, AbstractControl, ValidatorFn } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { SurveyService } from '../../services/survey.service';
import { SurveyConfig, Section, Question, ValidationRule, SurveyResponse } from '../../models/survey.model';
import { NzMessageService } from 'ng-zorro-antd/message';
import { Router } from '@angular/router';

@Component({
  selector: 'app-survey-renderer',
  templateUrl: './survey-renderer.component.html',
  styleUrls: ['./survey-renderer.component.scss']
})
export class SurveyRendererComponent implements OnInit, OnDestroy {
  surveyConfig: SurveyConfig | null = null;
  surveyForm!: FormGroup;
  submitted = false;
  currentSectionIndex = 0;

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private surveyService: SurveyService,
    private message: NzMessageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.surveyService.currentSurvey$
      .pipe(takeUntil(this.destroy$))
      .subscribe(survey => {
        if (survey) {
          this.surveyConfig = survey;
          this.buildForm();
        } else {
          this.message.warning('No survey selected. Redirecting to survey builder...');
          setTimeout(() => this.router.navigate(['/survey-builder']), 2000);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  buildForm(): void {
    if (!this.surveyConfig) return;

    const sections = this.surveyConfig.sections
      .sort((a, b) => a.order - b.order)
      .map(section => this.createSectionFormGroup(section));

    this.surveyForm = this.fb.group({
      sections: this.fb.array(sections)
    });
  }

  createSectionFormGroup(section: Section): FormGroup {
    const questions = section.questions
      .sort((a, b) => a.order - b.order)
      .map(question => this.createQuestionFormControl(question));

    return this.fb.group({
      sectionId: [section.id],
      questions: this.fb.array(questions)
    });
  }

  createQuestionFormControl(question: Question): FormGroup {
    const validators = this.getValidators(question.validations || []);
    const defaultValue = this.getDefaultValue(question);

    return this.fb.group({
      questionId: [question.id],
      value: [defaultValue, validators]
    });
  }

  getDefaultValue(question: Question): any {
    if (question.defaultValue !== undefined) {
      return question.defaultValue;
    }

    switch (question.type) {
      case 'checkbox':
        return [];
      case 'number':
        return null;
      default:
        return '';
    }
  }

  getValidators(validations: ValidationRule[]): ValidatorFn[] {
    const validators: ValidatorFn[] = [];

    validations.forEach(validation => {
      switch (validation.type) {
        case 'required':
          validators.push(Validators.required);
          break;
        case 'email':
          validators.push(Validators.email);
          break;
        case 'minLength':
          validators.push(Validators.minLength(validation.value));
          break;
        case 'maxLength':
          validators.push(Validators.maxLength(validation.value));
          break;
        case 'min':
          validators.push(Validators.min(validation.value));
          break;
        case 'max':
          validators.push(Validators.max(validation.value));
          break;
        case 'pattern':
          validators.push(Validators.pattern(validation.value));
          break;
      }
    });

    return validators;
  }

  get sectionsFormArray(): FormArray {
    return this.surveyForm.get('sections') as FormArray;
  }

  getSectionFormGroup(index: number): FormGroup {
    return this.sectionsFormArray.at(index) as FormGroup;
  }

  getQuestionsFormArray(sectionIndex: number): FormArray {
    return this.getSectionFormGroup(sectionIndex).get('questions') as FormArray;
  }

  getQuestionFormGroup(sectionIndex: number, questionIndex: number): FormGroup {
    return this.getQuestionsFormArray(sectionIndex).at(questionIndex) as FormGroup;
  }

  getQuestionControl(sectionIndex: number, questionIndex: number): AbstractControl {
    return this.getQuestionFormGroup(sectionIndex, questionIndex).get('value') as AbstractControl;
  }

  getQuestion(sectionIndex: number, questionIndex: number): Question {
    return this.surveyConfig!.sections[sectionIndex].questions[questionIndex];
  }

  getSection(index: number): Section {
    return this.surveyConfig!.sections[index];
  }

  getErrorMessage(question: Question, control: AbstractControl): string {
    if (!control.errors) return '';

    const validation = question.validations?.find(v => {
      return control.hasError(v.type);
    });

    if (validation?.message) {
      return validation.message;
    }

    // Default error messages
    if (control.hasError('required')) return 'This field is required';
    if (control.hasError('email')) return 'Invalid email format';
    if (control.hasError('minlength')) {
      const error = control.getError('minlength');
      return `Minimum length is ${error.requiredLength}`;
    }
    if (control.hasError('maxlength')) {
      const error = control.getError('maxlength');
      return `Maximum length is ${error.requiredLength}`;
    }
    if (control.hasError('min')) {
      const error = control.getError('min');
      return `Minimum value is ${error.min}`;
    }
    if (control.hasError('max')) {
      const error = control.getError('max');
      return `Maximum value is ${error.max}`;
    }

    return 'Invalid value';
  }

  nextSection(): void {
    if (this.currentSectionIndex < this.surveyConfig!.sections.length - 1) {
      this.currentSectionIndex++;
    }
  }

  previousSection(): void {
    if (this.currentSectionIndex > 0) {
      this.currentSectionIndex--;
    }
  }

  isCurrentSectionValid(): boolean {
    const sectionFormGroup = this.getSectionFormGroup(this.currentSectionIndex);
    return sectionFormGroup.valid;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.surveyForm.invalid) {
      this.message.error('Please fill in all required fields correctly');
      this.markFormGroupTouched(this.surveyForm);
      return;
    }

    const responses = this.collectResponses();
    const surveyResponse: SurveyResponse = {
      surveyId: this.surveyConfig!.id,
      responseId: 'response-' + Date.now(),
      responses: responses,
      submittedAt: new Date()
    };

    this.surveyService.saveResponse(surveyResponse);
    this.message.success('Survey submitted successfully!');

    console.log('Survey Response:', surveyResponse);

    // Reset form
    this.submitted = false;
    this.currentSectionIndex = 0;
    this.surveyForm.reset();
  }

  collectResponses(): { [key: string]: any } {
    const responses: { [key: string]: any } = {};

    this.surveyConfig!.sections.forEach((section, sectionIndex) => {
      section.questions.forEach((question, questionIndex) => {
        const control = this.getQuestionControl(sectionIndex, questionIndex);
        responses[question.id] = control.value;
      });
    });

    return responses;
  }

  private markFormGroupTouched(formGroup: FormGroup | FormArray): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup || control instanceof FormArray) {
        this.markFormGroupTouched(control);
      }
    });
  }

  onCheckboxChange(sectionIndex: number, questionIndex: number, optionValue: any, event: any): void {
    const control = this.getQuestionControl(sectionIndex, questionIndex);
    const currentValue = control.value || [];

    if (event) {
      control.setValue([...currentValue, optionValue]);
    } else {
      control.setValue(currentValue.filter((v: any) => v !== optionValue));
    }
  }

  isCheckboxChecked(sectionIndex: number, questionIndex: number, optionValue: any): boolean {
    const control = this.getQuestionControl(sectionIndex, questionIndex);
    const currentValue = control.value || [];
    return currentValue.includes(optionValue);
  }

  backToBuilder(): void {
    this.router.navigate(['/survey-builder']);
  }

  hasRequiredValidation(question: Question): boolean {
    return question.validations?.some(v => v.type === 'required') || false;
  }
}
