'use client';

import { useState } from 'react';
import { parseNaturalLanguageQuery, toQuoteRequest, EXAMPLE_QUERIES } from '@/lib/queryParser';
import { QuoteRequest } from '@/types/annuity';

interface AIQueryChatProps {
  onQueryParsed: (params: QuoteRequest) => void;
  isLoading: boolean;
}

export default function AIQueryChat({ onQueryParsed, isLoading }: AIQueryChatProps) {
  const [query, setQuery] = useState('');
  const [lastParsed, setLastParsed] = useState<{
    interpretation: string;
    confidence: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setError(null);
    const parsed = parseNaturalLanguageQuery(query);
    setLastParsed({
      interpretation: parsed.interpretation,
      confidence: parsed.confidence,
    });

    const request = toQuoteRequest(parsed);
    if (request) {
      onQueryParsed(request);
    } else {
      setError('Could not understand the query. Please include at least an age or premium amount.');
    }
  };

  const handleExampleClick = (example: string) => {
    setQuery(example);
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg shadow-md p-6 text-white">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-semibold">AI Quote Assistant</h3>
          <p className="text-sm text-blue-100">Ask in plain English - I&apos;ll find matching products</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., Show me 5-year MYGAs for a 62-year-old with $100K..."
            className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            )}
          </button>
        </div>
      </form>

      {/* Parse Result */}
      {lastParsed && (
        <div className={`mb-4 p-3 rounded-lg ${lastParsed.confidence >= 75 ? 'bg-green-500/20' : lastParsed.confidence >= 50 ? 'bg-yellow-500/20' : 'bg-red-500/20'}`}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-medium">Understanding</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${lastParsed.confidence >= 75 ? 'bg-green-500' : lastParsed.confidence >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}>
              {lastParsed.confidence}% confidence
            </span>
          </div>
          <p className="text-sm text-blue-100">{lastParsed.interpretation}</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mb-4 p-3 bg-red-500/20 rounded-lg">
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Example Queries */}
      <div>
        <p className="text-xs text-blue-200 mb-2">Try these examples:</p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_QUERIES.slice(0, 3).map((example, idx) => (
            <button
              key={idx}
              onClick={() => handleExampleClick(example)}
              className="text-xs px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-full transition-colors truncate max-w-[280px]"
              title={example}
            >
              {example.length > 45 ? example.substring(0, 45) + '...' : example}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
