// Natural Language Query Parser for Annuity Quotes
// Extracts structured parameters from plain English queries

import { QuoteRequest, FundingType, ProductType } from '@/types/annuity';

interface ParsedQuery {
  age?: number;
  premium?: number;
  state?: string;
  fundingType?: FundingType;
  productType?: ProductType;
  termYears?: number;
  confidence: number;
  interpretation: string;
}

// State name to code mapping
const STATE_MAP: Record<string, string> = {
  'alabama': 'AL', 'alaska': 'AK', 'arizona': 'AZ', 'arkansas': 'AR',
  'california': 'CA', 'colorado': 'CO', 'connecticut': 'CT', 'delaware': 'DE',
  'florida': 'FL', 'georgia': 'GA', 'hawaii': 'HI', 'idaho': 'ID',
  'illinois': 'IL', 'indiana': 'IN', 'iowa': 'IA', 'kansas': 'KS',
  'kentucky': 'KY', 'louisiana': 'LA', 'maine': 'ME', 'maryland': 'MD',
  'massachusetts': 'MA', 'michigan': 'MI', 'minnesota': 'MN', 'mississippi': 'MS',
  'missouri': 'MO', 'montana': 'MT', 'nebraska': 'NE', 'nevada': 'NV',
  'new hampshire': 'NH', 'new jersey': 'NJ', 'new mexico': 'NM', 'new york': 'NY',
  'north carolina': 'NC', 'north dakota': 'ND', 'ohio': 'OH', 'oklahoma': 'OK',
  'oregon': 'OR', 'pennsylvania': 'PA', 'rhode island': 'RI', 'south carolina': 'SC',
  'south dakota': 'SD', 'tennessee': 'TN', 'texas': 'TX', 'utah': 'UT',
  'vermont': 'VT', 'virginia': 'VA', 'washington': 'WA', 'west virginia': 'WV',
  'wisconsin': 'WI', 'wyoming': 'WY', 'dc': 'DC', 'district of columbia': 'DC',
};

// Funding type patterns
const FUNDING_PATTERNS: { pattern: RegExp; type: FundingType }[] = [
  { pattern: /\b(ira\s*rollover|rollover\s*ira|rolling\s*over)\b/i, type: 'iraRollover' },
  { pattern: /\b(ira\s*transfer|transfer\s*ira)\b/i, type: 'iraTransfer' },
  { pattern: /\b(roth\s*ira|roth)\b/i, type: 'roth' },
  { pattern: /\b(traditional\s*ira|trad\s*ira)\b/i, type: 'ira' },
  { pattern: /\b(401\s*k|401k)\b/i, type: 'four01k' },
  { pattern: /\b(401\s*a|401a)\b/i, type: 'four01a' },
  { pattern: /\b(403\s*b|403b|tsa)\b/i, type: 'four03b' },
  { pattern: /\b(457\s*b|457b|457)\b/i, type: 'four57' },
  { pattern: /\b(sep\s*ira|sep)\b/i, type: 'sepIra' },
  { pattern: /\b(keogh)\b/i, type: 'keogh' },
  { pattern: /\b(pension)\b/i, type: 'pension' },
  { pattern: /\b(profit\s*sharing)\b/i, type: 'profitSharing' },
  { pattern: /\b(non[\s-]?qualified|nq|after[\s-]?tax|personal\s*funds)\b/i, type: 'nonQualified' },
  { pattern: /\bira\b/i, type: 'ira' },
  { pattern: /\b(qualified)\b/i, type: 'ira' },
];

// Product type patterns
const PRODUCT_PATTERNS: { pattern: RegExp; type: ProductType }[] = [
  { pattern: /\b(myga|multi[\s-]?year\s*guaranteed?|mig)\b/i, type: 'MYGA' },
  { pattern: /\b(fia|fixed\s*index|index\s*annuit)/i, type: 'FIA' },
  { pattern: /\b(traditional\s*fixed|fixed\s*annuit|spia)\b/i, type: 'Traditional' },
];

export function parseNaturalLanguageQuery(query: string): ParsedQuery {
  const lowerQuery = query.toLowerCase();
  const result: ParsedQuery = {
    confidence: 0,
    interpretation: '',
  };

  const interpretations: string[] = [];
  let matchCount = 0;

  // Extract age
  const agePatterns = [
    /(\d{2})\s*(?:year[s]?\s*old|yo|y\.?o\.?)/i,
    /age[d]?\s*(\d{2})/i,
    /(\d{2})\s*(?:year[s]?\s*of\s*age)/i,
    /client\s*(?:is\s*)?(\d{2})/i,
    /for\s*(?:a\s*)?(\d{2})/i,
  ];

  for (const pattern of agePatterns) {
    const match = query.match(pattern);
    if (match) {
      const age = parseInt(match[1]);
      if (age >= 18 && age <= 100) {
        result.age = age;
        interpretations.push(`Age: ${age}`);
        matchCount++;
        break;
      }
    }
  }

  // Extract premium/amount
  const premiumPatterns = [
    /\$\s*([\d,]+)\s*(?:k|K|thousand)?/,
    /([\d,]+)\s*(?:k|K)\b/,
    /([\d,]+)\s*(?:dollars?|usd)/i,
    /(?:premium|investment|deposit|contribution|amount)\s*(?:of\s*)?\$?\s*([\d,]+)\s*(?:k|K|thousand)?/i,
    /\$\s*([\d,]+)/,
    /([\d,]+)\s*(?:thousand|k)\s*(?:dollars?)?/i,
  ];

  for (const pattern of premiumPatterns) {
    const match = query.match(pattern);
    if (match) {
      let amount = parseInt(match[1].replace(/,/g, ''));
      // Check if 'k' or 'thousand' modifier
      if (/k|thousand/i.test(query.substring(match.index || 0, (match.index || 0) + match[0].length + 10))) {
        amount *= 1000;
      }
      // Assume amounts under 1000 mean thousands
      if (amount < 1000 && amount > 0) {
        amount *= 1000;
      }
      if (amount >= 5000) {
        result.premium = amount;
        interpretations.push(`Premium: $${amount.toLocaleString()}`);
        matchCount++;
        break;
      }
    }
  }

  // Extract state
  // First check for state codes (2 letters)
  const stateCodeMatch = query.match(/\b([A-Z]{2})\b/);
  if (stateCodeMatch) {
    const code = stateCodeMatch[1];
    const validCodes = Object.values(STATE_MAP);
    if (validCodes.includes(code)) {
      result.state = code;
      interpretations.push(`State: ${code}`);
      matchCount++;
    }
  }

  // Then check for full state names
  if (!result.state) {
    for (const [name, code] of Object.entries(STATE_MAP)) {
      if (lowerQuery.includes(name)) {
        result.state = code;
        interpretations.push(`State: ${name.charAt(0).toUpperCase() + name.slice(1)} (${code})`);
        matchCount++;
        break;
      }
    }
  }

  // Extract funding type
  for (const { pattern, type } of FUNDING_PATTERNS) {
    if (pattern.test(query)) {
      result.fundingType = type;
      const typeLabels: Record<FundingType, string> = {
        ira: 'IRA',
        iraRollover: 'IRA Rollover',
        iraTransfer: 'IRA Transfer',
        roth: 'Roth IRA',
        four01k: '401(k)',
        four01a: '401(a)',
        four03b: '403(b)',
        four57: '457(b)',
        sepIra: 'SEP IRA',
        keogh: 'Keogh',
        pension: 'Pension',
        profitSharing: 'Profit Sharing',
        nonQualified: 'Non-Qualified',
      };
      interpretations.push(`Funding: ${typeLabels[type]}`);
      matchCount++;
      break;
    }
  }

  // Extract product type
  for (const { pattern, type } of PRODUCT_PATTERNS) {
    if (pattern.test(query)) {
      result.productType = type;
      interpretations.push(`Product: ${type}`);
      matchCount++;
      break;
    }
  }

  // Extract term
  const termPatterns = [
    /(\d{1,2})\s*[-]?\s*year\s*(?:term|annuit|myga|fia|product)?/i,
    /term\s*(?:of\s*)?(\d{1,2})\s*year/i,
    /(\d{1,2})\s*yr/i,
  ];

  for (const pattern of termPatterns) {
    const match = query.match(pattern);
    if (match) {
      const term = parseInt(match[1]);
      if ([3, 5, 7, 10].includes(term)) {
        result.termYears = term;
        interpretations.push(`Term: ${term} years`);
        matchCount++;
        break;
      }
    }
  }

  // Calculate confidence (0-100)
  // Full confidence requires: age, premium, state, funding type
  const requiredFields = 4;
  result.confidence = Math.round((matchCount / requiredFields) * 100);

  // Build interpretation string
  if (interpretations.length > 0) {
    result.interpretation = `Found: ${interpretations.join(' | ')}`;
  } else {
    result.interpretation = 'Could not extract parameters. Try: "Show me 5-year MYGAs for a 62-year-old with $100K IRA rollover in Texas"';
  }

  return result;
}

// Convert parsed query to QuoteRequest with defaults
export function toQuoteRequest(parsed: ParsedQuery): QuoteRequest | null {
  // Must have at least age and premium to make a valid request
  if (!parsed.age && !parsed.premium) {
    return null;
  }

  return {
    age: parsed.age || 62,
    premium: parsed.premium || 100000,
    state: parsed.state || 'TX',
    fundingType: parsed.fundingType || 'nonQualified',
    productType: parsed.productType,
    termYears: parsed.termYears,
  };
}

// Example queries for help text
export const EXAMPLE_QUERIES = [
  "Show me 5-year MYGAs for a 62-year-old with $100K in IRA rollover funds",
  "Best rates for $500,000 non-qualified in California",
  "What 7-year options are available for a 55 year old with 401k money in Texas?",
  "Find FIAs for someone aged 70 with $250K",
  "Compare 10-year annuities for $1 million IRA in Florida",
];
