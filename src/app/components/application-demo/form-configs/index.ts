export { basicInformationConfig } from './basic-infor.config';
export { experienceEducationConfig } from './exp-edu.config';
export { dataGatheringConfig } from './data-gather.config';
export { finalDecisionConfig } from './final-decision.config';

export const applicationFormConfigs = {
  basicInformation: 'basicInformation',
  experienceEducation: 'experienceEducation',
  dataGathering: 'dataGathering',
  finalDecision: 'finalDecision'
} as const;

export type ApplicationFormStep = typeof applicationFormConfigs[keyof typeof applicationFormConfigs];
