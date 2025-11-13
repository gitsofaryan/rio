"use client"

import {
  FaPizzaSlice, FaCoffee, FaUber, FaShoppingCart, FaCreditCard, FaTshirt,
  FaFilm, FaGamepad, FaUtensils, FaGasPump, FaApple, FaAmazon, FaSpotify,
  FaDumbbell, FaPlane, FaMobileAlt, FaBolt, FaWifi, FaSearch, FaTimes,
  FaChevronRight, FaChartLine, FaFire, FaCrown, FaTrophy, FaExclamationTriangle,
  FaSmile, FaGrinBeam, FaMoneyBillWave, FaGrinTears, FaGlassCheers, FaSurprise
} from "react-icons/fa"
import {
  MdLocalGroceryStore, MdSubscriptions, MdLocalPharmacy, MdContentCut,
  MdFastfood, MdLocalCafe, MdTrendingUp, MdTrendingDown
} from "react-icons/md"
import { IoRestaurant, IoFastFood } from "react-icons/io5"
import { GiPopcorn } from "react-icons/gi"
import { useState } from "react"
import { IconType } from "react-icons"

interface SpendTabProps {
  addToast: (message: string, type: "success" | "info" | "warning") => void
}

interface Transaction {
  icon: IconType
  name: string
  amount: number
  date: string
  category: string
  time: string
  color: string
}

interface Category {
  label: string
  value: number
  amount: string
  color: string
  icon: IconType
  emoji: string
}

export default function SpendTab({ addToast }: SpendTabProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [showAllTransactions, setShowAllTransactions] = useState(false)

  const categories: Category[] = [
    { label: "Food", value: 42, amount: "₹6,840", color: "from-orange-400 to-red-500", icon: FaPizzaSlice, emoji: "🍕" },
    { label: "Travel", value: 28, amount: "₹4,560", color: "from-blue-400 to-cyan-500", icon: FaUber, emoji: "🚕" },
    { label: "Shopping", value: 15, amount: "₹2,445", color: "from-pink-400 to-rose-500", icon: FaShoppingCart, emoji: "🛍️" },
    { label: "Subscriptions", value: 10, amount: "₹1,630", color: "from-purple-400 to-violet-500", icon: MdSubscriptions, emoji: "📺" },
    { label: "Bills", value: 5, amount: "₹815", color: "from-green-400 to-emerald-500", icon: FaBolt, emoji: "⚡" },
  ]

  const allTransactions: Transaction[] = [
    { icon: FaPizzaSlice, name: "Domino's Pizza", amount: 499, date: "Today", category: "Food", time: "9:45 PM", color: "text-orange-600" },
    { icon: MdLocalCafe, name: "Starbucks", amount: 385, date: "Today", category: "Food", time: "4:30 PM", color: "text-amber-700" },
    { icon: FaUber, name: "Uber Premium", amount: 285, date: "Today", category: "Travel", time: "2:15 PM", color: "text-blue-600" },
    { icon: MdLocalGroceryStore, name: "BigBasket", amount: 1450, date: "Yesterday", category: "Grocery", time: "7:20 PM", color: "text-green-600" },
    { icon: IoRestaurant, name: "Zomato Gold", amount: 680, date: "Yesterday", category: "Food", time: "9:00 PM", color: "text-red-500" },
    { icon: FaAmazon, name: "Amazon Fashion", amount: 1299, date: "Nov 10", category: "Shopping", time: "11:30 AM", color: "text-orange-500" },
    { icon: FaSpotify, name: "Spotify Premium", amount: 119, date: "Nov 10", category: "Subscriptions", time: "12:00 AM", color: "text-green-500" },
    { icon: FaFilm, name: "Netflix 4K", amount: 649, date: "Nov 10", category: "Subscriptions", time: "12:00 AM", color: "text-red-600" },
    { icon: FaApple, name: "Apple Music", amount: 99, date: "Nov 9", category: "Subscriptions", time: "12:00 AM", color: "text-pink-500" },
    { icon: IoFastFood, name: "Swiggy Gourmet", amount: 575, date: "Nov 9", category: "Food", time: "8:30 PM", color: "text-orange-600" },
    { icon: FaGasPump, name: "Shell Petrol", amount: 2500, date: "Nov 8", category: "Travel", time: "9:15 AM", color: "text-yellow-600" },
    { icon: FaTshirt, name: "H&M", amount: 2199, date: "Nov 8", category: "Shopping", time: "6:00 PM", color: "text-rose-500" },
    { icon: FaCoffee, name: "Blue Tokai Coffee", amount: 290, date: "Nov 7", category: "Food", time: "3:00 PM", color: "text-amber-800" },
    { icon: FaGamepad, name: "Steam Games", amount: 1599, date: "Nov 6", category: "Entertainment", time: "10:00 PM", color: "text-blue-700" },
    { icon: FaCreditCard, name: "iPhone 15 EMI", amount: 4999, date: "Nov 5", category: "EMI", time: "10:00 AM", color: "text-violet-600" },
    { icon: MdLocalPharmacy, name: "Apollo Pharmacy", amount: 485, date: "Nov 5", category: "Health", time: "4:30 PM", color: "text-green-600" },
    { icon: FaDumbbell, name: "Cult.fit Membership", amount: 1299, date: "Nov 4", category: "Health", time: "8:00 AM", color: "text-red-600" },
    { icon: MdContentCut, name: "Lakme Salon", amount: 850, date: "Nov 3", category: "Personal Care", time: "2:00 PM", color: "text-pink-600" },
    { icon: FaMobileAlt, name: "Airtel Postpaid", amount: 799, date: "Nov 2", category: "Bills", time: "11:00 AM", color: "text-red-500" },
    { icon: FaBolt, name: "Electricity Bill", amount: 1850, date: "Nov 1", category: "Bills", time: "3:00 PM", color: "text-yellow-500" },
    { icon: FaWifi, name: "Jio Fiber", amount: 999, date: "Nov 1", category: "Bills", time: "2:00 PM", color: "text-blue-500" },
    { icon: GiPopcorn, name: "PVR INOX", amount: 950, date: "Oct 31", category: "Entertainment", time: "7:30 PM", color: "text-purple-600" },
    { icon: FaPlane, name: "Makemytrip", amount: 8999, date: "Oct 30", category: "Travel", time: "6:00 PM", color: "text-sky-600" },
    { icon: MdFastfood, name: "McDonald's", amount: 420, date: "Oct 29", category: "Food", time: "9:00 PM", color: "text-yellow-500" },
  ]

  const weeklyData = [
    { day: "Mon", amount: 850, Icon: FaSmile, mood: "Chill", color: "text-emerald-500" },
    { day: "Tue", amount: 1200, Icon: FaGrinBeam, mood: "Good", color: "text-teal-500" },
    { day: "Wed", amount: 450, Icon: FaMoneyBillWave, mood: "Saved!", color: "text-green-500" },
    { day: "Thu", amount: 2100, Icon: FaSmile, mood: "Spent", color: "text-purple-500" },
    { day: "Fri", amount: 3500, Icon: FaGlassCheers, mood: "Party!", color: "text-orange-500" },
    { day: "Sat", amount: 5200, Icon: FaFire, mood: "Fire!", color: "text-red-500" },
    { day: "Sun", amount: 2900, Icon: FaSurprise, mood: "Whoa!", color: "text-rose-500" },
  ]

  const maxAmount = Math.max(...weeklyData.map(d => d.amount))

  const filterCategories = ["All", "Food", "Grocery", "Travel", "Subscriptions", "Shopping", "EMI", "Bills", "Entertainment"]

  const filteredTransactions = allTransactions.filter(txn => {
    const matchesCategory = selectedCategory === "All" || txn.category === selectedCategory
    const matchesSearch = searchQuery === "" ||
      txn.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      txn.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const totalSpent = filteredTransactions.reduce((sum, txn) => sum + txn.amount, 0)

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-rose-50 via-amber-50 to-violet-50">
      {/* Header */}
      <div className="px-5 pt-4 pb-3 shrink-0 border-b-2 border-violet-200 bg-gradient-to-r from-violet-50 to-pink-50">
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-2xl font-black text-stone-900">💸 Spending</h1>
          <div className="flex items-center gap-1 bg-red-100 px-3 py-1 rounded-full border-2 border-red-300">
            <MdTrendingUp size={14} className="text-red-600" />
            <span className="text-xs font-black text-red-600">+12%</span>
          </div>
        </div>
        <p className="text-xs text-stone-600 font-bold mb-3">
          Sassy insights on where your money's partying 🎉
        </p>

        {/* Search Bar */}
        <div className="relative">
          <FaSearch size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search your spending sins..."
            className="w-full pl-10 pr-10 py-2.5 bg-white/80 backdrop-blur border-2 border-violet-200 rounded-xl text-sm font-medium text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-violet-400 transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 bg-stone-100 rounded-full p-1 hover:bg-stone-200 transition"
            >
              <FaTimes size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Insights - This scrolls */}
      <div className="flex-1 overflow-y-auto px-5 space-y-4 py-4 min-h-0">
        {/* Total Spending Card with Sass */}
        <div className="bg-gradient-to-br from-red-100 to-rose-200 rounded-2xl p-4 shadow-lg border-2 border-red-300">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <FaFire className="text-red-600" size={20} />
              <p className="text-xs text-red-800 font-black uppercase tracking-wide">This Month's Damage</p>
            </div>
            <FaExclamationTriangle size={16} className="text-red-600" />
          </div>
          <p className="text-3xl font-black text-red-700">₹16,290</p>
          <p className="text-xs font-bold text-red-600 mt-1">That's like 135 Starbucks coffees! ☕😱</p>
        </div>

        {/* Smart Insights Row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gradient-to-br from-purple-100 to-violet-200 rounded-xl p-3 border-2 border-purple-300">
            <FaCrown size={16} className="text-purple-700 mb-1" />
            <p className="text-xs font-bold text-purple-900">Top Spender</p>
            <p className="text-lg font-black text-purple-700">Food 🍕</p>
            <p className="text-xs text-purple-600">42% of budget</p>
          </div>
          <div className="bg-gradient-to-br from-blue-100 to-cyan-200 rounded-xl p-3 border-2 border-blue-300">
            <FaTrophy size={16} className="text-blue-700 mb-1" />
            <p className="text-xs font-bold text-blue-900">Avg/Day</p>
            <p className="text-lg font-black text-blue-700">₹543</p>
            <p className="text-xs text-blue-600">Last 30 days</p>
          </div>
        </div>

        {/* Weekly Spending Graph - GAMIFIED */}
        <div className="bg-white rounded-2xl p-4 shadow-lg border-2 border-stone-200 overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-black text-stone-900">📊 Your Spending Story</p>
            <div className="flex items-center gap-1 text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full">
              <MdTrendingUp size={12} />
              <span>Peak: Sat 🔥</span>
            </div>
          </div>
          
          {/* Chart with react-icons */}
          <div className="flex items-end justify-between gap-2 h-52 px-1 pt-6 pb-2">
            {weeklyData.map((day, idx) => {
              const isHighSpend = day.amount > 3000
              const isMediumSpend = day.amount > 1500 && day.amount <= 3000
              const isLowSpend = day.amount <= 1500
              const isBestDay = day.amount === Math.min(...weeklyData.map(d => d.amount))
              const isWorstDay = day.amount === Math.max(...weeklyData.map(d => d.amount))
              const barHeight = (day.amount / maxAmount) * 100
              
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                  {/* Bar container with fixed height */}
                  <div className="w-full flex flex-col justify-end items-center relative" style={{ height: '140px' }}>
                    {/* Achievement badge above bar */}
                    {isBestDay && (
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                        <FaTrophy className="text-amber-500 drop-shadow-lg" size={14} />
                      </div>
                    )}
                    {isWorstDay && (
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                        <FaExclamationTriangle className="text-red-500 drop-shadow-lg" size={14} />
                      </div>
                    )}
                    
                    {/* React Icon on top of bar */}
                    <div className={`${day.color} mb-1 animate-bounce z-10`} style={{ animationDelay: `${idx * 100}ms`, animationDuration: '2s' }}>
                      <day.Icon size={16} />
                    </div>
                    
                    {/* Bar with dynamic height */}
                    <div
                      className={`w-full rounded-t-lg relative group cursor-pointer hover:scale-105 transition-all shadow-md ${
                        isHighSpend ? 'bg-gradient-to-t from-red-500 via-orange-400 to-yellow-300' :
                        isMediumSpend ? 'bg-gradient-to-t from-violet-500 to-purple-400' :
                        'bg-gradient-to-t from-emerald-400 to-teal-300'
                      } ${isWorstDay ? 'animate-pulse' : ''}`}
                      style={{ 
                        height: `${barHeight}%`,
                        minHeight: '25px',
                        maxHeight: '100%'
                      }}
                    >
                      {/* Enhanced Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-stone-900 text-white text-xs font-bold px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap z-20 shadow-xl pointer-events-none">
                        <div className="text-center space-y-1">
                          <day.Icon className="mx-auto text-amber-300" size={18} />
                          <div className="font-black text-amber-300 text-sm">₹{day.amount.toLocaleString()}</div>
                          <div className="text-xs text-stone-300">{day.mood}</div>
                        </div>
                        {/* Tooltip arrow */}
                        <div className="absolute top-full left-1/2 -translate-x-1/2">
                          <div className="border-4 border-transparent border-t-stone-900"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Day label with color coding */}
                  <p className={`text-xs font-black mt-1 ${
                    isHighSpend ? 'text-red-600' : 
                    isMediumSpend ? 'text-purple-600' : 
                    'text-emerald-600'
                  }`}>
                    {day.day}
                  </p>
                  
                  {/* Mood label */}
                  <p className="text-[9px] font-bold text-stone-400 uppercase tracking-wide">
                    {day.mood}
                  </p>
                </div>
              )
            })}
          </div>
          
          {/* Gamified insights */}
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2 p-2 bg-emerald-50 rounded-lg border border-emerald-200">
              <FaTrophy className="text-emerald-600" size={16} />
              <p className="text-xs text-emerald-900 font-bold flex-1">
                Wed was your best day! You saved ₹{Math.max(...weeklyData.map(d => d.amount)) - Math.min(...weeklyData.map(d => d.amount))} vs worst day!
              </p>
            </div>
            <div className="flex items-center gap-2 p-2 bg-red-50 rounded-lg border border-red-200">
              <FaExclamationTriangle className="text-red-600" size={16} />
              <p className="text-xs text-red-900 font-bold flex-1">
                Weekend burn: ₹{weeklyData[5].amount + weeklyData[6].amount}! That's 65% of your weekly spend 😱
              </p>
            </div>
            <div className="flex items-center gap-2 p-2 bg-amber-50 rounded-lg border border-amber-200">
              <FaCrown className="text-amber-600" size={16} />
              <p className="text-xs text-amber-900 font-bold flex-1">
                Challenge: Keep next Saturday under ₹2,000 = Unlock "Weekend Warrior" badge! 🎯
              </p>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="pb-1">
          <p className="text-xs font-black text-stone-900 mb-2 uppercase tracking-wide">🏷️ Filter by Vibe</p>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {filterCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full font-bold text-xs whitespace-nowrap transition-all shrink-0 ${selectedCategory === cat
                  ? "bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg scale-105"
                  : "bg-white text-stone-700 hover:bg-stone-100 border-2 border-stone-200"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-2xl p-4 shadow-lg border-2 border-stone-200">
          <p className="text-sm font-black text-stone-900 mb-4">🎯 Money Map</p>
          {categories.map((cat, idx) => {
            const Icon = cat.icon
            return (
              <div key={idx} className={`${idx > 0 ? "border-t border-stone-200 " : ""}pt-3 ${idx > 0 ? "mt-3" : ""}`}>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center shadow-md`}>
                      <Icon className="text-white" size={20} />
                    </div>
                    <div>
                      <span className="text-sm font-black text-stone-900">{cat.label}</span>
                      <p className="text-xs text-stone-500 font-medium">{cat.amount}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-black text-stone-700">{cat.value}%</span>
                  </div>
                </div>
                <div className="flex gap-2 items-center">
                  <div className="flex-1 bg-stone-200 rounded-full h-3 overflow-hidden border-2 border-white shadow-inner">
                    <div
                      className={`bg-gradient-to-r ${cat.color} h-3 rounded-full transition-all duration-500 shadow-sm`}
                      style={{ width: `${cat.value}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Transactions List */}
        <div className="bg-white rounded-2xl p-4 shadow-lg border-2 border-stone-200">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-black text-stone-900">
              {selectedCategory === "All" ? "🔥 Recent Burns" : `${selectedCategory} Breakdown`}
            </p>
            <button
              onClick={() => setShowAllTransactions(true)}
              className="text-xs font-bold text-violet-600 hover:text-violet-700 flex items-center gap-1 bg-violet-50 px-3 py-1 rounded-full hover:bg-violet-100 transition"
            >
              See All <FaChevronRight size={14} />
            </button>
          </div>

          {filteredTransactions.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-4xl mb-2">🎉</p>
              <p className="text-sm text-stone-400 font-bold">No spending found!</p>
              <p className="text-xs text-stone-400 mt-1">You're on a savings streak! 🔥</p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredTransactions.slice(0, 6).map((txn, idx) => {
                const Icon = txn.icon
                return (
                  <div key={idx} className="flex items-center justify-between py-2.5 px-2 hover:bg-stone-50 rounded-xl transition group">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 bg-gradient-to-br from-stone-100 to-stone-200 rounded-xl flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition`}>
                        <Icon className={txn.color} size={22} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-stone-900 truncate">{txn.name}</p>
                        <p className="text-xs text-stone-500">{txn.date} • <span className="font-medium">{txn.category}</span></p>
                      </div>
                    </div>
                    <p className="text-base font-black text-red-600 shrink-0 ml-2">-₹{txn.amount}</p>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Sassy Alerts */}
        <div className="bg-gradient-to-br from-yellow-100 to-amber-200 rounded-2xl p-4 shadow-lg border-2 border-amber-300">
          <div className="flex items-start gap-2">
            <FaBolt size={18} className="text-amber-900 mt-0.5 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-amber-900 font-black mb-1">⚠️ SPENDING ALERT</p>
              <p className="text-sm font-bold text-amber-900 mb-2">
                You've spent ₹499 on pizza this week. That's enough to buy 6 months of Spotify! 🍕→🎵
              </p>
              <button
                onClick={() => addToast("Challenge accepted! Cutting pizza budget 🍕✂️", "success")}
                className="text-xs font-bold text-amber-900 bg-amber-300 hover:bg-amber-400 px-3 py-1.5 rounded-full transition"
              >
                Cut It Down →
              </button>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-100 to-emerald-200 rounded-2xl p-4 shadow-lg border-2 border-emerald-300">
          <div className="flex items-start gap-2">
            <FaTrophy size={18} className="text-emerald-900 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="text-xs text-emerald-900 font-black mb-1">💰 SAVINGS OPPORTUNITY</p>
              <p className="text-sm font-bold text-emerald-900 mb-2">
                Cancel unused subscriptions (Netflix 4K → HD) = ₹300/month saved! That's a Goa beach day! 🏖️
              </p>
              <button
                onClick={() => addToast("Subscriptions optimized! Saving ₹300/mo 🎉", "success")}
                className="text-xs font-bold text-emerald-900 bg-emerald-300 hover:bg-emerald-400 px-3 py-1.5 rounded-full transition"
              >
                Optimize Now →
              </button>
            </div>
          </div>
        </div>

        {/* Smart Score */}
        <div className="bg-gradient-to-br from-purple-200 via-pink-200 to-rose-200 rounded-2xl p-4 shadow-lg border-2 border-pink-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-purple-900 font-black mb-1">🎯 SPENDING SCORE</p>
              <div className="flex items-end gap-2">
                <p className="font-black text-purple-900 text-3xl">72</p>
                <p className="text-sm font-bold text-purple-700 mb-1">/100</p>
              </div>
              <p className="text-xs font-medium text-purple-700 mt-1">Better than 68% of users!</p>
            </div>
            <div className="text-right">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center shadow-lg">
                <MdTrendingUp size={28} className="text-white" />
              </div>
              <p className="text-xs font-bold text-purple-900 mt-2">+5 This Week</p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={() => addToast("Rio's analyzing your spending... 🤖💡", "info")}
          className="w-full py-3.5 bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 text-white rounded-xl font-black text-sm hover:shadow-xl active:scale-95 transition shadow-lg"
        >
          🚀 Let Rio Optimize My Budget
        </button>

        <div className="pb-4"></div>
      </div>

      {/* All Transactions Modal */}
      {showAllTransactions && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-end md:items-center justify-center z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-t-3xl md:rounded-2xl w-full md:max-w-md max-h-[85vh] flex flex-col shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
            {/* Modal Header */}
            <div className="px-5 pt-5 pb-3 border-b-2 border-violet-200 bg-gradient-to-r from-violet-50 to-pink-50 shrink-0">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xl font-black text-stone-900">💸 All Transactions</h2>
                <button
                  onClick={() => setShowAllTransactions(false)}
                  className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-full transition"
                >
                  <FaTimes size={20} />
                </button>
              </div>

              {/* Search in Modal */}
              <div className="relative mb-3">
                <FaSearch size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search transactions..."
                  className="w-full pl-10 pr-10 py-2.5 bg-white border-2 border-violet-200 rounded-xl text-sm font-medium text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-violet-400"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                  >
                    <FaTimes size={16} />
                  </button>
                )}
              </div>

              {/* Category Filters in Modal */}
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {filterCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-full font-bold text-xs whitespace-nowrap transition-all shrink-0 ${selectedCategory === cat
                      ? "bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-md"
                      : "bg-white text-stone-600 hover:bg-stone-100 border border-stone-200"
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Transaction Count */}
            <div className="px-5 py-2 bg-violet-50 border-b border-violet-200 shrink-0">
              <p className="text-xs font-bold text-violet-700">
                {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''} • ₹{totalSpent.toLocaleString()} spent
              </p>
            </div>

            {/* Scrollable Transactions */}
            <div className="flex-1 overflow-y-auto px-5 py-3">
              {filteredTransactions.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-5xl mb-3">🎉</p>
                  <p className="text-sm text-stone-400 font-bold">No transactions found</p>
                  <p className="text-xs text-stone-400 mt-1">Try a different category or search term</p>
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredTransactions.map((txn, idx) => {
                    const Icon = txn.icon
                    return (
                      <div
                        key={idx}
                        className="flex items-center justify-between py-3 px-3 hover:bg-violet-50 rounded-xl transition"
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className="w-12 h-12 bg-gradient-to-br from-violet-100 to-purple-200 rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                            <Icon className={txn.color} size={24} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold text-stone-900 truncate">{txn.name}</p>
                            <div className="flex items-center gap-2 text-xs text-stone-500">
                              <span>{txn.date}</span>
                              <span>•</span>
                              <span>{txn.time}</span>
                              <span>•</span>
                              <span className="font-bold text-violet-600">{txn.category}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right shrink-0 ml-3">
                          <p className="text-base font-black text-red-600">-₹{txn.amount}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-4 border-t-2 border-violet-200 bg-gradient-to-r from-violet-50 to-pink-50 shrink-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-stone-600 font-bold">Total Damage 💸</p>
                  <p className="text-2xl font-black text-red-600">
                    ₹{totalSpent.toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowAllTransactions(false)
                    addToast("Export feature coming soon! 📊", "info")
                  }}
                  className="px-5 py-2.5 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl font-bold text-xs hover:shadow-lg active:scale-95 transition shadow-md"
                >
                  📥 Export
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  )
}
