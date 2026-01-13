import { Copy, Users } from 'lucide-react'

export default function DoMoreSection() {
  return (
    <div className="mt-8">
      <h3 className="text-xl font-semibold mb-6">Do more on Zabira!</h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-neutral-200 p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <StoreIcon className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-semibold mb-2">Become a Merchant</h4>
              <p className="text-neutral-300 mb-4">
                Get access to APIs and assets for your merchant profile
              </p>
              <button className="flex items-center gap-2 text-primary font-medium hover:underline">
                Apply Now →
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-neutral-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CoinIcon className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold">Refer and Earn</h4>
              </div>
            </div>
            <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-neutral-100 rounded-lg hover:bg-neutral-200">
              <Copy className="w-4 h-4" />
              Referral Code
            </button>
          </div>
          
          <p className="text-sm text-neutral-300 mb-4">
            Invite 10 people and get 100 points to use in amazing rewards! T&C Apply.
          </p>
          
          <button className="flex items-center gap-2 text-primary font-medium hover:underline">
            <Users className="w-4 h-4" />
            Invite your friends →
          </button>
        </div>
      </div>
    </div>
  )
}

const StoreIcon = ({ className }: { className: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
)

const CoinIcon = ({ className }: { className: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
)