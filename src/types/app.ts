export interface TrustedContact {
  name: string;
  phone: string;
}

export interface UserProfile {
  name: string;
  age: number;
  pinHash: string;
  lgpdConsent: boolean;
  trustedContact: TrustedContact;
  createdAt: string;
}

export interface AccessibilitySettings {
  largeText: boolean;
  highContrast: boolean;
  voiceEnabled: boolean;
}

export type TutorialMockVariant =
  | 'whatsapp-home'
  | 'whatsapp-chat'
  | 'whatsapp-audio'
  | 'whatsapp-send'
  | 'whatsapp-photo'
  | 'whatsapp-safety';

export interface TutorialStep {
  id: string;
  number: number;
  title: string;
  instruction: string;
  speechText: string;
  hint: string;
  mockVariant: TutorialMockVariant;
  targetLabel: string;
}

export interface ScamAlertData {
  title: string;
  bullets: string[];
  confirmButtonText: string;
  confirmedMessage: string;
}

export interface TutorialAssessment {
  neededHelp: boolean | null;
  confidenceScore: number | null;
  completedAt: string;
}

export interface TutorialProgress {
  currentStepIndex: number;
  alertConfirmed: boolean;
  completed: boolean;
  assessment?: TutorialAssessment;
}

export interface HelpRequest {
  id: string;
  topic: string;
  createdAt: string;
}

export type TrailNodeStatus = 'completed' | 'current' | 'locked';

export interface TrailNodeItem {
  id: string;
  title: string;
  subtitle: string;
  isFunctional: boolean;
  defaultStatus: TrailNodeStatus;
}

export interface ScamCardItem {
  id: string;
  title: string;
  exampleQuote: string;
  steps: string;
  icon: 'pix' | 'whatsapp' | 'inss';
}
