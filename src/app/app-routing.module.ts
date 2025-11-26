import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ReactiveFormsDemoComponent } from './components/reactive-forms-demo/reactive-forms-demo.component';
import { PipesDemoComponent } from './components/pipes-demo/pipes-demo.component';
import { RxjsDemoComponent } from './components/rxjs-demo/rxjs-demo.component';
import { RoutingDemoComponent } from './components/routing-demo/routing-demo.component';
import { SurveyBuilderComponent } from './components/survey-builder/survey-builder.component';
import { SurveyRendererComponent } from './components/survey-renderer/survey-renderer.component';
import { ApplicationDemoComponent } from './components/application-demo/application-demo.component';
import { DynamicFormComponent } from './components/dynamic-form/dynamic-form.component';
import { ParentComponent } from './components/data-sharing/parent.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'reactive-forms', component: ReactiveFormsDemoComponent },
  { path: 'pipes', component: PipesDemoComponent },
  { path: 'rxjs', component: RxjsDemoComponent },
  { path: 'routing', component: RoutingDemoComponent },
  { path: 'survey-builder', component: SurveyBuilderComponent },
  { path: 'dynamic-form', component: DynamicFormComponent },
  { path: 'survey-renderer', component: SurveyRendererComponent },
  { path: 'applications', component: ApplicationDemoComponent },
  { path: 'component-communication', component: ParentComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }