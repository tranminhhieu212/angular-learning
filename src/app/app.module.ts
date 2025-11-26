import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ReactiveFormsDemoComponent } from './components/reactive-forms-demo/reactive-forms-demo.component';
import { RoutingDemoComponent } from './components/routing-demo/routing-demo.component';
import { PipesDemoComponent } from './components/pipes-demo/pipes-demo.component';
import { RxjsDemoComponent } from './components/rxjs-demo/rxjs-demo.component';
import { HomeComponent } from './components/home/home.component';
import { SurveyBuilderComponent } from './components/survey-builder/survey-builder.component';
import { SurveyRendererComponent } from './components/survey-renderer/survey-renderer.component';
import { CustomUppercasePipe } from './pipes/custom-uppercase.pipe';
import { FilterArrayPipe } from './pipes/filter-array.pipe';
import { NZ_I18N } from 'ng-zorro-antd/i18n';
import { en_US } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzMessageModule } from 'ng-zorro-antd/message';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzProgressModule } from 'ng-zorro-antd/progress';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzCollapseModule } from 'ng-zorro-antd/collapse';
import { DynamicFormComponent } from './components/dynamic-form/dynamic-form.component';
import { CounterComponent } from './components/data-sharing/counter.component';
import { ParentComponent } from './components/data-sharing/parent.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { ApplicationDemoComponent } from './components/application-demo/application-demo.component';
import { BasicInforComponent } from './components/application-demo/forms/basic-infor/basic-infor.component';
import { ExpEduComponent } from './components/application-demo/forms/exp-edu/exp-edu.component';
import { DataGatherComponent } from './components/application-demo/forms/data-gather/data-gather.component';
import { FinalDecisionComponent } from './components/application-demo/forms/final-decision/final-decision.component';
import { DynamicFormComponent as ApplicationDynamicFormComponent } from './components/application-demo/form-renderer/dynamic-form.component';

registerLocaleData(en);

@NgModule({
  declarations: [
    AppComponent,
    ReactiveFormsDemoComponent,
    RoutingDemoComponent,
    PipesDemoComponent,
    RxjsDemoComponent,
    HomeComponent,
    SurveyBuilderComponent,
    SurveyRendererComponent,
    CustomUppercasePipe,
    FilterArrayPipe,
    DynamicFormComponent,
    CounterComponent,
    ParentComponent,
    SidebarComponent,
    ApplicationDemoComponent,
    BasicInforComponent,
    ExpEduComponent,
    DataGatherComponent,
    FinalDecisionComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    BrowserAnimationsModule,
    NzFormModule,
    NzInputModule,
    NzButtonModule,
    NzSelectModule,
    NzInputNumberModule,
    NzCardModule,
    NzAlertModule,
    NzIconModule,
    NzModalModule,
    NzMessageModule,
    NzTagModule,
    NzPopconfirmModule,
    NzEmptyModule,
    NzProgressModule,
    NzRadioModule,
    NzCheckboxModule,
    NzDividerModule,
    NzTabsModule,
    NzCollapseModule,
    ApplicationDynamicFormComponent
  ],
  providers: [
    { provide: NZ_I18N, useValue: en_US }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
