'use client';

import { useState } from 'react';
import { QuoteResult } from '@/types/annuity';

interface ResultsTableProps {
  results: QuoteResult[];
  isLoading: boolean;
}

export default function ResultsTable({ results, isLoading }: ResultsTableProps) {
  const [selectedProduct, setSelectedProduct] = useState<QuoteResult | null>(null);
  const [sortField, setSortField] = useState<'rate' | 'term' | 'company'>('rate');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const sortedResults = [...results].sort((a, b) => {
    let comparison = 0;
    switch (sortField) {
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
    return sortDir === 'desc' ? -comparison : comparison;
  });

  const handleSort = (field: 'rate' | 'term' | 'company') => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const formatRate = (rate: number | undefined) => {
    if (rate === undefined || rate === 0) return 'Index-Linked';
    return `${rate.toFixed(2)}%`;
  };

  const formatSurrenderCharges = (charges: number[]) => {
    return charges.map((c) => `${c}%`).join(' / ');
  };

  const getRatingColor = (rating?: string) => {
    if (!rating) return 'bg-gray-100 text-gray-600';
    if (rating.startsWith('A+')) return 'bg-green-100 text-green-800';
    if (rating.startsWith('A')) return 'bg-blue-100 text-blue-800';
    if (rating.startsWith('B')) return 'bg-yellow-100 text-yellow-800';
    return 'bg-gray-100 text-gray-600';
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-8 w-8 bg-blue-200 rounded-full mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-48 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-32"></div>
        </div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 className="mt-4 text-lg font-medium text-gray-900">No products found</h3>
        <p className="mt-2 text-gray-500">Try adjusting your search criteria</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">
            {results.length} Product{results.length !== 1 ? 's' : ''} Found
          </h3>
          <div className="flex gap-2">
            <button
              onClick={() => handleSort('rate')}
              className={`px-3 py-1 text-sm rounded ${sortField === 'rate' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}
            >
              Rate {sortField === 'rate' && (sortDir === 'desc' ? '↓' : '↑')}
            </button>
            <button
              onClick={() => handleSort('term')}
              className={`px-3 py-1 text-sm rounded ${sortField === 'term' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}
            >
              Term {sortField === 'term' && (sortDir === 'desc' ? '↓' : '↑')}
            </button>
            <button
              onClick={() => handleSort('company')}
              className={`px-3 py-1 text-sm rounded ${sortField === 'company' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}
            >
              Company {sortField === 'company' && (sortDir === 'desc' ? '↓' : '↑')}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rating
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Term
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Bonus
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Features
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sortedResults.map((product, idx) => (
                <tr key={product.productId} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{product.productName}</div>
                    <div className="text-sm text-gray-500">{product.companyName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded ${getRatingColor(product.ratingAmBest)}`}>
                      {product.ratingAmBest || 'N/A'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-600">
                      {product.interestType === 'Multi-Year Guaranteed' ? 'MYGA' : 'FIA'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">{product.termYears} yr</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-lg font-bold text-green-600">
                      {formatRate(product.effectiveRate || product.initialRate)}
                    </span>
                    {product.minGuaranteedRate && (
                      <div className="text-xs text-gray-500">Min: {product.minGuaranteedRate}%</div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {product.bonusPercent ? (
                      <div>
                        <span className="text-sm font-medium text-purple-600">{product.bonusPercent}%</span>
                        <div className="text-xs text-gray-500">{product.bonusType}</div>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {product.hasMva && (
                        <span className="px-1.5 py-0.5 text-xs bg-orange-100 text-orange-700 rounded">MVA</span>
                      )}
                      {product.hasRop && (
                        <span className="px-1.5 py-0.5 text-xs bg-green-100 text-green-700 rounded">ROP</span>
                      )}
                      {product.annualFreePercent && (
                        <span className="px-1.5 py-0.5 text-xs bg-blue-100 text-blue-700 rounded">
                          {product.annualFreePercent}% Free
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-xl font-semibold text-gray-800">{selectedProduct.productName}</h3>
              <button onClick={() => setSelectedProduct(null)} className="text-gray-400 hover:text-gray-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Company & Rating */}
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-lg font-medium text-gray-900">{selectedProduct.companyName}</p>
                  <p className="text-sm text-gray-500">{selectedProduct.interestType}</p>
                </div>
                <span className={`px-3 py-1 text-sm font-medium rounded ${getRatingColor(selectedProduct.ratingAmBest)}`}>
                  AM Best: {selectedProduct.ratingAmBest || 'N/A'}
                </span>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-green-600">
                    {formatRate(selectedProduct.effectiveRate || selectedProduct.initialRate)}
                  </p>
                  <p className="text-sm text-gray-500">Interest Rate</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-blue-600">{selectedProduct.termYears} Years</p>
                  <p className="text-sm text-gray-500">Term Length</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-purple-600">
                    {selectedProduct.bonusPercent ? `${selectedProduct.bonusPercent}%` : 'None'}
                  </p>
                  <p className="text-sm text-gray-500">Bonus</p>
                </div>
              </div>

              {/* Surrender Schedule */}
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Surrender Charges</h4>
                <div className="flex gap-2 flex-wrap">
                  {selectedProduct.surrenderCharges.map((charge, idx) => (
                    <div key={idx} className="bg-gray-100 px-3 py-2 rounded text-center min-w-[60px]">
                      <p className="text-sm font-medium text-gray-900">{charge}%</p>
                      <p className="text-xs text-gray-500">Yr {idx + 1}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Features</h4>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${selectedProduct.hasMva ? 'bg-orange-500' : 'bg-gray-300'}`}></span>
                    <span className="text-sm text-gray-600">Market Value Adjustment (MVA)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${selectedProduct.hasRop ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                    <span className="text-sm text-gray-600">Return of Premium</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    <span className="text-sm text-gray-600">{selectedProduct.annualFreePercent}% Annual Free Withdrawal</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${selectedProduct.qualified ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                    <span className="text-sm text-gray-600">Qualified Funds Eligible</span>
                  </div>
                </div>
              </div>

              {/* Waivers */}
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Available Waivers</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.waivers.map((waiver) => (
                    <span key={waiver} className="px-2 py-1 bg-green-100 text-green-700 text-sm rounded">
                      {waiver}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
              <button
                onClick={() => setSelectedProduct(null)}
                className="w-full px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
