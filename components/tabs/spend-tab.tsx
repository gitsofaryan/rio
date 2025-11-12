"use client"

import { AlertCircle, Check } from "lucide-react"

interface SpendTabProps {
  addToast: (message: string, type: "success" | "info" | "warning") => void
}

export default function SpendTab({ addToast }: SpendTabProps) {
  const categories = [
    { label: "Food", value: 42, amount: "₹5,280", color: "from-amber-400 to-orange-500" },
    { label: "Travel", value: 28, amount: "₹3,517", color: "from-blue-400 to-cyan-500" },
    { label: "Subscriptions", value: 15, amount: "₹1,884", color: "from-pink-400 to-rose-500" },
    { label: "Shopping", value: 10, amount: "₹1,256", color: "from-green-400 to-emerald-500" },
  ]

  const recentTransactions = [
    { emoji: "🍕", name: "Domino's Pizza", amount: 380, date: "Today", category: "Food" },
    { emoji: "☕", name: "Starbucks", amount: 250, date: "Today", category: "Food" },
    { emoji: "🚕", name: "Uber", amount: 180, date: "Yesterday", category: "Travel" },
    { emoji: "🎬", name: "Netflix", amount: 649, date: "Nov 10", category: "Subscriptions" },
    { emoji: "🍔", name: "Swiggy", amount: 420, date: "Nov 9", category: "Food" },
  ]

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-stone-50 via-amber-50 to-stone-50">
      {/* Header */}
      <div className="px-5 pt-4 pb-2 shrink-0 border-b border-amber-200">
        <h1 className="text-2xl font-black text-stone-900">Spending</h1>
        <p className="text-xs text-stone-600 font-semibold mt-0.5">Smart insights on your money</p>
      </div>

      {/* Insights - This scrolls */}
      <div className="flex-1 overflow-y-auto px-5 space-y-3 py-4 min-h-0">
        {/* Total Spending */}
        <div className="pb-2">
          <p className="text-xs text-stone-500 font-semibold uppercase tracking-wide mb-1">This Month</p>
          <p className="text-2xl font-black text-red-600">₹12,560</p>
        </div>

        {/* Breakdown */}
        <div className="bg-white rounded-2xl p-4 shadow-md border border-stone-200">
          {categories.map((cat, idx) => (
            <div key={idx} className={`${idx > 0 ? "border-t border-stone-200 " : ""}pt-3 ${idx > 0 ? "mt-3" : ""}`}>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-sm font-black text-stone-900">{cat.label}</span>
                <span className="text-xs font-black text-stone-700">{cat.value}%</span>
              </div>
              <div className="flex gap-2 items-center">
                <div className="flex-1 bg-stone-300 rounded-full h-2 overflow-hidden border border-white/50">
                  <div
                    className={`bg-gradient-to-r ${cat.color} h-2 rounded-full transition-all`}
                    style={{ width: `${cat.value}%` }}
                  ></div>
                </div>
                <span className="text-xs text-stone-700 font-bold whitespace-nowrap">{cat.amount}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl p-4 shadow-md border border-stone-200">
          <p className="text-sm font-black text-stone-900 mb-3">Recent Transactions</p>
          <div className="space-y-2">
            {recentTransactions.map((txn, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b border-stone-100 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-stone-100 rounded-full flex items-center justify-center text-xl">
                    {txn.emoji}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-stone-900">{txn.name}</p>
                    <p className="text-xs text-stone-500">{txn.date} • {txn.category}</p>
                  </div>
                </div>
                <p className="text-sm font-black text-red-600">-₹{txn.amount}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-200 to-blue-300 rounded-2xl p-3 shadow-md border border-blue-400">
          <div className="flex items-start gap-2">
            <AlertCircle size={16} className="text-blue-900 mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-blue-900 font-bold mb-0.5">Pattern Alert</p>
              <p className="text-xs font-medium text-blue-900">Most spending on weekends</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-200 to-amber-300 rounded-2xl p-3 shadow-md border border-amber-400">
          <div className="flex items-start gap-2">
            <Check size={16} className="text-amber-900 mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-amber-900 font-bold mb-0.5">Smart Nudge</p>
              <p className="text-xs font-medium text-amber-900">Cancel SonyLIV → Save ₹499/month</p>
              <button
                onClick={() => addToast("Subscription cancelled!", "success")}
                className="text-xs font-bold text-amber-900 hover:text-amber-800 mt-1"
              >
                Fix →
              </button>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-200 to-emerald-300 rounded-2xl p-3 shadow-md border border-emerald-400">
          <p className="text-xs text-emerald-900 font-bold mb-0.5">Weekly Challenge</p>
          <p className="text-xs font-medium text-emerald-900">Cash-only weekend = ₹600 saved</p>
          <button
            onClick={() => addToast("Challenge accepted!", "success")}
            className="text-xs font-bold text-emerald-900 hover:text-emerald-800 mt-1"
          >
            Accept →
          </button>
        </div>

        <div className="bg-gradient-to-br from-purple-300 to-pink-300 rounded-2xl p-3 shadow-md border border-pink-400">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-purple-900 font-bold mb-0.5">Smart Score</p>
              <p className="font-black text-purple-900 text-lg">89/100</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-purple-900">Better than</p>
              <p className="font-black text-sm text-purple-900">82%</p>
            </div>
          </div>
        </div>

        <button
          onClick={() => addToast("Budget optimization started!", "info")}
          className="w-full py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl font-bold text-xs hover:shadow-md active:scale-95 transition shadow-sm"
        >
          Let Rio Fix Budget
        </button>
      </div>
    </div>
  )
}
