export enum OpportunityType {
  INTERNSHIP = 'Internship',
  HACKATHON = 'Hackathon',
  EVENT = 'Event',
  JOB = 'Job',
  LEARNING = 'Learning Resource'
}

export interface Opportunity {
  id: string;
  title: string;
  companyOrOrganizer: string;
  type: OpportunityType;
  location: string;
  matchScore: number;
  description: string;
  isVerified: boolean; // For Fake Offer Detector
  isFakeOfferLikely: boolean; // For Spam/Scam Detection
  estReplyTime: string; // For Time Prediction
  applyLink: string; // For Aggregator Model
  analysis: string; // For Selection Predictor reasoning
  platform: string; // e.g. "Internshala", "Unstop", "Google Books"
}

export type ViewState = 'HERO' | 'UPLOAD' | 'LOADING' | 'DASHBOARD';

export enum ModalType {
  NONE = 'NONE',
  LOGIN = 'LOGIN',
  ABOUT = 'ABOUT',
  PREMIUM = 'PREMIUM',
  RESUME_BUILDER = 'RESUME_BUILDER'
}