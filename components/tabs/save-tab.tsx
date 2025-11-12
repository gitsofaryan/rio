"use client"

import { useState } from "react"
import { Plus, Flame, Sparkles } from "lucide-react"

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

interface SaveTabProps {
  addToast: (message: string, type: "success" | "info" | "warning") => void
}

export default function SaveTab({ addToast }: SaveTabProps) {
  const [goals, setGoals] = useState<Goal[]>([
    { id: 1, emoji: "🏝️", name: "Quit My Job", current: 45000, target: 100000, days: 120, autoSave: 500, streak: 14 },
    { id: 2, emoji: "💻", name: "New Laptop", current: 35000, target: 120000, days: 180, autoSave: 250, streak: 8 },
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

  const triggerConfetti = () => {
    setShowConfetti(true)
    addToast("Amazing progress! Keep it up", "success")
    setTimeout(() => setShowConfetti(false), 1500)
  }

  const totalSavings = goals.reduce((acc, goal) => acc + goal.current, 0)

  return (
    <div className="h-full overflow-y-auto flex flex-col bg-gradient-to-b from-stone-50 via-amber-50 to-stone-50">
      <div className="flex-1 overflow-y-auto px-5 space-y-2 py-4">
        {/* Total Savings Display */}
        <div className="mb-3 pb-3 border-b-2 border-amber-100">
          <p className="text-xs text-stone-500 font-semibold uppercase tracking-wide">Total Saved</p>
          <p className="text-2xl font-black text-amber-900 mt-1">₹{totalSavings.toLocaleString()}</p>
        </div>

        {goals.map((goal, idx) => {
          const percentage = Math.round((goal.current / goal.target) * 100)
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
                      <p className="text-xs text-stone-700 font-bold bg-white/50 px-2 py-0.5 rounded-full">
                        {goal.days}d
                      </p>
                      {goal.streak && (
                        <p className="text-xs text-stone-700 font-bold bg-white/50 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Flame size={10} className="text-orange-600" /> {goal.streak}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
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
                <div className="flex justify-between items-center text-xs">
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
                    <Plus size={16} />
                  </button>
                </div>

                {/* Motivation */}
                {percentage >= 50 && (
                  <div className="mt-2 pt-2 border-t border-white/50">
                    <p className="text-xs text-stone-900 font-bold flex items-center gap-1">
                      <Sparkles size={12} /> {percentage}% there!
                    </p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Create Goal CTA */}
      <div className="px-5 py-2 flex-shrink-0">
        <button
          onClick={() => addToast("New goal feature coming soon!", "info")}
          className="w-full py-2.5 border-2 border-dashed border-amber-400 rounded-xl text-amber-700 font-bold text-sm hover:bg-amber-50 transition active:scale-95 flex items-center justify-center gap-2"
        >
          <Plus size={16} /> Add Goal
        </button>
      </div>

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
