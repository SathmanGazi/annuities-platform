'use client';

import { useState } from 'react';
import {
  QuoteRequest,
  US_STATES,
  FUNDING_TYPES,
  PRODUCT_TYPES,
  TERM_OPTIONS,
  FundingType,
  ProductType,
} from '@/types/annuity';

interface QuoteFormProps {
  onSubmit: (params: QuoteRequest) => void;
  isLoading: boolean;
}

export default function QuoteForm({ onSubmit, isLoading }: QuoteFormProps) {
  const [age, setAge] = useState<number>(62);
  const [premium, setPremium] = useState<number>(100000);
  const [state, setState] = useState<string>('MA');
  const [fundingType, setFundingType] = useState<FundingType>('iraRollover');
  const [productType, setProductType] = useState<ProductType>('All');
  const [termYears, setTermYears] = useState<number>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      age,
      premium,
      state,
      fundingType,
      productType,
      termYears: termYears || undefined,
    });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-black mb-6">Get Annuity Quotes</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Age */}
        <div>
          <label htmlFor="age" className="block text-sm font-medium text-black mb-1">
            Client Age
          </label>
          <input
            type="number"
            id="age"
            min={18}
            max={100}
            value={age}
            onChange={(e) => setAge(parseInt(e.target.value) || 0)}
            className="w-full px-3 py-2 bg-white text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>

        {/* Premium */}
        <div>
          <label htmlFor="premium" className="block text-sm font-medium text-black mb-1">
            Premium Amount
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2 text-black">$</span>
            <input
              type="number"
              id="premium"
              min={5000}
              max={10000000}
              step={1000}
              value={premium}
              onChange={(e) => setPremium(parseInt(e.target.value) || 0)}
              className="w-full pl-7 pr-3 py-2 bg-white text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">Min: $5,000</p>
        </div>

        {/* State */}
        <div>
          <label htmlFor="state" className="block text-sm font-medium text-black mb-1">
            State
          </label>
          <select
            id="state"
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="w-full px-3 py-2 bg-white text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            {US_STATES.map((s) => (
              <option key={s.code} value={s.code}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        {/* Funding Type */}
        <div>
          <label htmlFor="fundingType" className="block text-sm font-medium text-black mb-1">
            Funding Type
          </label>
          <select
            id="fundingType"
            value={fundingType}
            onChange={(e) => setFundingType(e.target.value as FundingType)}
            className="w-full px-3 py-2 bg-white text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            {FUNDING_TYPES.map((ft) => (
              <option key={ft.value} value={ft.value}>
                {ft.label}
              </option>
            ))}
          </select>
        </div>

        {/* Product Type */}
        <div>
          <label htmlFor="productType" className="block text-sm font-medium text-black mb-1">
            Product Type
          </label>
          <select
            id="productType"
            value={productType}
            onChange={(e) => setProductType(e.target.value as ProductType)}
            className="w-full px-3 py-2 bg-white text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {PRODUCT_TYPES.map((pt) => (
              <option key={pt.value} value={pt.value}>
                {pt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Term */}
        <div>
          <label htmlFor="termYears" className="block text-sm font-medium text-black mb-1">
            Term Length
          </label>
          <select
            id="termYears"
            value={termYears}
            onChange={(e) => setTermYears(parseInt(e.target.value))}
            className="w-full px-3 py-2 bg-white text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {TERM_OPTIONS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Submit Button */}
      <div className="mt-6">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Getting Quotes...
            </span>
          ) : (
            'Get Quotes'
          )}
        </button>
      </div>

      {/* Quick Stats */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-sm text-black">
          Searching for: <span className="font-semibold">{formatCurrency(premium)}</span> |{' '}
          <span className="font-semibold">{age} years old</span> |{' '}
          <span className="font-semibold">{US_STATES.find((s) => s.code === state)?.name}</span> |{' '}
          <span className="font-semibold">{FUNDING_TYPES.find((ft) => ft.value === fundingType)?.label}</span>
        </p>
      </div>
    </form>
  );
}
