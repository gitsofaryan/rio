"use client"
import { TrendingUp, Zap } from "lucide-react"

interface InvestTabProps {
  addToast: (message: string, type: "success" | "info" | "warning") => void
}

export default function InvestTab({ addToast }: InvestTabProps) {
  const investments = [
    {
      name: "24K Digital Gold",
      icon: "💛",
      balance: 12450,
      change: 1.2,
      gradient: "from-amber-200 to-yellow-200",
      borderColor: "border-amber-300",
      buttonGradient: "from-amber-400 to-yellow-400",
      textColor: "text-amber-900",
      invested: 11800,
    },
    {
      name: "Bitcoin",
      icon: "₿",
      balance: 6250,
      change: 2.8,
      gradient: "from-orange-200 to-red-200",
      borderColor: "border-orange-300",
      buttonGradient: "from-orange-400 to-red-400",
      textColor: "text-orange-900",
      invested: 5900,
    },
  ]

  const recentInvestments = [
    { type: "Gold", amount: 500, date: "Nov 11", profit: "+₹6" },
    { type: "Bitcoin", amount: 1000, date: "Nov 9", profit: "+₹28" },
    { type: "Gold", amount: 300, date: "Nov 7", profit: "+₹4" },
  ]

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-stone-50 via-amber-50 to-stone-50">
      {/* Header */}
      <div className="px-5 pt-4 pb-2 shrink-0 border-b border-amber-200">
        <h1 className="text-2xl font-black text-stone-900">Investments</h1>
        <p className="text-xs text-stone-600 font-semibold mt-0.5">Build wealth passively</p>
      </div>

      {/* Investments - All scrolls */}
      <div className="flex-1 overflow-y-auto px-5 space-y-3 py-4 min-h-0">
        {/* Portfolio Value */}
        <div className="pt-2 pb-2">
          <div className="bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl p-4 shadow-md">
            <p className="text-white/95 text-xs mb-0.5 font-medium">Portfolio Value</p>
            <p className="text-white text-2xl font-black">₹18,700</p>
            <p className="text-white/80 text-xs mt-1 font-semibold flex items-center gap-1">
              <TrendingUp size={12} /> +3.8% this month
            </p>
          </div>
        </div>

        {/* Smart Score */}
        <div className="pb-2">
          <div className="bg-gradient-to-br from-amber-200 to-orange-300 rounded-2xl p-4 shadow-md border border-amber-400">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-amber-900 font-bold mb-0.5">Smart Score</p>
                <p className="text-2xl font-black text-amber-950">89/100</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-amber-900">Better than</p>
                <p className="font-black text-lg text-amber-950">82%</p>
              </div>
            </div>
          </div>
        </div>

        {investments.map((inv, idx) => (
          <div key={idx}>
            <h3 className="text-xs font-black text-stone-900 mb-2 flex items-center gap-2 uppercase tracking-wide">
              <span className="text-lg">{inv.icon}</span> {inv.name}
            </h3>
            <div
              className={`bg-gradient-to-br ${inv.gradient} rounded-2xl p-3 shadow-md border ${inv.borderColor} group hover:shadow-lg hover:-translate-y-0.5 transition-all`}
            >
              <div className="flex justify-between items-end mb-2">
                <div>
                  <p className={`text-xs ${inv.textColor} font-bold mb-0.5`}>Balance</p>
                  <p className={`text-xl font-black ${inv.textColor}`}>₹{inv.balance.toLocaleString()}</p>
                </div>
                <p className="text-green-600 font-black text-sm flex items-center gap-1">
                  <TrendingUp size={14} /> +{inv.change}%
                </p>
              </div>
              <div className="w-full h-2 bg-stone-300 rounded-full overflow-hidden mb-2">
                <div
                  className={`bg-gradient-to-r ${inv.buttonGradient} h-2 rounded-full`}
                  style={{ width: `${Math.min((inv.balance / 20000) * 100, 100)}%` }}
                ></div>
              </div>
              <p className={`text-xs ${inv.textColor} font-medium`}>Performance strong</p>
            </div>
            <button
              onClick={() => addToast(`Added ₹500 to ${inv.name}`, "success")}
              className={`w-full mt-2 py-2 bg-gradient-to-r ${inv.buttonGradient} ${inv.textColor} rounded-xl font-bold text-xs hover:shadow-md active:scale-95 transition shadow-sm`}
            >
              Invest
            </button>
          </div>
        ))}

        {/* AI Suggestion */}
        <div className="pb-2">
          <div className="bg-gradient-to-br from-purple-200 to-pink-300 rounded-2xl p-3 shadow-md border border-purple-400">
            <p className="text-xs text-purple-900 font-bold mb-1 flex items-center gap-1">
              <Zap size={14} /> Rio's Tip
            </p>
            <p className="text-xs text-purple-900 font-medium">Gold up 2.3% this week. Convert ₹500?</p>
            <button
              onClick={() => addToast("Applied Rio suggestion!", "success")}
              className="mt-2 text-xs font-bold text-purple-900 hover:text-purple-800 underline"
            >
              Approve →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
