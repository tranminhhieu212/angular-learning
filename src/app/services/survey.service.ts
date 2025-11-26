import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { SurveyConfig, SurveyResponse } from '../models/survey.model';

@Injectable({
  providedIn: 'root'
})
export class SurveyService {
  private surveysSubject = new BehaviorSubject<SurveyConfig[]>([]);
  public surveys$ = this.surveysSubject.asObservable();

  private currentSurveySubject = new BehaviorSubject<SurveyConfig | null>(null);
  public currentSurvey$ = this.currentSurveySubject.asObservable();

  private responsesSubject = new BehaviorSubject<SurveyResponse[]>([]);
  public responses$ = this.responsesSubject.asObservable();

  constructor() {
    this.loadSurveysFromStorage();
    this.loadResponsesFromStorage();
  }

  // Survey CRUD operations
  getSurveys(): Observable<SurveyConfig[]> {
    return this.surveys$;
  }

  getSurveyById(id: string): SurveyConfig | undefined {
    return this.surveysSubject.value.find(survey => survey.id === id);
  }

  addSurvey(survey: SurveyConfig): void {
    const surveys = [...this.surveysSubject.value];
    survey.createdAt = new Date();
    survey.updatedAt = new Date();
    surveys.push(survey);
    this.surveysSubject.next(surveys);
    this.saveSurveysToStorage();
  }

  updateSurvey(id: string, updatedSurvey: SurveyConfig): void {
    const surveys = this.surveysSubject.value.map(survey =>
      survey.id === id ? { ...updatedSurvey, updatedAt: new Date() } : survey
    );
    this.surveysSubject.next(surveys);
    this.saveSurveysToStorage();
  }

  deleteSurvey(id: string): void {
    const surveys = this.surveysSubject.value.filter(survey => survey.id !== id);
    this.surveysSubject.next(surveys);
    this.saveSurveysToStorage();
  }

  setCurrentSurvey(survey: SurveyConfig | null): void {
    this.currentSurveySubject.next(survey);
  }

  loadSurveyFromJson(jsonString: string): SurveyConfig {
    try {
      const survey = JSON.parse(jsonString) as SurveyConfig;
      // Validate basic structure
      if (!survey.id || !survey.title || !survey.sections) {
        throw new Error('Invalid survey structure');
      }
      return survey;
    } catch (error) {
      throw new Error('Failed to parse JSON: ' + (error as Error).message);
    }
  }

  exportSurveyToJson(survey: SurveyConfig): string {
    return JSON.stringify(survey, null, 2);
  }

  // Response operations
  saveResponse(response: SurveyResponse): void {
    const responses = [...this.responsesSubject.value, response];
    this.responsesSubject.next(responses);
    this.saveResponsesToStorage();
  }

  getResponsesBySurveyId(surveyId: string): SurveyResponse[] {
    return this.responsesSubject.value.filter(response => response.surveyId === surveyId);
  }

  getAllResponses(): Observable<SurveyResponse[]> {
    return this.responses$;
  }

  // Local storage operations
  private saveSurveysToStorage(): void {
    localStorage.setItem('surveys', JSON.stringify(this.surveysSubject.value));
  }

  private loadSurveysFromStorage(): void {
    const surveysJson = localStorage.getItem('surveys');
    if (surveysJson) {
      try {
        const surveys = JSON.parse(surveysJson) as SurveyConfig[];
        this.surveysSubject.next(surveys);
      } catch (error) {
        console.error('Failed to load surveys from storage', error);
      }
    }
  }

  private saveResponsesToStorage(): void {
    localStorage.setItem('survey_responses', JSON.stringify(this.responsesSubject.value));
  }

  private loadResponsesFromStorage(): void {
    const responsesJson = localStorage.getItem('survey_responses');
    if (responsesJson) {
      try {
        const responses = JSON.parse(responsesJson) as SurveyResponse[];
        this.responsesSubject.next(responses);
      } catch (error) {
        console.error('Failed to load responses from storage', error);
      }
    }
  }
}
