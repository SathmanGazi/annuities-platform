import { NextRequest, NextResponse } from 'next/server';
import { mockQuoteResults, filterQuotes, sortQuotes } from '@/data/mockData';
import { QuoteRequest, QuoteResult } from '@/types/annuity';

export async function POST(request: NextRequest) {
  try {
    const body: QuoteRequest = await request.json();

    const { age, premium, state, fundingType, productType, termYears, sortBy, sortOrder } = body;

    // Validate required fields
    if (!age || !premium || !state || !fundingType) {
      return NextResponse.json(
        { error: 'Missing required fields: age, premium, state, fundingType' },
        { status: 400 }
      );
    }

    // Validate age
    if (age < 18 || age > 100) {
      return NextResponse.json({ error: 'Age must be between 18 and 100' }, { status: 400 });
    }

    // Validate premium
    if (premium < 5000) {
      return NextResponse.json({ error: 'Minimum premium is $5,000' }, { status: 400 });
    }

    // Filter results based on criteria
    let results: QuoteResult[] = filterQuotes(mockQuoteResults, {
      age,
      premium,
      state,
      termYears,
      productType,
      fundingType,
    });

    // Sort results
    results = sortQuotes(results, sortBy || 'rate', sortOrder || 'desc');

    // Return response with metadata
    return NextResponse.json({
      success: true,
      count: results.length,
      query: {
        age,
        premium,
        state,
        fundingType,
        productType: productType || 'All',
        termYears: termYears || 'Any',
      },
      results,
    });
  } catch (error) {
    console.error('Quote API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET() {
  // Return all products (for initial load or debugging)
  return NextResponse.json({
    success: true,
    count: mockQuoteResults.length,
    results: mockQuoteResults,
  });
}
