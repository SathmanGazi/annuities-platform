// Core Types for Annuities Quoting Platform

export interface Company {
  companyId: number;
  companyName: string;
  ratingAmBest?: string;
}

export interface Product {
  productId: number;
  companyId: number;
  companyName: string;
  name: string;
  premiumType: 'Single' | 'Flexible';
  inceptionDate: string;
  closedDate?: string;
  freeLookPeriod?: number;
  guaranteedPrincipal: boolean;
  hasParticipation: boolean;
  ratingAmBest?: string;
  hasRiders: boolean;
  proprietary: boolean;
}

export interface AgeRequirements {
  ageId: number;
  productId: number;
  minAnnuitantNq?: number;
  minAnnuitantQ?: number;
  minOwnerNq?: number;
  minOwnerQ?: number;
  maxAnnuitantNq?: number;
  maxAnnuitantQ?: number;
  maxOwnerNq?: number;
  maxOwnerQ?: number;
}

export interface Rate {
  uniqueId: string;
  productId: number;
  companyName: string;
  productName: string;
  productType: 'Certificate' | 'Standard';
  interestType: 'Multi-Year Guaranteed' | 'Standard';
  interestTermYears: number;
  surrenderYears: number;
  // Contribution bands
  minimumContribution: number;
  maximumContribution: number;
  bandDescription?: string;
  // Rates
  initialRate: number;
  minGuaranteedRate?: number;
  rateBeginDate?: string;
  rateEndDate?: string;
  minEffectiveRate?: number;
  // Bonuses
  bonusPercent?: number;
  bonusType?: 'Interest' | 'Premium' | 'Step Rate';
  bonusLengthYears?: number;
  // Withdrawals
  annualFreePercent?: number;
  annualFreeCurrency?: number;
  cumulativeFree: boolean;
  interestOnly: boolean;
  // Surrender charges
  surrenderCharges: number[];
  // MVA & Features
  contractMva: boolean;
  mvaApplies: boolean;
  bailoutRate?: number;
  returnOfPremium: boolean;
  feeBased: boolean;
  // State availability
  combinedStates?: string;
  qualified: boolean;
  restricted: boolean;
}

export interface Contributions {
  contribId: number;
  productId: number;
  // Funding types
  ira: boolean;
  iraRollover: boolean;
  iraTransfer: boolean;
  roth?: boolean;
  four01k: boolean;
  four01a: boolean;
  four03b: boolean;
  four57: boolean;
  sepIra: boolean;
  simpleIra?: boolean;
  keogh: boolean;
  pension: boolean;
  profitSharing: boolean;
  nonQualified: boolean;
  // Limits
  minInitialNq?: number;
  minInitialQ?: number;
  maxInitial?: number;
  minAdditionalNq?: number;
  minAdditionalQ?: number;
  maxAdditional?: number;
}

export interface Waiver {
  waiverId: number;
  productId: number;
  death: boolean;
  deathDesc?: string;
  disability: boolean;
  disabilityDesc?: string;
  terminalIllness: boolean;
  terminalDesc?: string;
  nursingHome: boolean;
  nursingDesc?: string;
  hospital: boolean;
  hospitalDesc?: string;
  unemployment: boolean;
  unemploymentDesc?: string;
  annuitization: boolean;
  annuitizationDesc?: string;
  bailout: boolean;
  bailoutDesc?: string;
  extendedCare: boolean;
  extendedCareDesc?: string;
  adl: boolean;
  adlDesc?: string;
}

export interface GMWB {
  gmwbId: number;
  productId: number;
  name: string;
  type: 1 | 2; // 1=Optional, 2=Mandatory
  introductionDate?: string;
  closedDate?: string;
  waitingPeriod?: number;
  waitingTerm?: 'Age' | 'Contract Years';
  rollupPercentage?: number;
  maxRollupYears?: number;
  isCompound?: 'Simple' | 'Compound';
  minAge?: number;
  maxAge?: number;
  benefitDescription?: string;
  partialWithdrawals?: string;
  rmdImpact?: string;
}

export interface DeathBenefit {
  benefitId: number;
  productId: number;
  name: string;
  sequence: number;
  subsequentPremium?: string;
  partialWithdrawals?: string;
}

// Quote Request/Response Types

export type FundingType =
  | 'ira'
  | 'iraRollover'
  | 'iraTransfer'
  | 'roth'
  | 'four01k'
  | 'four01a'
  | 'four03b'
  | 'four57'
  | 'sepIra'
  | 'keogh'
  | 'pension'
  | 'profitSharing'
  | 'nonQualified';

export type ProductType = 'MYGA' | 'FIA' | 'Traditional' | 'All';

export interface QuoteRequest {
  age: number;
  premium: number;
  state: string;
  fundingType: FundingType;
  productType?: ProductType;
  termYears?: number;
  sortBy?: 'rate' | 'term' | 'company';
  sortOrder?: 'asc' | 'desc';
}

export interface QuoteResult {
  productId: number;
  companyName: string;
  productName: string;
  ratingAmBest?: string;
  interestType: string;
  termYears: number;
  initialRate: number;
  minGuaranteedRate?: number;
  bonusPercent?: number;
  bonusType?: string;
  effectiveRate?: number;
  surrenderYears: number;
  surrenderCharges: number[];
  annualFreePercent?: number;
  hasMva: boolean;
  hasRop: boolean;
  waivers: string[];
  qualified: boolean;
  combinedStates?: string;
}

// US States for dropdown
export const US_STATES = [
  { code: 'AL', name: 'Alabama' },
  { code: 'AK', name: 'Alaska' },
  { code: 'AZ', name: 'Arizona' },
  { code: 'AR', name: 'Arkansas' },
  { code: 'CA', name: 'California' },
  { code: 'CO', name: 'Colorado' },
  { code: 'CT', name: 'Connecticut' },
  { code: 'DE', name: 'Delaware' },
  { code: 'FL', name: 'Florida' },
  { code: 'GA', name: 'Georgia' },
  { code: 'HI', name: 'Hawaii' },
  { code: 'ID', name: 'Idaho' },
  { code: 'IL', name: 'Illinois' },
  { code: 'IN', name: 'Indiana' },
  { code: 'IA', name: 'Iowa' },
  { code: 'KS', name: 'Kansas' },
  { code: 'KY', name: 'Kentucky' },
  { code: 'LA', name: 'Louisiana' },
  { code: 'ME', name: 'Maine' },
  { code: 'MD', name: 'Maryland' },
  { code: 'MA', name: 'Massachusetts' },
  { code: 'MI', name: 'Michigan' },
  { code: 'MN', name: 'Minnesota' },
  { code: 'MS', name: 'Mississippi' },
  { code: 'MO', name: 'Missouri' },
  { code: 'MT', name: 'Montana' },
  { code: 'NE', name: 'Nebraska' },
  { code: 'NV', name: 'Nevada' },
  { code: 'NH', name: 'New Hampshire' },
  { code: 'NJ', name: 'New Jersey' },
  { code: 'NM', name: 'New Mexico' },
  { code: 'NY', name: 'New York' },
  { code: 'NC', name: 'North Carolina' },
  { code: 'ND', name: 'North Dakota' },
  { code: 'OH', name: 'Ohio' },
  { code: 'OK', name: 'Oklahoma' },
  { code: 'OR', name: 'Oregon' },
  { code: 'PA', name: 'Pennsylvania' },
  { code: 'RI', name: 'Rhode Island' },
  { code: 'SC', name: 'South Carolina' },
  { code: 'SD', name: 'South Dakota' },
  { code: 'TN', name: 'Tennessee' },
  { code: 'TX', name: 'Texas' },
  { code: 'UT', name: 'Utah' },
  { code: 'VT', name: 'Vermont' },
  { code: 'VA', name: 'Virginia' },
  { code: 'WA', name: 'Washington' },
  { code: 'WV', name: 'West Virginia' },
  { code: 'WI', name: 'Wisconsin' },
  { code: 'WY', name: 'Wyoming' },
  { code: 'DC', name: 'District of Columbia' },
] as const;

export const FUNDING_TYPES: { value: FundingType; label: string }[] = [
  { value: 'nonQualified', label: 'Non-Qualified' },
  { value: 'ira', label: 'IRA' },
  { value: 'iraRollover', label: 'IRA Rollover' },
  { value: 'iraTransfer', label: 'IRA Transfer' },
  { value: 'roth', label: 'Roth IRA' },
  { value: 'four01k', label: '401(k)' },
  { value: 'four01a', label: '401(a)' },
  { value: 'four03b', label: '403(b)' },
  { value: 'four57', label: '457(b)' },
  { value: 'sepIra', label: 'SEP IRA' },
  { value: 'keogh', label: 'Keogh' },
  { value: 'pension', label: 'Pension' },
  { value: 'profitSharing', label: 'Profit Sharing' },
];

export const PRODUCT_TYPES: { value: ProductType; label: string }[] = [
  { value: 'All', label: 'All Products' },
  { value: 'MYGA', label: 'MYGA (Multi-Year Guaranteed)' },
  { value: 'FIA', label: 'FIA (Fixed Index Annuity)' },
  { value: 'Traditional', label: 'Traditional Fixed' },
];

export const TERM_OPTIONS = [
  { value: 0, label: 'Any Term' },
  { value: 3, label: '3 Years' },
  { value: 5, label: '5 Years' },
  { value: 7, label: '7 Years' },
  { value: 10, label: '10 Years' },
];
