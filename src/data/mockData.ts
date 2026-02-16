// Mock data representing realistic annuity products
// This simulates what would come from the Beacon database

import { QuoteResult } from '@/types/annuity';

export const mockQuoteResults: QuoteResult[] = [
  {
    productId: 1001,
    companyName: 'Athene',
    productName: 'Athene Agility 5',
    ratingAmBest: 'A',
    interestType: 'Multi-Year Guaranteed',
    termYears: 5,
    initialRate: 5.45,
    minGuaranteedRate: 3.0,
    bonusPercent: undefined,
    effectiveRate: 5.45,
    surrenderYears: 5,
    surrenderCharges: [8, 7, 6, 5, 4],
    annualFreePercent: 10,
    hasMva: true,
    hasRop: false,
    waivers: ['Death', 'Terminal Illness', 'Nursing Home'],
    qualified: true,
    combinedStates: 'ALL',
  },
  {
    productId: 1002,
    companyName: 'Oceanview Life',
    productName: 'Harbourview 5',
    ratingAmBest: 'A-',
    interestType: 'Multi-Year Guaranteed',
    termYears: 5,
    initialRate: 5.50,
    minGuaranteedRate: 2.5,
    bonusPercent: undefined,
    effectiveRate: 5.50,
    surrenderYears: 5,
    surrenderCharges: [9, 8, 7, 6, 5],
    annualFreePercent: 10,
    hasMva: true,
    hasRop: true,
    waivers: ['Death', 'Nursing Home'],
    qualified: true,
    combinedStates: 'ALL',
  },
  {
    productId: 1003,
    companyName: 'Global Atlantic',
    productName: 'SecureFore 5',
    ratingAmBest: 'A',
    interestType: 'Multi-Year Guaranteed',
    termYears: 5,
    initialRate: 5.35,
    minGuaranteedRate: 3.0,
    bonusPercent: 1.0,
    bonusType: 'Premium',
    effectiveRate: 5.55,
    surrenderYears: 5,
    surrenderCharges: [8, 7, 6, 5, 4],
    annualFreePercent: 10,
    hasMva: false,
    hasRop: false,
    waivers: ['Death', 'Terminal Illness', 'Disability'],
    qualified: true,
    combinedStates: 'ALL',
  },
  {
    productId: 1004,
    companyName: 'American Equity',
    productName: 'GuaranteeShield 7',
    ratingAmBest: 'A-',
    interestType: 'Multi-Year Guaranteed',
    termYears: 7,
    initialRate: 5.65,
    minGuaranteedRate: 2.75,
    bonusPercent: undefined,
    effectiveRate: 5.65,
    surrenderYears: 7,
    surrenderCharges: [9, 8, 7, 6, 5, 4, 3],
    annualFreePercent: 10,
    hasMva: true,
    hasRop: true,
    waivers: ['Death', 'Terminal Illness', 'Nursing Home', 'Hospital'],
    qualified: true,
    combinedStates: 'ALL',
  },
  {
    productId: 1005,
    companyName: 'Nationwide',
    productName: 'New Heights 7',
    ratingAmBest: 'A+',
    interestType: 'Multi-Year Guaranteed',
    termYears: 7,
    initialRate: 5.40,
    minGuaranteedRate: 3.25,
    bonusPercent: 0.5,
    bonusType: 'Interest',
    effectiveRate: 5.50,
    surrenderYears: 7,
    surrenderCharges: [7, 6, 5, 4, 3, 2, 1],
    annualFreePercent: 10,
    hasMva: false,
    hasRop: false,
    waivers: ['Death', 'Nursing Home', 'Unemployment'],
    qualified: true,
    combinedStates: 'ALL',
  },
  {
    productId: 1006,
    companyName: 'Midland National',
    productName: 'Oak Elite 10',
    ratingAmBest: 'A+',
    interestType: 'Multi-Year Guaranteed',
    termYears: 10,
    initialRate: 5.85,
    minGuaranteedRate: 3.0,
    bonusPercent: 2.0,
    bonusType: 'Premium',
    effectiveRate: 6.05,
    surrenderYears: 10,
    surrenderCharges: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
    annualFreePercent: 10,
    hasMva: true,
    hasRop: true,
    waivers: ['Death', 'Terminal Illness', 'Nursing Home', 'Disability', 'Hospital'],
    qualified: true,
    combinedStates: 'ALL',
  },
  {
    productId: 1007,
    companyName: 'Allianz',
    productName: 'Benefit Control 3',
    ratingAmBest: 'A+',
    interestType: 'Multi-Year Guaranteed',
    termYears: 3,
    initialRate: 5.10,
    minGuaranteedRate: 2.5,
    bonusPercent: undefined,
    effectiveRate: 5.10,
    surrenderYears: 3,
    surrenderCharges: [6, 5, 4],
    annualFreePercent: 10,
    hasMva: false,
    hasRop: false,
    waivers: ['Death', 'Terminal Illness'],
    qualified: true,
    combinedStates: 'ALL',
  },
  {
    productId: 1008,
    companyName: 'North American',
    productName: 'Guarantee Choice 5',
    ratingAmBest: 'A+',
    interestType: 'Multi-Year Guaranteed',
    termYears: 5,
    initialRate: 5.30,
    minGuaranteedRate: 3.0,
    bonusPercent: undefined,
    effectiveRate: 5.30,
    surrenderYears: 5,
    surrenderCharges: [8, 7, 6, 5, 4],
    annualFreePercent: 10,
    hasMva: false,
    hasRop: true,
    waivers: ['Death', 'Nursing Home', 'Terminal Illness'],
    qualified: true,
    combinedStates: 'ALL',
  },
  {
    productId: 1009,
    companyName: 'Fidelity & Guaranty',
    productName: 'FG Guarantee Platinum 7',
    ratingAmBest: 'A-',
    interestType: 'Multi-Year Guaranteed',
    termYears: 7,
    initialRate: 5.55,
    minGuaranteedRate: 2.5,
    bonusPercent: 1.5,
    bonusType: 'Premium',
    effectiveRate: 5.75,
    surrenderYears: 7,
    surrenderCharges: [9, 8, 7, 6, 5, 4, 3],
    annualFreePercent: 10,
    hasMva: true,
    hasRop: false,
    waivers: ['Death', 'Terminal Illness', 'Nursing Home'],
    qualified: true,
    combinedStates: 'ALL',
  },
  {
    productId: 1010,
    companyName: 'Sentinel Security Life',
    productName: 'Personal Choice 5 (NQ Only)',
    ratingAmBest: 'B++',
    interestType: 'Multi-Year Guaranteed',
    termYears: 5,
    initialRate: 5.60,
    minGuaranteedRate: 2.0,
    bonusPercent: undefined,
    effectiveRate: 5.60,
    surrenderYears: 5,
    surrenderCharges: [8, 7, 6, 5, 4],
    annualFreePercent: 10,
    hasMva: false,
    hasRop: false,
    waivers: ['Death', 'Nursing Home'],
    qualified: false,  // Non-qualified only
    combinedStates: 'ALL',
  },
  {
    productId: 1011,
    companyName: 'Aspida',
    productName: 'Synergy Choice 5',
    ratingAmBest: 'A-',
    interestType: 'Multi-Year Guaranteed',
    termYears: 5,
    initialRate: 5.55,
    minGuaranteedRate: 2.75,
    bonusPercent: undefined,
    effectiveRate: 5.55,
    surrenderYears: 5,
    surrenderCharges: [8, 7, 6, 5, 4],
    annualFreePercent: 10,
    hasMva: true,
    hasRop: true,
    waivers: ['Death', 'Terminal Illness', 'Nursing Home', 'Hospital'],
    qualified: true,
    combinedStates: 'ALL',
  },
  {
    productId: 1012,
    companyName: 'Ibexis',
    productName: 'Ibexis Max 7',
    ratingAmBest: 'A-',
    interestType: 'Multi-Year Guaranteed',
    termYears: 7,
    initialRate: 5.70,
    minGuaranteedRate: 2.5,
    bonusPercent: 1.0,
    bonusType: 'Interest',
    effectiveRate: 5.80,
    surrenderYears: 7,
    surrenderCharges: [9, 8, 7, 6, 5, 4, 3],
    annualFreePercent: 10,
    hasMva: true,
    hasRop: false,
    waivers: ['Death', 'Terminal Illness'],
    qualified: true,
    combinedStates: 'ALL',
  },
  // FIA products
  {
    productId: 2001,
    companyName: 'Athene',
    productName: 'Athene Amplify (NQ Only)',
    ratingAmBest: 'A',
    interestType: 'Fixed Index',
    termYears: 7,
    initialRate: 0, // Index-linked
    minGuaranteedRate: 1.0,
    bonusPercent: 8.0,
    bonusType: 'Premium',
    effectiveRate: undefined,
    surrenderYears: 7,
    surrenderCharges: [9, 8, 7, 6, 5, 4, 3],
    annualFreePercent: 10,
    hasMva: true,
    hasRop: false,
    waivers: ['Death', 'Terminal Illness', 'Nursing Home'],
    qualified: false,  // Non-qualified only
    combinedStates: 'ALL',
  },
  {
    productId: 2002,
    companyName: 'Allianz',
    productName: 'Allianz 222',
    ratingAmBest: 'A+',
    interestType: 'Fixed Index',
    termYears: 10,
    initialRate: 0,
    minGuaranteedRate: 0.5,
    bonusPercent: 22.0,
    bonusType: 'Premium',
    effectiveRate: undefined,
    surrenderYears: 10,
    surrenderCharges: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
    annualFreePercent: 10,
    hasMva: false,
    hasRop: false,
    waivers: ['Death', 'Terminal Illness', 'Nursing Home', 'Disability'],
    qualified: true,
    combinedStates: 'ALL',
  },
  {
    productId: 2003,
    companyName: 'Nationwide',
    productName: 'Peak 10',
    ratingAmBest: 'A+',
    interestType: 'Fixed Index',
    termYears: 10,
    initialRate: 0,
    minGuaranteedRate: 1.0,
    bonusPercent: 10.0,
    bonusType: 'Premium',
    effectiveRate: undefined,
    surrenderYears: 10,
    surrenderCharges: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
    annualFreePercent: 10,
    hasMva: false,
    hasRop: true,
    waivers: ['Death', 'Nursing Home', 'Terminal Illness'],
    qualified: true,
    combinedStates: 'ALL',
  },
];

// Age requirements mock data
export const mockAgeRequirements = {
  minAge: 0,
  maxAge: 85,
  minOwnerAge: 18,
  maxOwnerAge: 90,
};

// Contribution limits mock
export const mockContributionLimits = {
  minPremium: 5000,
  maxPremium: 5000000,
  minAdditional: 1000,
};

// State restrictions for certain products
export const stateRestrictions: Record<number, string[]> = {
  // productId: excluded states
  1010: ['NY', 'CA'], // Example: Sentinel not available in NY, CA
};

// Qualified funding types (tax-advantaged accounts)
const QUALIFIED_FUNDING_TYPES = [
  'ira', 'iraRollover', 'iraTransfer', 'roth',
  'four01k', 'four01a', 'four03b', 'four57',
  'sepIra', 'keogh', 'pension', 'profitSharing'
];

// Filter function to simulate backend query
export function filterQuotes(
  results: QuoteResult[],
  params: {
    age?: number;
    premium?: number;
    state?: string;
    termYears?: number;
    productType?: string;
    fundingType?: string;
  }
): QuoteResult[] {
  return results.filter((product) => {
    // Filter by term
    if (params.termYears && params.termYears > 0) {
      if (product.termYears !== params.termYears) return false;
    }

    // Filter by product type
    if (params.productType && params.productType !== 'All') {
      if (params.productType === 'MYGA' && product.interestType !== 'Multi-Year Guaranteed') {
        return false;
      }
      if (params.productType === 'FIA' && product.interestType !== 'Fixed Index') {
        return false;
      }
    }

    // Filter by state
    if (params.state) {
      const excluded = stateRestrictions[product.productId];
      if (excluded && excluded.includes(params.state)) {
        return false;
      }
    }

    // Filter by funding type (qualified vs non-qualified)
    if (params.fundingType) {
      const isQualifiedFunding = QUALIFIED_FUNDING_TYPES.includes(params.fundingType);
      if (isQualifiedFunding && !product.qualified) {
        return false; // Qualified funding needs qualified-eligible product
      }
      // Non-qualified funds can go into any product, so no filter needed
    }

    // Filter by age (simplified - real would check age requirements table)
    if (params.age) {
      if (params.age < 18 || params.age > 85) return false;
    }

    // Filter by premium (simplified)
    if (params.premium) {
      if (params.premium < 5000) return false;
    }

    return true;
  });
}

// Sort function
export function sortQuotes(
  results: QuoteResult[],
  sortBy: 'rate' | 'term' | 'company' = 'rate',
  sortOrder: 'asc' | 'desc' = 'desc'
): QuoteResult[] {
  return [...results].sort((a, b) => {
    let comparison = 0;
    switch (sortBy) {
      case 'rate':
        comparison = (a.effectiveRate || a.initialRate) - (b.effectiveRate || b.initialRate);
        break;
      case 'term':
        comparison = a.termYears - b.termYears;
        break;
      case 'company':
        comparison = a.companyName.localeCompare(b.companyName);
        break;
    }
    return sortOrder === 'desc' ? -comparison : comparison;
  });
}
