export type QuestionType = 'text' | 'number' | 'select' | 'checkbox' | 'textarea' | 'radio';

export interface ValidationRule {
  type: 'required' | 'minLength' | 'maxLength' | 'min' | 'max' | 'pattern' | 'email';
  value?: any;
  message?: string;
}

export interface QuestionOption {
  label: string;
  value: string | number;
}

export interface Question {
  id: string;
  label: string;
  type: QuestionType;
  placeholder?: string;
  defaultValue?: any;
  options?: QuestionOption[];
  validations?: ValidationRule[];
  order: number;
}

export interface Section {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
  order: number;
}

export interface SurveyConfig {
  id: string;
  title: string;
  description?: string;
  sections: Section[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface SurveyResponse {
  surveyId: string;
  responseId: string;
  responses: { [key: string]: any };
  submittedAt: Date;
}
