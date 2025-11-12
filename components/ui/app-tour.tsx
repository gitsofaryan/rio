"use client"

import { X, ChevronRight, ChevronLeft } from "lucide-react"
import { useState } from "react"

interface AppTourProps {
  onClose: () => void
  addToast: (message: string, type: "success" | "info" | "warning") => void
  onTabChange: (tab: "save" | "chat" | "invest" | "spend" | "profile") => void
}

export function AppTour({ onClose, addToast, onTabChange }: AppTourProps) {
  const [step, setStep] = useState(0)

  const tourSteps = [
    {
      title: "Welcome to Rio!",
      description:
        "Your AI money coach for financial wellness. Save smarter, invest wisely, and build wealth with confidence.",
      cta: "Next",
      tab: "save" as const,
      position: "center",
    },
    {
      title: "Set Your Goals 🎯",
      description:
        "Create savings goals like trips, gadgets, or emergencies. Track daily progress with streaks and earn badges!",
      cta: "Next",
      tab: "save" as const,
      position: "bottom",
    },
    {
      title: "Chat with Rio 💬",
      description:
        "Get personalized advice on spending, saving, and investing. Rio learns your patterns and motivates you daily.",
      cta: "Next",
      tab: "chat" as const,
      position: "bottom",
    },
    {
      title: "Invest & Grow 📈",
      description: "Buy digital gold or Bitcoin. Start small with ₹100 and grow your wealth over time with smart AI tips.",
      cta: "Next",
      tab: "invest" as const,
      position: "bottom",
    },
    {
      title: "Track Spending 💳",
      description: "See exactly where your money goes. Get smart nudges, challenges, and compare with friends!",
      cta: "Next",
      tab: "spend" as const,
      position: "bottom",
    },
    {
      title: "Your Profile 👤",
      description: "View your achievements, leaderboard rank, and overall savings journey. Invite friends and earn rewards!",
      cta: "Start Using Rio",
      tab: "profile" as const,
      position: "bottom",
    },
  ]

  const current = tourSteps[step]

  const handleNext = () => {
    if (step < tourSteps.length - 1) {
      const nextStep = step + 1
      setStep(nextStep)
      onTabChange(tourSteps[nextStep].tab)
    } else {
      addToast("Welcome to Rio! Start saving today 🎉", "success")
      onClose()
    }
  }

  const handleBack = () => {
    if (step > 0) {
      const prevStep = step - 1
      setStep(prevStep)
      onTabChange(tourSteps[prevStep].tab)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-end justify-center z-50 p-4 pb-20">
      <div className={`bg-white rounded-2xl p-5 max-w-sm w-full shadow-2xl ${current.position === "center" ? "mb-20" : "mb-2"
        } animate-slideUp`}>
        <div className="flex justify-between items-start mb-3">
          <h2 className="text-lg font-black text-stone-900 pr-2">{current.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded-full transition flex-shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        <p className="text-sm text-gray-600 mb-4 leading-relaxed">{current.description}</p>

        <div className="flex gap-1 mb-4">
          {tourSteps.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-all ${idx === step ? "bg-violet-500 flex-1" : idx < step ? "bg-violet-300 flex-1" : "bg-gray-300 w-1.5"
                }`}
            ></div>
          ))}
        </div>

        <div className="flex gap-2">
          {step > 0 && (
            <button
              onClick={handleBack}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-bold text-sm hover:bg-gray-200 active:scale-95 transition flex items-center justify-center gap-1.5"
            >
              <ChevronLeft size={16} />
              Back
            </button>
          )}
          <button
            onClick={handleNext}
            className={`py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-full font-bold text-sm hover:shadow-lg active:scale-95 transition flex items-center justify-center gap-1.5 ${step > 0 ? "flex-1" : "w-full"
              }`}
          >
            {current.cta}
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}
