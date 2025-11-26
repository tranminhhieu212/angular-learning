import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';

interface FormConfig {
  formTitle: string;
  sections: SectionConfig[];
}

interface SectionConfig {
  id: string;
  title: string;
  questions: QuestionConfig[];
}

interface QuestionConfig {
  id: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'textarea' | 'checkbox';
  required: boolean;
  validation?: any;
  options?: string[];
  value?: any;
}

@Injectable({
  providedIn: 'root'
})
export class DynamicFormService {
  constructor(private fb: FormBuilder) {}

  // Build form from JSON config
  buildForm(config: FormConfig): FormGroup {
    return this.fb.group({
      formTitle: [config.formTitle],
      sections: this.fb.array(
        config.sections.map(section => this.createSection(section))
      )
    });
  }

  // Create section FormGroup
  private createSection(section: SectionConfig): FormGroup {
    return this.fb.group({
      id: [section.id],
      title: [section.title],
      questions: this.fb.array(
        section.questions.map(question => this.createQuestion(question))
      )
    });
  }

  // Create question FormControl with validators
  private createQuestion(question: QuestionConfig): FormGroup {
    const validators = this.getValidators(question);

    let defaultValue: any;

    if (question.type === 'checkbox') {
      defaultValue = question.value ?? false; // undefined -> false
    } else {
      defaultValue = question.value ?? ''; // text, number, etc
    }
    
    return this.fb.group({
      id: [question.id],
      label: [question.label],
      type: [question.type],
      value: [defaultValue, validators]
    });
  }

  // Get validators from config
  private getValidators(question: QuestionConfig) {
    const validators = [];

    if (question.required) {
      validators.push(Validators.required);
    }

    if (question.validation) {
      const { minLength, maxLength, min, max, pattern } = question.validation;
      
      if (minLength) validators.push(Validators.minLength(minLength));
      if (maxLength) validators.push(Validators.maxLength(maxLength));
      if (min !== undefined) validators.push(Validators.min(min));
      if (max !== undefined) validators.push(Validators.max(max));
      if (pattern) validators.push(Validators.pattern(pattern));
    }

    return validators;
  }

  // Extract form values in clean format
  extractFormData(form: FormGroup): any {
    const sections = form.get('sections') as FormArray;
    
    return {
      formTitle: form.get('formTitle')?.value,
      sections: sections.controls.map(sectionControl => {
        const section = sectionControl as FormGroup;
        const questions = section.get('questions') as FormArray;
        
        return {
          id: section.get('id')?.value,
          title: section.get('title')?.value,
          answers: questions.controls.map(questionControl => {
            const question = questionControl as FormGroup;
            return {
              id: question.get('id')?.value,
              label: question.get('label')?.value,
              answer: question.get('value')?.value
            };
          })
        };
      })
    };
  }

  // Load saved data into form
  loadFormData(form: FormGroup, savedData: any) {
    const sections = form.get('sections') as FormArray;
    
    savedData.sections.forEach((sectionData: any, sectionIndex: number) => {
      const section = sections.at(sectionIndex) as FormGroup;
      const questions = section.get('questions') as FormArray;
      
      sectionData.answers.forEach((answer: any, questionIndex: number) => {
        const question = questions.at(questionIndex) as FormGroup;
        question.get('value')?.setValue(answer.answer);
      });
    });
  }
}