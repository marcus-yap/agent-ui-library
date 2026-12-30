import type { ComponentType } from 'react';
import { MICRO_INTERACTION_DEMOS } from './microInteractions';
import { SPATIAL_MOTION_DEMOS } from './spatialMotion';
import { LOADING_FEEDBACK_DEMOS } from './loadingFeedback';
import { NAVIGATION_ERGONOMICS_DEMOS } from './navigationErgonomics';
import { TYPOGRAPHY_FORMS_DEMOS } from './typographyForms';
import { ANTI_PATTERN_DEMOS } from './antiPatterns';

export const DEMO_REGISTRY: Record<string, ComponentType> = {
  ...MICRO_INTERACTION_DEMOS,
  ...SPATIAL_MOTION_DEMOS,
  ...LOADING_FEEDBACK_DEMOS,
  ...NAVIGATION_ERGONOMICS_DEMOS,
  ...TYPOGRAPHY_FORMS_DEMOS,
  ...ANTI_PATTERN_DEMOS,
};
