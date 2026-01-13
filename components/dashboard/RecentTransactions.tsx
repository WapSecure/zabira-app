"use client";

import { useState } from "react";
import { RightArrowIcon } from "@/components/ui/icons";
import { ArrowDown, ArrowUp } from "lucide-react";

const TRANSACTIONS = [
  {
    id: 1,
    channel: "Giftcard Sell",
    type: "Deposit",
    amount: "1,500.00",
    currency: "NGN",
    fee: "0.00",
    total: "1,500.00",
    reference: "202734856385823593758",
    status: "success",
    date: "Nov 5, 2027",
    time: "03:34:52 PM",
  },
  {
    id: 2,
    channel: "Crypto Sell",
    type: "Withdrawal",
    amount: "0.05",
    currency: "BTC",
    fee: "0.001",
    total: "0.049",
    reference: "202734856385823593759",
    status: "pending",
    date: "Nov 5, 2027",
    time: "02:15:30 PM",
  },
  {
    id: 3,
    channel: "Airtime",
    type: "Deposit",
    amount: "500.00",
    currency: "NGN",
    fee: "5.00",
    total: "495.00",
    reference: "202734856385823593760",
    status: "success",
    date: "Nov 4, 2027",
    time: "10:20:15 AM",
  },
  {
    id: 4,
    channel: "Data",
    type: "Deposit",
    amount: "1,000.00",
    currency: "NGN",
    fee: "10.00",
    total: "990.00",
    reference: "202734856385823593761",
    status: "cancelled",
    date: "Nov 3, 2027",
    time: "08:45:22 AM",
  },
  {
    id: 5,
    channel: "Fiat",
    type: "Withdrawal",
    amount: "2,500.00",
    currency: "USD",
    fee: "25.00",
    total: "2,475.00",
    reference: "202734856385823593762",
    status: "success",
    date: "Nov 2, 2027",
    time: "04:10:18 PM",
  },
];

export default function RecentTransactions() {
  const [showAll, setShowAll] = useState(false);

  const displayedTransactions = showAll
    ? TRANSACTIONS
    : TRANSACTIONS.slice(0, 3);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "bg-green-100 text-green-600";
      case "pending":
        return "bg-yellow-100 text-yellow-600";
      case "cancelled":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
      <div className="flex justify-between items-center mb-6 bg-[#FCFCFC] p-2">
        <h3 className="font-bold text-[#1A1A1A]">Recent Transactions</h3>
        <button
          onClick={() => setShowAll(!showAll)}
          className="flex text-sm items-center gap-1 text-[#0044EE] font-semibold hover:underline"
        >
          {showAll ? "Show Less" : "View All"}
          <RightArrowIcon className="w-4 h-4" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="text-[#718096] border-b border-t border-[#E1E1E2] text-sm font-medium">
            <tr>
              <th className="text-left p-4 text-sm font-medium text-[#1A1A1A5C]">
                Channel
              </th>
              <th className="text-left p-4 text-sm font-medium text-[#1A1A1A5C]">
                Type
              </th>
              <th className="text-left p-4 text-sm font-medium text-[#1A1A1A5C]">
                Amount
              </th>
              <th className="text-left p-4 text-sm font-medium text-[#1A1A1A5C]">
                Fee
              </th>
              <th className="text-left p-4 text-sm font-medium text-[#1A1A1A5C]">
                Total
              </th>
              <th className="text-left p-4 text-sm font-medium text-[#1A1A1A5C]">
                Reference ID
              </th>
              <th className="text-left p-4 text-sm font-medium text-[#1A1A1A5C]">
                Status
              </th>
              <th className="text-left p-4 text-sm font-medium text-[#1A1A1A5C]">
                Date
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E1E1E2]">
            {displayedTransactions.map((transaction) => (
              <tr key={transaction.id} className="hover:bg-[#FCFCFC]">
                <td className="p-4 text-sm font-medium">
                  {transaction.channel}
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    {transaction.type === "Deposit" ? (
                      <ArrowDown className="w-4 h-4 text-green-600" />
                    ) : (
                      <ArrowUp className="w-4 h-4 text-red-600" />
                    )}
                    <span className="text-sm">{transaction.type}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-baseline gap-1">
                    <span className="font-medium">{transaction.amount}</span>
                    <span className="text-sm text-[#1A1A1AB2]">
                      {transaction.currency}
                    </span>
                  </div>
                </td>
                <td className="p-4 text-sm text-[#1A1A1AB2]">
                  {transaction.fee}
                </td>
                <td className="p-4 text-sm font-medium">{transaction.total}</td>
                <td className="p-4 text-sm text-[#1A1A1AB2] font-mono">
                  {transaction.reference}
                </td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      transaction.status
                    )}`}
                  >
                    {transaction.status}
                  </span>
                </td>
                <td className="p-4">
                  <div>
                    <div className="text-sm font-medium">
                      {transaction.date}
                    </div>
                    <div className="text-xs text-[#1A1A1AB2]">
                      {transaction.time}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
