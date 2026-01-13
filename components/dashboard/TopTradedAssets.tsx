'use client'

import { TrendingUp, TrendingDown } from 'lucide-react'

const assets = [
  { name: 'Bitcoin', symbol: 'BTC', change: 0.54, logo: '₿' },
  { name: 'Amazon Giftcard', symbol: 'AMZN', change: -12.09, logo: '🎁' },
  { name: 'Ethereum', symbol: 'ETH', change: 2.15, logo: 'Ξ' },
  { name: 'Spotify Premium', symbol: 'SPOT', change: 0.89, logo: '🎵' },
  { name: 'Tether', symbol: 'USDT', change: 0.01, logo: '₮' },
]

export default function TopTradedAssets() {
  return (
    <div className="bg-white rounded-lg border border-neutral-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold">Top traded assets this week</h3>
        <button className="px-4 py-2 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary/90">
          Trade Now →
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {assets.map((asset) => (
          <div
            key={asset.symbol}
            className="bg-neutral-100 rounded-lg p-4 flex flex-col items-center text-center"
          >
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl mb-3">
              {asset.logo}
            </div>
            <h4 className="font-medium mb-1">{asset.name}</h4>
            <p className="text-sm text-neutral-300 mb-2">({asset.symbol})</p>
            <div className={`flex items-center ${asset.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {asset.change >= 0 ? (
                <TrendingUp className="w-4 h-4 mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 mr-1" />
              )}
              <span className="text-sm font-medium">
                {asset.change >= 0 ? '+' : ''}{asset.change}%
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <button className="flex items-center gap-2 text-primary font-medium hover:underline">
          <Gift className="w-5 h-5" />
          <span>Earn Rewards</span>
          <span>→</span>
        </button>
      </div>
    </div>
  )
}

const Gift = ({ className }: { className: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
  </svg>
)