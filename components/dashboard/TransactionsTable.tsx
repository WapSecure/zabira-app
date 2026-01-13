'use client'

import { ArrowDown, ArrowUp, Eye } from 'lucide-react'
import { useState } from 'react'

const TRANSACTIONS = [
  {
    id: 1,
    channel: 'Giftcard Sell',
    type: 'Deposit',
    amount: '1,500.00',
    currency: 'NGN',
    fee: '0.00',
    total: '1,500.00',
    reference: '202734856385823593758',
    status: 'success',
    date: 'Nov 5, 2027',
    time: '03:34:52 PM',
  },
  // Add more transactions...
]

export default function TransactionsTable() {
  const [showAll, setShowAll] = useState(false)
  
  const displayedTransactions = showAll ? TRANSACTIONS : TRANSACTIONS.slice(0, 5)

  return (
    <div className="mt-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold">Recent Transactions</h3>
        <button
          onClick={() => setShowAll(!showAll)}
          className="flex items-center gap-2 text-primary font-medium hover:underline"
        >
          {showAll ? 'Show Less' : 'View All'}
          <Eye className="w-4 h-4" />
        </button>
      </div>

      <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-neutral-300">Channel</th>
                <th className="text-left p-4 text-sm font-medium text-neutral-300">Type</th>
                <th className="text-left p-4 text-sm font-medium text-neutral-300">Amount</th>
                <th className="text-left p-4 text-sm font-medium text-neutral-300">Fee</th>
                <th className="text-left p-4 text-sm font-medium text-neutral-300">Total</th>
                <th className="text-left p-4 text-sm font-medium text-neutral-300">Reference ID</th>
                <th className="text-left p-4 text-sm font-medium text-neutral-300">Status</th>
                <th className="text-left p-4 text-sm font-medium text-neutral-300">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {displayedTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-neutral-50">
                  <td className="p-4 text-sm">{transaction.channel}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {transaction.type === 'Deposit' ? (
                        <ArrowDown className="w-4 h-4 text-green-600" />
                      ) : (
                        <ArrowUp className="w-4 h-4 text-red-600" />
                      )}
                      <span className="text-sm">{transaction.type}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <span className="font-medium">{transaction.amount}</span>
                      <span className="text-sm text-neutral-300">{transaction.currency}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm">{transaction.fee}</td>
                  <td className="p-4 text-sm font-medium">{transaction.total}</td>
                  <td className="p-4 text-sm text-neutral-300">{transaction.reference}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium
                      ${transaction.status === 'success' ? 'bg-green-100 text-green-600' :
                        transaction.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                        'bg-red-100 text-red-600'}`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div>
                      <div className="text-sm">{transaction.date}</div>
                      <div className="text-xs text-neutral-300">{transaction.time}</div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}