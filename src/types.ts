/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ScoreWeights {
  // Target audiences
  target_mother?: number;
  target_women?: number;
  target_office?: number;
  target_middle_age?: number;
  target_family?: number;

  // Projects
  project_trust?: number;
  project_repurchase?: number;
  project_high_ticket?: number;
  project_case?: number;
  project_experience?: number;
  project_science?: number;

  // Expert IP
  ip_expert?: number;
  ip_expression?: number;
  ip_authority?: number;
  ip_personality?: number;

  // Content type
  content_professional?: number;
  content_story?: number;
  content_emotion?: number;

  // Dynamic factors
  conversion_urgency?: number;
  material_richness?: number;
  private_domain?: number;
  short_drama_fit?: number;
}

export interface QuizOption {
  id: string; // 'A', 'B', 'C', 'D'
  text: string;
  weights: ScoreWeights;
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: QuizOption[];
}

export interface BasicInfo {
  institutionName: string;
  city: string;
  institutionType: string;
  primaryProblem: string;
}

export interface RadarDataPoint {
  subject: string;
  score: number;
  fullMark: number;
  description: string;
  level: string;
  comment: string;
  improvement: string;
}

export interface RecommendationItem {
  name: string;
  index: number;
  portrait: string;
  painPoint: string;
  motivation: string;
  angle: string;
  hook: string;
}

export interface ShortDramaTopic {
  title: string;
  target: string;
  type: string;
  hook: string;
  plot: string;
  cta: string;
}

export interface WeaknessItem {
  name: string;
  performance: string;
  impact: string;
  actions: string[];
}

export interface GrowthSuggestion {
  title: string;
  target: string;
  reason: string;
  method: string;
}

export interface DiagnosisResult {
  totalScore: number;
  totalLevel: string;
  totalComment: string;
  
  mainPositioning: string;
  positioningExplanation: string;
  consultantComment: string;
  priorityAction: string;
  currentStrengths: string[];
  currentRisks: string[];

  radarData: RadarDataPoint[];
  targetAudienceRecommendations: RecommendationItem[];
  advantageProject: {
    type: string;
    reason: string;
    dramaExpression: string;
    notRecommended: string;
    firstPackageProposal: string;
  };
  easyDealCustomer: {
    name: string;
    ageGroup: string;
    gender: string;
    lifeScenario: string;
    painPoint: string;
    shallowNeed: string;
    deepNeed: string;
    motivation: string;
    hurdle: string;
    hook: string;
    privateDomainSuccess: string;
  };
  expertIp: {
    score: number;
    level: string;
    comment: string;
    appearance: string;
    role: string;
    tips: string;
    firstTopic: string;
  };
  contentMix: {
    professional: number;
    story: number;
    emotion: number;
  };
  contentDirection: {
    direction: string;
    reason: string;
    badPracticeOnCamera: string;
    goodPracticeOnCamera: string;
    firstDramaHook: string;
  };
  weaknessDiagnosis: WeaknessItem[];
  growthSuggestions: GrowthSuggestion[];
  shortDramaTopics: ShortDramaTopic[];
  firstHooks: {
    emotion: string;
    painPoint: string;
    anticonven: string;
  };
}
