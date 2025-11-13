"use client"
import {
  FaBitcoin, FaChartLine, FaCoins, FaGem, FaRocket,
  FaTrophy, FaFire, FaBolt, FaChartPie, FaCog, FaRupeeSign, FaCalendarAlt
} from "react-icons/fa"
import {
  GiGoldBar, GiDiamonds, GiTwoCoins, GiReceiveMoney, GiPayMoney
} from "react-icons/gi"
import { RiStockFill } from "react-icons/ri"
import { MdTrendingUp } from "react-icons/md"
import { useState } from "react"

interface InvestTabProps {
  addToast: (message: string, type: "success" | "info" | "warning") => void
}

export default function InvestTab({ addToast }: InvestTabProps) {
  const [showAutoInvestModal, setShowAutoInvestModal] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState<"gold" | "bitcoin">("gold")
  const [frequency, setFrequency] = useState<"daily" | "weekly" | "monthly">("daily")
  const [amount, setAmount] = useState(500)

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

  const frequencyOptions = [
    { id: "daily" as const, label: "Daily", emoji: "📅" },
    { id: "weekly" as const, label: "Weekly", emoji: "📆" },
    { id: "monthly" as const, label: "Monthly", emoji: "🗓️" },
  ]

  const amountPresets = [100, 250, 500, 1000, 2000, 5000]

  const handleSetupAutoInvest = () => {
    const assetName = selectedAsset === "gold" ? "Gold" : "Bitcoin"
    addToast(
      `Auto-invest set! ₹${amount} ${frequency} to ${assetName} 🎯`,
      "success"
    )
    setShowAutoInvestModal(false)
  }

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="px-5 pt-4 pb-3 shrink-0 border-b-2 border-purple-200 bg-gradient-to-r from-indigo-50 to-purple-50">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-purple-900 flex items-center gap-2">
              <FaChartLine className="text-purple-600" /> Invest
            </h1>
            <p className="text-xs text-purple-700 font-bold mt-1">Money making money! 💸🚀</p>
          </div>
          <button
            onClick={() => setShowAutoInvestModal(true)}
            className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-2.5 rounded-xl shadow-lg hover:shadow-xl active:scale-95 transition border-2 border-purple-700"
          >
            <FaCog size={20} />
          </button>
        </div>
      </div>

      {/* Investments - All scrolls */}
      <div className="flex-1 overflow-y-auto px-5 space-y-4 py-4 min-h-0">
        {/* Portfolio Value */}
        <div className="bg-gradient-to-br from-emerald-100 to-teal-200 rounded-2xl p-4 shadow-lg border-2 border-emerald-300">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <FaChartPie className="text-emerald-700" size={18} />
                <p className="text-xs text-emerald-800 font-black uppercase tracking-wide">Portfolio Power</p>
              </div>
              <p className="text-3xl font-black text-emerald-900">₹18,700</p>
              <div className="flex items-center gap-1 mt-1">
                <MdTrendingUp size={14} className="text-emerald-600" />
                <p className="text-xs font-bold text-emerald-700">+3.8% this month 🔥</p>
              </div>
            </div>
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg">
              <FaRocket className="text-white" size={28} />
            </div>
          </div>
        </div>

        {/* Smart Score */}
        <div className="bg-gradient-to-br from-amber-100 to-orange-200 rounded-2xl p-4 shadow-lg border-2 border-amber-300">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <FaTrophy className="text-amber-700" size={18} />
                <p className="text-xs text-amber-900 font-black uppercase">Investment IQ</p>
              </div>
              <p className="text-3xl font-black text-amber-950">89<span className="text-lg">/100</span></p>
              <p className="text-xs font-bold text-amber-800 mt-1">Genius level! 🧠✨</p>
            </div>
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
              <FaTrophy className="text-white" size={28} />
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
                  <MdTrendingUp size={14} /> +{inv.change}%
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
              <FaBolt size={14} /> Rio's Tip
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

        {/* Recent Investments */}
        <div className="pb-4">
          <h3 className="text-xs font-black text-stone-900 mb-2 uppercase tracking-wide">
            Recent Activity
          </h3>
          <div className="space-y-2">
            {recentInvestments.map((inv, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-3 shadow-sm border border-stone-200 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center text-white font-black text-xs">
                    {inv.type === "Gold" ? "💛" : "₿"}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-900">{inv.type}</p>
                    <p className="text-xs text-stone-500 font-medium">{inv.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-stone-900">₹{inv.amount}</p>
                  <p className="text-xs font-bold text-green-600">{inv.profit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Auto-Invest Modal */}
      {showAutoInvestModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-2xl max-h-[85vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-black text-stone-900">Auto-Invest Setup</h2>
              <button
                onClick={() => setShowAutoInvestModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                ✕
              </button>
            </div>

            <p className="text-sm text-stone-600 mb-4">
              Set up recurring investments to build wealth automatically
            </p>

            {/* Asset Selection */}
            <div className="mb-5">
              <p className="text-xs font-black text-stone-900 mb-2 uppercase tracking-wide">
                Choose Asset
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setSelectedAsset("gold")}
                  className={`p-3 rounded-xl border-2 transition-all ${selectedAsset === "gold"
                    ? "border-amber-400 bg-gradient-to-br from-amber-100 to-yellow-100 shadow-md"
                    : "border-stone-200 bg-stone-50 hover:border-stone-300"
                    }`}
                >
                  <p className="text-2xl mb-1">💛</p>
                  <p className="text-xs font-black text-stone-900">Digital Gold</p>
                  <p className="text-xs text-green-600 font-bold mt-1">+1.2%</p>
                </button>
                <button
                  onClick={() => setSelectedAsset("bitcoin")}
                  className={`p-3 rounded-xl border-2 transition-all ${selectedAsset === "bitcoin"
                    ? "border-orange-400 bg-gradient-to-br from-orange-100 to-red-100 shadow-md"
                    : "border-stone-200 bg-stone-50 hover:border-stone-300"
                    }`}
                >
                  <p className="text-2xl mb-1">₿</p>
                  <p className="text-xs font-black text-stone-900">Bitcoin</p>
                  <p className="text-xs text-green-600 font-bold mt-1">+2.8%</p>
                </button>
              </div>
            </div>

            {/* Frequency Selection */}
            <div className="mb-5">
              <p className="text-xs font-black text-stone-900 mb-2 uppercase tracking-wide flex items-center gap-1">
                <FaCalendarAlt size={12} /> Investment Frequency
              </p>
              <div className="grid grid-cols-3 gap-2">
                {frequencyOptions.map((freq) => (
                  <button
                    key={freq.id}
                    onClick={() => setFrequency(freq.id)}
                    className={`p-3 rounded-xl border-2 transition-all ${frequency === freq.id
                      ? "border-violet-400 bg-gradient-to-br from-violet-100 to-purple-100 shadow-md"
                      : "border-stone-200 bg-stone-50 hover:border-stone-300"
                      }`}
                  >
                    <p className="text-xl mb-1">{freq.emoji}</p>
                    <p className="text-xs font-black text-stone-900">{freq.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Amount Selection */}
            <div className="mb-5">
              <p className="text-xs font-black text-stone-900 mb-2 uppercase tracking-wide flex items-center gap-1">
                <FaRupeeSign size={12} /> Investment Amount
              </p>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {amountPresets.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setAmount(preset)}
                    className={`py-2 px-3 rounded-xl border-2 transition-all ${amount === preset
                      ? "border-emerald-400 bg-gradient-to-br from-emerald-100 to-teal-100 shadow-md"
                      : "border-stone-200 bg-stone-50 hover:border-stone-300"
                      }`}
                  >
                    <p className="text-sm font-black text-stone-900">₹{preset}</p>
                  </button>
                ))}
              </div>

              {/* Custom Amount Input */}
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500 font-bold">₹</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full pl-8 pr-4 py-2.5 border-2 border-stone-300 rounded-xl font-black text-stone-900 focus:border-violet-400 focus:outline-none"
                  placeholder="Custom amount"
                />
              </div>
            </div>

            {/* Summary Card */}
            <div className="bg-gradient-to-br from-violet-100 to-purple-200 rounded-xl p-4 mb-4 border border-violet-300">
              <p className="text-xs text-violet-900 font-bold mb-2">Summary</p>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-xs text-violet-900 font-medium">Asset:</span>
                  <span className="text-xs text-violet-900 font-black">
                    {selectedAsset === "gold" ? "💛 Gold" : "₿ Bitcoin"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-violet-900 font-medium">Frequency:</span>
                  <span className="text-xs text-violet-900 font-black capitalize">{frequency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-violet-900 font-medium">Amount:</span>
                  <span className="text-xs text-violet-900 font-black">₹{amount}</span>
                </div>
                <div className="border-t border-violet-300 pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="text-xs text-violet-900 font-bold">Est. Monthly:</span>
                    <span className="text-sm text-violet-900 font-black">
                      ₹{frequency === "daily" ? amount * 30 : frequency === "weekly" ? amount * 4 : amount}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Insight */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4">
              <p className="text-xs text-amber-900 font-bold flex items-center gap-1 mb-1">
                <FaBolt size={12} /> Rio's Insight
              </p>
              <p className="text-xs text-amber-900 font-medium">
                {frequency === "daily" && amount >= 500 && "Great choice! Daily investing builds discipline. You'll invest ₹" + (amount * 30) + "/month 💪"}
                {frequency === "weekly" && "Weekly investing is smart! Less transaction fees, steady growth 📈"}
                {frequency === "monthly" && "Monthly investments work! Consider daily for better averaging 🎯"}
                {amount < 500 && "Start small, grow big! Even ₹100/day = ₹36K/year 🌱"}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => setShowAutoInvestModal(false)}
                className="flex-1 py-2.5 bg-stone-100 text-stone-700 rounded-xl font-bold text-sm hover:bg-stone-200 active:scale-95 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSetupAutoInvest}
                className="flex-1 py-2.5 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl font-bold text-sm hover:shadow-lg active:scale-95 transition"
              >
                Setup Auto-Invest
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
