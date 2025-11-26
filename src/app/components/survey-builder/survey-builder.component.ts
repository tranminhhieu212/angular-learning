import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { SurveyService } from '../../services/survey.service';
import { SurveyConfig } from '../../models/survey.model';
import { NzMessageService } from 'ng-zorro-antd/message';
import { Router } from '@angular/router';

@Component({
  selector: 'app-survey-builder',
  templateUrl: './survey-builder.component.html',
  styleUrls: ['./survey-builder.component.scss']
})
export class SurveyBuilderComponent implements OnInit, OnDestroy {
  surveys: SurveyConfig[] = [];
  isModalVisible = false;
  jsonInput = '';
  editMode = false;
  editingSurveyId: string | null = null;

  private destroy$ = new Subject<void>();

  constructor(
    private surveyService: SurveyService,
    private message: NzMessageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.surveyService.surveys$
      .pipe(takeUntil(this.destroy$))
      .subscribe(surveys => {
        this.surveys = surveys;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  showCreateModal(): void {
    this.editMode = false;
    this.editingSurveyId = null;
    this.jsonInput = this.getDefaultSurveyTemplate();
    this.isModalVisible = true;
  }

  showEditModal(survey: SurveyConfig): void {
    this.editMode = true;
    this.editingSurveyId = survey.id;
    this.jsonInput = this.surveyService.exportSurveyToJson(survey);
    this.isModalVisible = true;
  }

  handleCancel(): void {
    this.isModalVisible = false;
    this.jsonInput = '';
  }

  handleOk(): void {
    try {
      const survey = this.surveyService.loadSurveyFromJson(this.jsonInput);

      if (this.editMode && this.editingSurveyId) {
        this.surveyService.updateSurvey(this.editingSurveyId, survey);
        this.message.success('Survey updated successfully!');
      } else {
        // Check if survey with same ID already exists
        const existingSurvey = this.surveyService.getSurveyById(survey.id);
        if (existingSurvey) {
          this.message.error('Survey with this ID already exists!');
          return;
        }
        this.surveyService.addSurvey(survey);
        this.message.success('Survey created successfully!');
      }

      this.isModalVisible = false;
      this.jsonInput = '';
    } catch (error) {
      this.message.error((error as Error).message);
    }
  }

  deleteSurvey(id: string): void {
    this.surveyService.deleteSurvey(id);
    this.message.success('Survey deleted successfully!');
  }

  previewSurvey(survey: SurveyConfig): void {
    this.surveyService.setCurrentSurvey(survey);
    this.router.navigate(['/survey-renderer']);
  }

  exportSurvey(survey: SurveyConfig): void {
    const json = this.surveyService.exportSurveyToJson(survey);
    const blob = new Blob([json], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${survey.id}.json`;
    link.click();
    window.URL.revokeObjectURL(url);
    this.message.success('Survey exported successfully!');
  }

  getTotalQuestions(survey: SurveyConfig): number {
    return survey.sections.reduce((total, section) => total + section.questions.length, 0);
  }

  loadExampleSurvey(): void {
    this.jsonInput = this.getExampleSurvey();
  }

  private getDefaultSurveyTemplate(): string {
    const template = {
      id: 'survey-' + Date.now(),
      title: 'New Survey',
      description: 'Survey description',
      sections: [
        {
          id: 'section-1',
          title: 'Section 1',
          description: 'Section description',
          order: 1,
          questions: [
            {
              id: 'q1',
              label: 'Question 1',
              type: 'text',
              placeholder: 'Enter your answer',
              order: 1,
              validations: [
                {
                  type: 'required',
                  message: 'This field is required'
                }
              ]
            }
          ]
        }
      ]
    };
    return JSON.stringify(template, null, 2);
  }

  private getExampleSurvey(): string {
    const example = {
      id: 'customer-feedback-' + Date.now(),
      title: 'Customer Feedback Survey',
      description: 'Help us improve our services',
      sections: [
        {
          id: 'personal-info',
          title: 'Personal Information',
          description: 'Tell us about yourself',
          order: 1,
          questions: [
            {
              id: 'name',
              label: 'Full Name',
              type: 'text',
              placeholder: 'Enter your full name',
              order: 1,
              validations: [
                { type: 'required', message: 'Name is required' },
                { type: 'minLength', value: 3, message: 'Name must be at least 3 characters' }
              ]
            },
            {
              id: 'email',
              label: 'Email Address',
              type: 'text',
              placeholder: 'your@email.com',
              order: 2,
              validations: [
                { type: 'required', message: 'Email is required' },
                { type: 'email', message: 'Invalid email format' }
              ]
            },
            {
              id: 'age',
              label: 'Age',
              type: 'number',
              placeholder: 'Enter your age',
              order: 3,
              validations: [
                { type: 'required', message: 'Age is required' },
                { type: 'min', value: 18, message: 'Must be at least 18 years old' },
                { type: 'max', value: 100, message: 'Invalid age' }
              ]
            }
          ]
        },
        {
          id: 'feedback',
          title: 'Feedback',
          description: 'Share your experience',
          order: 2,
          questions: [
            {
              id: 'satisfaction',
              label: 'How satisfied are you with our service?',
              type: 'select',
              order: 1,
              options: [
                { label: 'Very Satisfied', value: 5 },
                { label: 'Satisfied', value: 4 },
                { label: 'Neutral', value: 3 },
                { label: 'Dissatisfied', value: 2 },
                { label: 'Very Dissatisfied', value: 1 }
              ],
              validations: [
                { type: 'required', message: 'Please select an option' }
              ]
            },
            {
              id: 'features',
              label: 'Which features do you use?',
              type: 'checkbox',
              order: 2,
              options: [
                { label: 'Feature A', value: 'feature-a' },
                { label: 'Feature B', value: 'feature-b' },
                { label: 'Feature C', value: 'feature-c' },
                { label: 'Feature D', value: 'feature-d' }
              ]
            },
            {
              id: 'recommendation',
              label: 'Would you recommend us to others?',
              type: 'radio',
              order: 3,
              options: [
                { label: 'Definitely', value: 'yes' },
                { label: 'Probably', value: 'maybe' },
                { label: 'No', value: 'no' }
              ],
              validations: [
                { type: 'required', message: 'Please select an option' }
              ]
            },
            {
              id: 'comments',
              label: 'Additional Comments',
              type: 'textarea',
              placeholder: 'Share your thoughts...',
              order: 4,
              validations: [
                { type: 'maxLength', value: 500, message: 'Comments must be less than 500 characters' }
              ]
            }
          ]
        }
      ]
    };
    return JSON.stringify(example, null, 2);
  }
}
