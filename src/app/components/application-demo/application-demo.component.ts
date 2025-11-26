import { Component, OnInit } from '@angular/core';
import {
  basicInformationConfig,
  experienceEducationConfig,
  dataGatheringConfig,
  finalDecisionConfig
} from './form-configs';

@Component({
  selector: 'app-application-demo',
  templateUrl: './application-demo.component.html',
  styleUrls: ['./application-demo.component.scss']
})
export class ApplicationDemoComponent implements OnInit {
  currentTabIndex: number = 0;

  formConfigs = {
    basicInformation: basicInformationConfig,
    experienceEducation: experienceEducationConfig,
    dataGathering: dataGatheringConfig,
    finalDecision: finalDecisionConfig
  };

  constructor() {}

  ngOnInit(): void {}

  onTabChange($event: number) {
    this.currentTabIndex = $event;
    console.log('Tab changed to:', $event);
  }

  getConfigForTab(tabIndex: number): any {
    switch (tabIndex) {
      case 0:
        return this.formConfigs.basicInformation;
      case 1:
        return this.formConfigs.experienceEducation;
      case 2:
        return this.formConfigs.dataGathering;
      case 3:
        return this.formConfigs.finalDecision;
      default:
        return null;
    }
  }
}
