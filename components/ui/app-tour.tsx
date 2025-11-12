"use client"

import { X, ChevronRight } from "lucide-react"
import { useState } from "react"

interface AppTourProps {
  onClose: () => void
  addToast: (message: string, type: "success" | "info" | "warning") => void
}

export function AppTour({ onClose, addToast }: AppTourProps) {
  const [step, setStep] = useState(0)

  const tourSteps = [
    {
      title: "Welcome to Rio!",
      description:
        "Your AI money coach for financial wellness. Save smarter, invest wisely, and build wealth with confidence.",
      cta: "Next",
    },
    {
      title: "Set Your Goals",
      description:
        "Create savings goals like trips, gadgets, or emergencies. Track daily progress with visual streaks.",
      cta: "Next",
    },
    {
      title: "Chat with Rio",
      description:
        "Get personalized advice on spending, saving, and investing. Rio learns your patterns and motivates you.",
      cta: "Next",
    },
    {
      title: "Invest & Grow",
      description: "Buy digital gold or Bitcoin. Start small with ₹100 and grow your wealth over time.",
      cta: "Next",
    },
    {
      title: "Track Spending",
      description: "See exactly where your money goes. Get smart nudges to save more every day.",
      cta: "Start Using Rio",
    },
  ]

  const current = tourSteps[step]

  const handleNext = () => {
    if (step < tourSteps.length - 1) {
      setStep(step + 1)
    } else {
      addToast("Welcome to Rio! Start saving today", "success")
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-2xl">
        <div className="flex justify-between items-start mb-3">
          <h2 className="text-lg font-black text-[#3A2A29] pr-2">{current.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded-full transition flex-shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        <p className="text-xs text-gray-600 mb-4 leading-relaxed">{current.description}</p>

        <div className="flex gap-1 mb-4">
          {tourSteps.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-all ${
                idx <= step ? "bg-violet-500 flex-1" : "bg-gray-300 w-1.5"
              }`}
            ></div>
          ))}
        </div>

        <button
          onClick={handleNext}
          className="w-full py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-full font-bold text-sm hover:shadow-lg active:scale-95 transition flex items-center justify-center gap-1.5"
        >
          {current.cta}
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}
