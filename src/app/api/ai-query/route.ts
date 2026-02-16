import { NextRequest, NextResponse } from 'next/server';
import { parseNaturalLanguageQuery, toQuoteRequest } from '@/lib/queryParser';
import { mockQuoteResults, filterQuotes, sortQuotes } from '@/data/mockData';

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json();

    if (!query || typeof query !== 'string') {
      return NextResponse.json(
        { error: 'Query string is required' },
        { status: 400 }
      );
    }

    // Parse the natural language query
    const parsed = parseNaturalLanguageQuery(query);
    const quoteRequest = toQuoteRequest(parsed);

    if (!quoteRequest) {
      return NextResponse.json({
        success: false,
        error: 'Could not understand the query. Please include at least an age or premium amount.',
        parsed: {
          interpretation: parsed.interpretation,
          confidence: parsed.confidence,
        },
        results: [],
      });
    }

    // Filter results based on parsed parameters
    let results = filterQuotes(mockQuoteResults, {
      age: quoteRequest.age,
      premium: quoteRequest.premium,
      state: quoteRequest.state,
      termYears: quoteRequest.termYears,
      productType: quoteRequest.productType,
      fundingType: quoteRequest.fundingType,
    });

    // Sort by rate descending
    results = sortQuotes(results, 'rate', 'desc');

    return NextResponse.json({
      success: true,
      parsed: {
        interpretation: parsed.interpretation,
        confidence: parsed.confidence,
        extractedParams: quoteRequest,
      },
      count: results.length,
      results,
    });
  } catch (error) {
    console.error('AI Query API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
