"use client"

import { useState } from "react"
import {
  FaPiggyBank, FaRocket, FaTrophy, FaMedal, FaFire, FaGem,
  FaStar, FaCrown, FaBolt, FaHeart, FaShieldAlt, FaPlus, FaChartLine
} from "react-icons/fa"
import {
  GiTrophy, GiDiamondTrophy, GiRibbonMedal, GiLaurelsTrophy,
  GiCutDiamond, GiFireGem
} from "react-icons/gi"
import { BiTrophy, BiMedal } from "react-icons/bi"
import { HiSparkles } from "react-icons/hi"
import { MdTrendingUp } from "react-icons/md"

interface Goal {
  id: number
  emoji: string
  name: string
  current: number
  target: number
  days: number
  autoSave: number
  streak?: number
}

interface Badge {
  id: number
  name: string
  icon: string
  unlocked: boolean
  description: string
}

interface SaveTabProps {
  addToast: (message: string, type: "success" | "info" | "warning") => void
}

export default function SaveTab({ addToast }: SaveTabProps) {
  const [goals, setGoals] = useState<Goal[]>([
    { id: 1, emoji: "🏝️", name: "Goa Trip", current: 45000, target: 100000, days: 47, autoSave: 500, streak: 14 },
    { id: 2, emoji: "💍", name: "Dream Ring", current: 35000, target: 120000, days: 180, autoSave: 250, streak: 8 },
    {
      id: 3,
      emoji: "🏠",
      name: "Emergency Fund",
      current: 78000,
      target: 200000,
      days: 150,
      autoSave: 800,
      streak: 28,
    },
  ])
  const [showConfetti, setShowConfetti] = useState(false)
  const [savingStreak, setSavingStreak] = useState(14) // Global saving streak
  const [showAddGoal, setShowAddGoal] = useState(false)
  
  // Get time-based greeting
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Good Morning"
    if (hour < 17) return "Good Afternoon"
    if (hour < 21) return "Good Evening"
    return "Still Awake?"
  }

  const userName = "Aryan" // You can make this dynamic later

  const suggestedGoals = [
    { emoji: "🎮", name: "PS5", target: 50000 },
    { emoji: "📱", name: "iPhone 15", target: 80000 },
    { emoji: "🏍️", name: "Bike", target: 150000 },
    { emoji: "💻", name: "MacBook", target: 120000 },
    { emoji: "🎸", name: "Guitar", target: 30000 },
    { emoji: "📷", name: "Camera", target: 60000 },
    { emoji: "✈️", name: "Japan Trip", target: 200000 },
    { emoji: "🎧", name: "AirPods Pro", target: 25000 },
  ]

  const badges: Badge[] = [
    { id: 1, name: "No Spend Day", icon: "🪙", unlocked: true, description: "Avoided spending for a day" },
    { id: 2, name: "7-Day Streak", icon: "🥈", unlocked: true, description: "Saved for 7 days straight" },
    { id: 3, name: "30-Day Challenge", icon: "🏆", unlocked: false, description: "Save daily for 30 days" },
    { id: 4, name: "Gold Saver", icon: "⭐", unlocked: true, description: "Reached ₹50,000 total savings" },
  ]

  const addNewGoal = (emoji: string, name: string, target: number) => {
    const newGoal: Goal = {
      id: goals.length + 1,
      emoji,
      name,
      current: 0,
      target,
      days: Math.ceil(target / 300),
      autoSave: 300,
      streak: 0,
    }
    setGoals([...goals, newGoal])
    setShowAddGoal(false)
    addToast(`Goal "${name}" created! Start saving today 🎯`, "success")
  }

  const triggerConfetti = () => {
    setShowConfetti(true)
    addToast("Amazing progress! Keep it up", "success")
    setTimeout(() => setShowConfetti(false), 1500)
  }

  const totalSavings = goals.reduce((acc, goal) => acc + goal.current, 0)

  return (
    <div className="h-full overflow-y-auto bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      {/* Welcome Home Header - Scrolls with content */}
      <div className="px-5 pt-5 pb-4 bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-600 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
        
        <div className="relative z-10">
          {/* Greeting */}
          <div className="mb-3">
            <p className="text-white/80 text-sm font-bold mb-1">{getGreeting()} 👋</p>
            <h1 className="text-3xl font-black text-white mb-1">Welcome home, {userName}!</h1>
            <p className="text-white/90 text-sm font-semibold">Here's your financial snapshot �</p>
          </div>

          {/* Quick Stats Row */}
          <div className="flex gap-3 mt-4">
            {/* Total Savings */}
            <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-xl p-3 border border-white/30">
              <div className="flex items-center gap-2 mb-1">
                <FaPiggyBank className="text-white" size={16} />
                <p className="text-xs text-white/80 font-bold uppercase">Saved</p>
              </div>
              <p className="text-2xl font-black text-white">₹{totalSavings.toLocaleString()}</p>
            </div>

            {/* Streak */}
            <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-xl px-4 py-3 shadow-lg border-2 border-white/40">
              <div className="flex items-center gap-2">
                <FaFire size={18} className="text-white" />
                <div className="text-center">
                  <p className="text-2xl font-black text-white leading-none">{savingStreak}</p>
                  <p className="text-xs font-bold text-white/90 leading-none mt-0.5">streak</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content - All scrolls together */}
      <div className="px-5 space-y-4 py-4">
        {/* Daily Motivation Card */}
        <div className="bg-gradient-to-br from-amber-100 via-orange-100 to-rose-100 rounded-2xl p-4 shadow-lg border-2 border-amber-300">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-md shrink-0">
              <HiSparkles size={24} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-black text-stone-900 mb-1">Today's Vibe Check ✨</p>
              <p className="text-xs text-stone-700 font-semibold leading-relaxed">
                You're doing amazing! 🎉 Your {savingStreak}-day streak is inspiring. Keep going — your future self is already thanking you! 💪
              </p>
            </div>
          </div>
        </div>

        {/* Badges Section - Warmer design */}
        <div className="bg-gradient-to-br from-white to-amber-50 rounded-2xl p-4 shadow-lg border-2 border-amber-200">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <GiTrophy className="text-white" size={16} />
              </div>
              <p className="text-sm font-black text-stone-800">Your Achievements 🏆</p>
            </div>
            <FaCrown size={16} className="text-amber-500" />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`rounded-xl p-2.5 text-center transition-all cursor-pointer ${badge.unlocked
                  ? "bg-gradient-to-br from-amber-100 to-yellow-200 border-2 border-amber-400 shadow-md hover:scale-110 hover:shadow-xl"
                  : "bg-stone-100 border-2 border-stone-200 opacity-40"
                  }`}
                onClick={() =>
                  badge.unlocked && addToast(`${badge.name}: ${badge.description} 🎉`, "success")
                }
              >
                <p className="text-2xl mb-1">{badge.icon}</p>
                <p className="text-xs font-bold text-stone-800 leading-tight">{badge.name.split(" ")[0]}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 p-2.5 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-300">
            <p className="text-xs text-amber-900 font-bold text-center flex items-center justify-center gap-1">
              <HiSparkles size={14} className="text-amber-600" /> You've earned {badges.filter(b => b.unlocked).length} badges! Keep going! 🌟
            </p>
          </div>
        </div>

        {/* Your Dreams Section Header */}
        <div className="pt-2">
          <h2 className="text-lg font-black text-stone-900 flex items-center gap-2">
            <FaRocket className="text-violet-600" /> Your Dreams
          </h2>
          <p className="text-xs text-stone-600 font-semibold mt-1">One step at a time, you got this! 💪</p>
        </div>

        {goals.map((goal, idx) => {
          const percentage = Math.round((goal.current / goal.target) * 100)
          const remaining = goal.target - goal.current
          const daysToGoal = Math.ceil(remaining / goal.autoSave)
          const colors = [
            { gradient: "from-rose-200 to-pink-300", border: "border-rose-400" },
            { gradient: "from-indigo-200 to-blue-300", border: "border-indigo-400" },
            { gradient: "from-emerald-200 to-teal-300", border: "border-emerald-400" },
          ]
          const color = colors[idx % colors.length]

          return (
            <div
              key={goal.id}
              onClick={() => percentage >= 20 && triggerConfetti()}
              className={`bg-gradient-to-br ${color.gradient} rounded-2xl p-3 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer border-2 ${color.border} group overflow-hidden`}
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-2xl font-black mb-0.5">{goal.emoji}</p>
                    <p className="text-sm font-black text-stone-900">{goal.name}</p>
                    <div className="flex gap-2 mt-1 flex-wrap">
                      {goal.streak && (
                        <p className="text-xs text-stone-700 font-bold bg-white/50 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <FaFire size={10} className="text-orange-600" /> {goal.streak}
                        </p>
                      )}
                      {/* AI Prediction */}
                      <p className="text-xs text-stone-700 font-bold bg-white/60 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <FaBolt size={10} className="text-violet-600" /> {daysToGoal}d to goal
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-2xl font-black text-stone-900">{percentage}%</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-2">
                  <div className="w-full bg-stone-300/50 rounded-full h-3 overflow-hidden border border-white/60">
                    <div
                      className="bg-gradient-to-r from-stone-700 to-stone-900 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>

                {/* Amount */}
                <div className="flex justify-between items-center text-xs mb-2">
                  <p className="font-black text-stone-900">
                    ₹{goal.current.toLocaleString()} / ₹{goal.target.toLocaleString()}
                  </p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      addToast(`Added ₹${goal.autoSave} to ${goal.name}`, "success")
                    }}
                    className="text-stone-700 hover:text-stone-900 font-bold"
                  >
                    <FaPlus size={16} />
                  </button>
                </div>

                {/* AI Insight */}
                <div className="pt-2 border-t border-white/50">
                  <p className="text-xs text-stone-900 font-bold flex items-center gap-1">
                    <HiSparkles size={12} className="text-violet-600" /> At ₹{goal.autoSave}/day, you'll reach{" "}
                    {goal.name} in {daysToGoal} days! 🎯
                  </p>
                </div>
              </div>
            </div>
          )
        })}

        {/* Create Goal CTA */}
        <div className="pt-2 pb-2">
          <button
            onClick={() => setShowAddGoal(true)}
            className="w-full py-2.5 border-2 border-dashed border-amber-400 rounded-xl text-amber-700 font-bold text-sm hover:bg-amber-50 transition active:scale-95 flex items-center justify-center gap-2"
          >
            <FaPlus size={16} /> Add Goal
          </button>
        </div>
      </div>

      {/* Add Goal Modal */}
      {showAddGoal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-2xl max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-black text-stone-900">Add New Goal</h2>
              <button
                onClick={() => setShowAddGoal(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                ✕
              </button>
            </div>

            <p className="text-sm text-stone-600 mb-4">Choose a goal or create your own</p>

            <div className="grid grid-cols-2 gap-3">
              {suggestedGoals.map((goal, idx) => (
                <button
                  key={idx}
                  onClick={() => addNewGoal(goal.emoji, goal.name, goal.target)}
                  className="bg-gradient-to-br from-violet-100 to-purple-200 border-2 border-violet-300 rounded-xl p-4 hover:scale-105 active:scale-95 transition-all"
                >
                  <p className="text-3xl mb-2">{goal.emoji}</p>
                  <p className="text-sm font-black text-stone-900">{goal.name}</p>
                  <p className="text-xs text-stone-600 mt-1">₹{goal.target.toLocaleString()}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Confetti */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-40">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute text-2xl font-black"
              style={{
                left: Math.random() * 100 + "%",
                top: -20,
                animation: `fall ${2 + Math.random()}s linear forwards`,
              }}
            >
              {["🎉", "🔥", "💪", "✨", "🚀"][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>
      )}

      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}
